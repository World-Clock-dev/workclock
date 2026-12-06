import { sql, json, getManager, getEmployeeSession, requireSameOrigin, audit, nowIso } from './_db.js';
import { getBlob, sendBlob } from './_files.js';

/* Group and painter-to-painter chat.

   Rooms:  "team"          every painter who is not terminated, plus the manager
           "dm:<a>:<b>"    two painters (a < b are their employee ids)
   The manager writes in "team" and can read every painter-to-painter
   conversation (read only) under Messages > Painter chats.
   chat_room_reads keeps, per person, the last message they have seen in a room:
   that gives the unread counts and the read ticks. */

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS chat_room_messages (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     room TEXT NOT NULL,
     sender_kind TEXT NOT NULL,
     sender_id INTEGER NOT NULL,
     body TEXT, blob_key TEXT, filename TEXT, mime TEXT, size INTEGER,
     created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS chat_room_messages_room ON chat_room_messages(room, id)`,
  `CREATE TABLE IF NOT EXISTS chat_room_reads (
     room TEXT NOT NULL, reader_kind TEXT NOT NULL, reader_id INTEGER NOT NULL,
     last_read INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (room, reader_kind, reader_id))`
];
let ready = false;
export async function ensureRooms() {
  if (ready) return;
  for (const s of SCHEMA) await sql([s]);
  ready = true;
}

const MAX_TEXT = 2000;
const cleanBody = v => { const s = String(v ?? '').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').trim(); return s.length <= MAX_TEXT ? s : null; };
const preview = m => m.body ? String(m.body).slice(0, 120) : (String(m.mime || '').startsWith('image/') ? '📷 Photo' : '📄 ' + (m.filename || 'File'));
const COLS = 'm.id,m.room,m.sender_kind,m.sender_id,m.body,m.filename,m.mime,m.size,m.created_at,CASE WHEN m.blob_key IS NULL THEN 0 ELSE 1 END AS has_file';
export const dmRoom = (a, b) => { const x = Math.min(Number(a), Number(b)), y = Math.max(Number(a), Number(b)); return `dm:${x}:${y}`; };
const dmIds = room => { const m = /^dm:(\d+):(\d+)$/.exec(String(room || '')); return m ? [Number(m[1]), Number(m[2])] : null; };

/* Who may read / write a room. */
function access(room, who) {
  if (room === 'team') return { read: true, write: true };
  const ids = dmIds(room); if (!ids || ids[0] === ids[1]) return { read: false, write: false };
  if (who.kind === 'manager') return { read: true, write: false }; // history only
  const mine = ids.includes(Number(who.id));
  return { read: mine, write: mine };
}

export async function addRoomMessage(room, who, m) {
  await ensureRooms();
  const now = nowIso();
  const id = Number((await sql`INSERT INTO chat_room_messages(room,sender_kind,sender_id,body,blob_key,filename,mime,size,created_at)
    VALUES(${room},${who.kind},${Number(who.id)},${m.body || null},${m.blob_key || null},${m.filename || null},${m.mime || null},${m.size || null},${now}) RETURNING id`)[0].id);
  await markRead(room, who, id);
  return id;
}
async function markRead(room, who, upto) {
  await sql`INSERT INTO chat_room_reads(room,reader_kind,reader_id,last_read) VALUES(${room},${who.kind},${Number(who.id)},${upto})
    ON CONFLICT(room,reader_kind,reader_id) DO UPDATE SET last_read=MAX(chat_room_reads.last_read,excluded.last_read)`;
}

/* Unread messages (written by someone else) across the rooms this person is in. */
export async function roomUnread(who) {
  try {
    await ensureRooms();
    const like = who.kind === 'manager' ? null : `dm:%`;
    const rows = who.kind === 'manager'
      ? await sql`SELECT COUNT(*) AS n FROM chat_room_messages m LEFT JOIN chat_room_reads r ON r.room=m.room AND r.reader_kind='manager' AND r.reader_id=${Number(who.id)}
          WHERE m.room='team' AND m.id>COALESCE(r.last_read,0) AND NOT (m.sender_kind='manager')`
      : await sql`SELECT COUNT(*) AS n FROM chat_room_messages m LEFT JOIN chat_room_reads r ON r.room=m.room AND r.reader_kind='employee' AND r.reader_id=${Number(who.id)}
          WHERE (m.room='team' OR (m.room LIKE ${like} AND (m.room LIKE ${'dm:' + who.id + ':%'} OR m.room LIKE ${'dm:%:' + who.id})))
            AND m.id>COALESCE(r.last_read,0) AND NOT (m.sender_kind='employee' AND m.sender_id=${Number(who.id)})`;
    return Number(rows[0]?.n || 0);
  } catch { return 0; }
}

async function names() {
  const rows = await sql`SELECT id,name,employment_status FROM employees`;
  return new Map(rows.map(r => [Number(r.id), r]));
}
const senderName = (m, nm) => m.sender_kind === 'manager' ? 'Manager' : (nm.get(Number(m.sender_id))?.name || 'Painter');

/* Conversation list: team + one entry per coworker (painter) or per painter pair (manager history). */
async function roomList(who) {
  const nm = await names();
  const last = await sql`SELECT m.room,m.id,m.body,m.mime,m.filename,m.sender_kind,m.sender_id,m.created_at FROM chat_room_messages m
    JOIN (SELECT room,MAX(id) AS id FROM chat_room_messages GROUP BY room) x ON x.id=m.id`;
  const lastBy = new Map(last.map(r => [r.room, r]));
  const unreadBy = new Map((await sql`SELECT m.room,COUNT(*) AS n FROM chat_room_messages m LEFT JOIN chat_room_reads r ON r.room=m.room AND r.reader_kind=${who.kind} AND r.reader_id=${Number(who.id)}
    WHERE m.id>COALESCE(r.last_read,0) AND NOT (m.sender_kind=${who.kind} AND m.sender_id=${Number(who.id)}) GROUP BY m.room`).map(r => [r.room, Number(r.n)]));
  const unread = room => unreadBy.get(room) || 0;
  const entry = (room, title, sub) => { const l = lastBy.get(room); return { room, title, sub, last_text: l ? preview(l) : '', last_from: l ? senderName(l, nm) : '', last_at: l?.created_at || null, unread: unread(room) }; };
  const out = [entry('team', 'Team group', 'All painters and the manager')];
  if (who.kind === 'manager') {
    for (const r of last.filter(r => r.room.startsWith('dm:'))) {
      const [a, b] = dmIds(r.room); out.push({ ...entry(r.room, `${nm.get(a)?.name || 'Painter'} ↔ ${nm.get(b)?.name || 'Painter'}`, 'Painter chat · read only'), unread: 0 });
    }
  } else {
    for (const [id, e] of nm) {
      if (id === Number(who.id) || e.employment_status === 'terminated') continue;
      out.push(entry(dmRoom(who.id, id), e.name, ''));
    }
  }
  return out.sort((x, y) => (x.room === 'team' ? -1 : y.room === 'team' ? 1 : 0) || String(y.last_at || '').localeCompare(String(x.last_at || '')) || x.title.localeCompare(y.title));
}

async function messages(room, after, who) {
  const nm = await names();
  const rows = after
    ? await sql([`SELECT ${COLS} FROM chat_room_messages m WHERE m.room=`, ` AND m.id>`, ` ORDER BY m.id LIMIT 200`], room, after)
    : (await sql([`SELECT ${COLS} FROM chat_room_messages m WHERE m.room=`, ` ORDER BY m.id DESC LIMIT 100`], room)).reverse();
  const out = rows.map(m => ({ ...m, id: Number(m.id), sender_id: Number(m.sender_id), name: senderName(m, nm), mine: m.sender_kind === who.kind && Number(m.sender_id) === Number(who.id) }));
  const max = out.length ? out[out.length - 1].id : 0;
  if (max && who.kind !== 'manager' || (max && room === 'team')) await markRead(room, who, max);
  // Read ticks: in a painter chat, how far the other one has read; in the group, how many people have read each message.
  const readers = await sql`SELECT reader_kind,reader_id,last_read FROM chat_room_reads WHERE room=${room}`;
  const others = readers.filter(r => !(r.reader_kind === who.kind && Number(r.reader_id) === Number(who.id))).map(r => ({ kind: r.reader_kind, id: Number(r.reader_id), last_read: Number(r.last_read), name: r.reader_kind === 'manager' ? 'Manager' : (nm.get(Number(r.reader_id))?.name || '') }));
  return { messages: out, readers: others };
}

export default async function handler(req, res) {
  try {
    await ensureRooms();
    const u = new URL(req.url, 'https://workclock.invalid'), asEmp = u.searchParams.get('mine') === '1';
    const manager = asEmp ? null : await getManager(req), emp = manager ? null : await getEmployeeSession(req);
    if (!manager && !emp) return json(res, 401, { error: 'Login required.' });
    const who = manager ? { kind: 'manager', id: Number(manager.id) } : { kind: 'employee', id: Number(emp.id) };
    if (req.method === 'GET') {
      const fileId = Number(u.searchParams.get('file'));
      if (fileId) {
        const m = (await sql`SELECT room,blob_key,mime,filename FROM chat_room_messages WHERE id=${fileId}`)[0];
        if (!m || !m.blob_key || !access(m.room, who).read) return json(res, 404, { error: 'Not found.' });
        const body = await getBlob(m.blob_key); if (!body) return json(res, 404, { error: 'Not found.' });
        return sendBlob(res, body, m.mime, m.filename);
      }
      if (u.searchParams.get('list')) return json(res, 200, { rooms: await roomList(who) });
      const room = u.searchParams.get('room');
      if (!access(room, who).read) return json(res, 403, { error: 'You cannot open this conversation.' });
      if (who.kind === 'employee' && room.startsWith('dm:')) { const [a, b] = dmIds(room); const other = a === who.id ? b : a; const e = (await sql`SELECT employment_status FROM employees WHERE id=${other}`)[0]; if (!e) return json(res, 404, { error: 'Not found.' }); }
      if (who.kind === 'manager' && room.startsWith('dm:')) await audit('manager', who.id, 'painter_chat_viewed', { room });
      return json(res, 200, await messages(room, Number(u.searchParams.get('after')) || 0, who));
    }
    if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
    if (!requireSameOrigin(req, res)) return;
    const b = req.body || {}, room = String(b.room || '');
    if (b.action !== 'send') return json(res, 400, { error: 'Unknown action.' });
    if (!access(room, who).write) return json(res, 403, { error: who.kind === 'manager' ? 'Painter chats are read only for the manager.' : 'You cannot write here.' });
    if (room.startsWith('dm:')) { const [a, c] = dmIds(room); const other = a === who.id ? c : a; const e = (await sql`SELECT employment_status FROM employees WHERE id=${other}`)[0]; if (!e || e.employment_status === 'terminated') return json(res, 400, { error: 'This person is no longer with the company.' }); }
    const body = cleanBody(b.body); if (body === null) return json(res, 400, { error: `Messages can be ${MAX_TEXT} characters at most.` });
    if (!body) return json(res, 400, { error: 'Write a message first.' });
    const id = await addRoomMessage(room, who, { body });
    return json(res, 200, { ok: true, id });
  } catch (e) { console.error(e); return json(res, 500, { error: 'Server error' }); }
}
