import { sql, sqlBatch, json, getManager, getEmployeeSession, requireSameOrigin, audit, nowIso, settingNumber } from './_db.js';
import { effectiveShiftPay } from './_time.js';
import { rateBook, rateOn } from './_wages.js';

/* Performance and bonus, owner's rules of December 2026. Scores run 0-100.
   Days are Monday-Friday of the calendar month; weekends are not scored.

   Manager evaluation   25  one score per month, 0-25. 18 until the manager changes it.
   On-time clock-in     20  per day, first clock-in: before 7:50 = 0, 7:50-7:55 = half,
                            7:55-8:10 = full, 8:10-8:15 = half, after 8:15 = 0.
   Daily paid hours     20  per day: 7.70-8.15 h = full, 7.20-7.70 or 8.15-8.30 = half,
                            anything else = 0.
   Clock-out location    5  per day: a clock-out outside the allowed radius = 0, else full.
   Absent w/o notice    10  monthly: 10, or 0 when there was a no-show / absence without notice.
   Complaints/touch-ups 20  monthly: 0 = 20, 1 (complaint OR touch-up) = 5, 2 (both) = 0.

   Each per-day rule = weight x the average day credit (full 1, half 0.5, zero 0) over
   the days that count. A day counts when the painter clocked in, or when the manager
   marked it: No show / Absent / Unpaid leave = 0 for that day, Paid / Approved leave =
   full. A weekday with no clock-in and no mark is left out (the manager is reminded
   to mark it). Marks never change pay or hours.

   Bonus: each counted day from 2026-11-30 earns (0.65 / 5) h x that day's performance
   x the painter's hourly rate that day, so a full week at 100% = 0.65 h, about 2.6 h a
   month. A day's performance = its clock-in, hours and location credit + the month's
   evaluation, absence and quality points; a zero-marked day earns nothing. The 0.65 is
   a manager setting. Painters can request their bonus every 3 months. */

export const RULES = {
  evalMax: 25, evalDefault: 18, punctMax: 20, hoursMax: 20, locMax: 5, absenceMax: 10, qualityMax: 20,
  bonusFrom: '2026-11-30', bonusPerWeekDefault: 0.65, requestEveryMonths: 3
};
export const MARKS = {
  no_show: { credit: 0, label: 'No show (absent without notice)', absence: true },
  absent: { credit: 0, label: 'Absent (with notice)' },
  unpaid: { credit: 0, label: 'Unpaid leave' },
  paid: { credit: 1, label: 'Paid leave' },
  approved: { credit: 1, label: 'Approved leave' }
};
export const clockCredit = m => m < 470 ? 0 : m < 475 ? 0.5 : m <= 490 ? 1 : m <= 495 ? 0.5 : 0;
export const hoursCredit = h => {
  const x = Math.round(h * 100) / 100;
  if (x >= 7.7 && x <= 8.15) return 1;
  if ((x >= 7.2 && x < 7.7) || (x > 8.15 && x <= 8.3)) return 0.5;
  return 0;
};
export const absencePoints = c => Number(c) === 0 ? 10 : 0;
export const qualityPoints = c => Number(c) === 0 ? 20 : Number(c) === 1 ? 5 : 0;
export const classify = s => s == null ? null : s >= 90 ? 'Excellent' : s >= 80 ? 'Good' : s >= 70 ? 'Average' : s >= 60 ? 'Needs improvement' : 'Poor performance';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS performance_inputs (
     employee_id INTEGER NOT NULL REFERENCES employees(id), month TEXT NOT NULL,
     evaluation REAL, absences INTEGER, touchups INTEGER, note TEXT, updated_at TEXT NOT NULL,
     PRIMARY KEY (employee_id, month))`,
  `CREATE TABLE IF NOT EXISTS performance_weekly (
     employee_id INTEGER NOT NULL REFERENCES employees(id), week_start TEXT NOT NULL,
     rating REAL, comment TEXT, hours_exception TEXT,
     updated_at TEXT NOT NULL, updated_by INTEGER,
     PRIMARY KEY (employee_id, week_start))`,
  `CREATE TABLE IF NOT EXISTS performance_day_exceptions (
     employee_id INTEGER NOT NULL REFERENCES employees(id), day TEXT NOT NULL, reason TEXT NOT NULL,
     created_at TEXT NOT NULL, created_by INTEGER, PRIMARY KEY (employee_id, day))`,
  `CREATE TABLE IF NOT EXISTS performance_day_marks (
     employee_id INTEGER NOT NULL REFERENCES employees(id), day TEXT NOT NULL, mark TEXT NOT NULL, note TEXT,
     created_at TEXT NOT NULL, created_by INTEGER, PRIMARY KEY (employee_id, day))`,
  `CREATE TABLE IF NOT EXISTS performance_incidents (
     id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL REFERENCES employees(id),
     date TEXT NOT NULL, kind TEXT NOT NULL, project TEXT, reason TEXT, excused INTEGER NOT NULL DEFAULT 0,
     created_at TEXT NOT NULL, created_by INTEGER)`,
  `CREATE INDEX IF NOT EXISTS performance_incidents_emp ON performance_incidents(employee_id, date)`,
  `CREATE TABLE IF NOT EXISTS bonus_requests (
     id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER NOT NULL REFERENCES employees(id),
     period_from TEXT NOT NULL, period_to TEXT NOT NULL, hours REAL NOT NULL, amount REAL NOT NULL,
     approved_amount REAL, status TEXT NOT NULL DEFAULT 'pending', note TEXT, manager_note TEXT,
     created_at TEXT NOT NULL, decided_at TEXT, decided_by INTEGER, seen_at TEXT)`,
  `CREATE INDEX IF NOT EXISTS bonus_requests_emp ON bonus_requests(employee_id, created_at)`,
  /* Dated bonus-hours changes. employee_id NULL = the company rate for everyone; per_week NULL on a
     painter row = back to the company rate from that date. */
  `CREATE TABLE IF NOT EXISTS bonus_rate_changes (
     id INTEGER PRIMARY KEY AUTOINCREMENT, employee_id INTEGER REFERENCES employees(id), per_week REAL,
     start_date TEXT NOT NULL, created_at TEXT NOT NULL, created_by INTEGER)`
];
let ready = false;
export async function ensurePerformance() {
  if (ready) return;
  await sqlBatch(SCHEMA.map(s => [s]));
  const cols = (await sql`SELECT name FROM pragma_table_info('performance_inputs')`).map(c => c.name);
  for (const [c, d] of [['absences', 'INTEGER'], ['absence_code', 'INTEGER'], ['quality_code', 'INTEGER'], ['finalized_at', 'TEXT'], ['finalized_by', 'INTEGER'], ['final_score', 'REAL'], ['eval_score', 'REAL'], ['eval_comment', 'TEXT']])
    if (!cols.includes(c)) await sql([`ALTER TABLE performance_inputs ADD COLUMN ${c} ${d}`]);
  const xc = (await sql`SELECT name FROM pragma_table_info('performance_day_exceptions')`).map(c => c.name);
  for (const c of ['punct_credit', 'hours_credit', 'loc_credit']) if (!xc.includes(c)) await sql([`ALTER TABLE performance_day_exceptions ADD COLUMN ${c} REAL`]);
  ready = true;
}

export async function companyTz() {
  const r = (await sql`SELECT value FROM app_settings WHERE key='company_timezone'`)[0];
  return r?.value || 'America/New_York';
}
function parts(iso, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}
export const localNow = tz => parts(new Date().toISOString(), tz);
const pad = n => String(n).padStart(2, '0');
const addDays = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const mondayOf = d => { const x = new Date(d + 'T00:00:00Z'); return addDays(d, -((x.getUTCDay() + 6) % 7)); };
const weekday = d => new Date(d + 'T00:00:00Z').getUTCDay(); // 0 Sun ... 6 Sat
const r2 = v => v == null ? null : Math.round(v * 100) / 100;
const r3 = v => v == null ? null : Math.round(v * 1000) / 1000;
const hm = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
export function addMonths(month, n) { const [y, m] = month.split('-').map(Number); const d = new Date(Date.UTC(y, m - 1 + n, 1)); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`; }
const monthEnd = month => addDays(`${addMonths(month, 1)}-01`, -1);
export const bonusPerWeek = () => settingNumber('bonus_hours_per_week', RULES.bonusPerWeekDefault);
/* Bonus hours per full week at 100% for a painter on a day: the painter's own latest change that has
   started, else the company's latest change that has started, else the base setting. */
export async function bonusSchedule() {
  await ensurePerformance();
  const base = await bonusPerWeek();
  const rows = await sql`SELECT id,employee_id,per_week,start_date,created_at FROM bonus_rate_changes ORDER BY start_date, id`;
  const company = rows.filter(r => r.employee_id == null).map(r => ({ id: r.id, start: r.start_date, per_week: Number(r.per_week) }));
  const byEmp = new Map();
  for (const r of rows.filter(r => r.employee_id != null)) {
    const k = String(r.employee_id); if (!byEmp.has(k)) byEmp.set(k, []);
    byEmp.get(k).push({ id: r.id, start: r.start_date, per_week: r.per_week == null ? null : Number(r.per_week) });
  }
  const last = (list, d) => { let x = null; for (const r of list || []) if (r.start <= d) x = r; return x; };
  const companyOn = d => { const c = last(company, d); return c ? c.per_week : base; };
  const on = (empId, d) => { const p = last(byEmp.get(String(empId)), d); return p && p.per_week != null ? p.per_week : companyOn(d); };
  const custom = (empId, d) => { const p = last(byEmp.get(String(empId)), d); return !!(p && p.per_week != null); };
  return { base, company, byEmp, on, companyOn, custom };
}

/* Scores for one month 'YYYY-MM' for every employee, or one. */
export async function monthScores(month, onlyId) {
  await ensurePerformance();
  const tz = await companyTz(), minimum = await settingNumber('project_completed_min_paid_hours', 8), sched = await bonusSchedule();
  const today = localNow(tz).date;
  const first = `${month}-01`, last = monthEnd(month);
  const days = []; for (let d = first; d <= last && d <= today; d = addDays(d, 1)) if (weekday(d) >= 1 && weekday(d) <= 5) days.push(d);
  const from = new Date(Date.parse(first + 'T00:00:00Z') - 86400000).toISOString(), to = new Date(Date.parse(last + 'T00:00:00Z') + 2 * 86400000).toISOString();
  const emps = onlyId ? await sql`SELECT id,name,title,employment_status,hourly_wage FROM employees WHERE id=${onlyId}`
    : await sql`SELECT id,name,title,employment_status,hourly_wage FROM employees ORDER BY CASE employment_status WHEN 'active' THEN 0 WHEN 'vacation' THEN 1 ELSE 2 END, name`;
  const shifts = await sql`SELECT s.id,s.employee_id,s.clock_in,s.clock_out,s.clock_out_note,s.manager_review_status,s.manager_custom_paid_hours,
      (SELECT mf.paid_hours FROM manager_force_clockouts mf WHERE mf.shift_id=s.id ORDER BY mf.created_at DESC LIMIT 1) AS manager_force_paid_hours,
      (SELECT COUNT(*) FROM rejected_clock_outs r WHERE r.shift_id=s.id) AS outside
    FROM shifts s WHERE s.clock_in>=${from} AND s.clock_in<${to} ORDER BY s.clock_in`;
  const inputs = await sql`SELECT * FROM performance_inputs WHERE month=${month}`;
  const dayEx = await sql`SELECT * FROM performance_day_exceptions WHERE day>=${first} AND day<=${last}`;
  const sixFrom = `${addMonths(month, -5)}-01`;
  const marks = await sql`SELECT * FROM performance_day_marks WHERE day>=${sixFrom} AND day<=${last}`;
  const incidents = await sql`SELECT * FROM performance_incidents WHERE date>=${sixFrom} AND date<=${last} ORDER BY date`;
  const book = await rateBook();
  const inBy = new Map(inputs.map(i => [String(i.employee_id), i]));
  const exBy = new Map(dayEx.map(x => [`${x.employee_id}|${x.day}`, x]));
  const markBy = new Map(marks.map(x => [`${x.employee_id}|${x.day}`, x]));
  const out = [];

  for (const e of emps) {
    const mine = shifts.filter(s => String(s.employee_id) === String(e.id));
    const byDay = new Map();
    for (const s of mine) {
      const p = parts(s.clock_in, tz);
      const o = byDay.get(p.date) || { first: null, hours: 0, open: false, outside: false };
      if (o.first == null || p.minutes < o.first) o.first = p.minutes;
      if (s.clock_out) o.hours += effectiveShiftPay(s, minimum); else o.open = true;
      if (Number(s.outside) > 0) o.outside = true;
      byDay.set(p.date, o);
    }
    const inp = inBy.get(String(e.id)) || {};
    const evalSet = inp.eval_score != null;
    const evalPts = evalSet ? Number(inp.eval_score) : RULES.evalDefault;
    const empMarks = marks.filter(x => String(x.employee_id) === String(e.id));
    const inc = incidents.filter(x => String(x.employee_id) === String(e.id));
    const inMonth = inc.filter(x => x.date.slice(0, 7) === month);
    const counted = list => list.filter(x => !Number(x.excused));
    const noShowMonth = empMarks.filter(x => x.mark === 'no_show' && x.day.slice(0, 7) === month).length;
    const absMonth = counted(inMonth.filter(x => x.kind === 'absence')).length + noShowMonth;
    const absSix = counted(inc.filter(x => x.kind === 'absence')).length + empMarks.filter(x => x.mark === 'no_show').length;
    const complaints = counted(inMonth.filter(x => x.kind === 'complaint')).length, touchups = counted(inMonth.filter(x => x.kind === 'touchup')).length;
    // Default: nothing happened (full points) until a no-show, an incident or the manager says otherwise.
    const autoAbsence = absMonth > 0 ? 1 : 0, autoQuality = (complaints > 0) + (touchups > 0);
    const absenceCode = inp.absence_code != null ? Number(inp.absence_code) : inp.absences != null ? (Number(inp.absences) > 0 ? 1 : 0) : autoAbsence;
    const qualityCode = inp.quality_code != null ? Number(inp.quality_code) : inp.touchups != null ? Math.min(2, Number(inp.touchups)) : autoQuality;
    const absPts = absencePoints(absenceCode), qualPts = qualityPoints(qualityCode);

    const dayRows = [];
    for (const d of days) {
      const w = byDay.get(d), mk = markBy.get(`${e.id}|${d}`), ex = exBy.get(`${e.id}|${d}`);
      const rate = rateOn(book, e.id, d, e.hourly_wage);
      let row;
      if (mk && MARKS[mk.mark]) {
        const c = MARKS[mk.mark].credit;
        row = { date: d, mark: mk.mark, mark_note: mk.note || '', clock: c, hours: c, loc: c, first_in: w?.first != null ? hm(w.first) : null, paid_hours: w ? r2(w.hours) : 0 };
      } else if (w && w.first != null) {
        if (w.open) { dayRows.push({ date: d, in_progress: true, first_in: hm(w.first), clock: clockCredit(w.first), paid_hours: r2(w.hours), rate: r2(rate) }); continue; }
        const punctAuto = clockCredit(w.first), hoursAuto = hoursCredit(w.hours), locAuto = w.outside ? 0 : 1;
        // Legacy exceptions (reason only) meant full clock-in credit.
        const legacy = ex && ex.punct_credit == null && ex.hours_credit == null && ex.loc_credit == null;
        row = { date: d, first_in: hm(w.first), paid_hours: r2(w.hours), outside: w.outside,
          clock: ex?.punct_credit != null ? Number(ex.punct_credit) : legacy ? 1 : punctAuto,
          hours: ex?.hours_credit != null ? Number(ex.hours_credit) : hoursAuto,
          loc: ex?.loc_credit != null ? Number(ex.loc_credit) : locAuto,
          auto: { clock: punctAuto, hours: hoursAuto, loc: locAuto }, exception: ex ? ex.reason : null };
      } else continue;
      const zero = row.mark && MARKS[row.mark].credit === 0;
      row.perf = zero ? 0 : r2(row.clock * RULES.punctMax + row.hours * RULES.hoursMax + row.loc * RULES.locMax + evalPts + absPts + qualPts);
      const perWeek = sched.on(e.id, d), bh = d >= RULES.bonusFrom ? perWeek / 5 * row.perf / 100 : 0;
      row.bonus_hours = r3(bh); row.bonus_pay = r2(bh * rate); row.rate = r2(rate); row.per_week = perWeek;
      row.max_bonus_pay = d >= RULES.bonusFrom ? r2(perWeek / 5 * rate) : 0;
      dayRows.push(row);
    }
    const scored = dayRows.filter(x => !x.in_progress);
    const worked = scored.length > 0;
    const avg = k => scored.length ? scored.reduce((a, x) => a + x[k], 0) / scored.length : null;
    const punct = worked ? RULES.punctMax * avg('clock') : null, hrs = worked ? RULES.hoursMax * avg('hours') : null, loc = worked ? RULES.locMax * avg('loc') : null;
    const total = worked ? punct + hrs + loc + evalPts + absPts + qualPts : null;
    // Weeks (for display): Monday-Friday groups inside this month.
    const weekMap = new Map();
    for (const x of dayRows) { const wk = mondayOf(x.date); if (!weekMap.has(wk)) weekMap.set(wk, []); weekMap.get(wk).push(x); }
    const weeks = [...weekMap.entries()].map(([wk, list]) => {
      const sc = list.filter(x => !x.in_progress), a = k => sc.length ? sc.reduce((s, x) => s + x[k], 0) / sc.length : null;
      const score = sc.length ? RULES.punctMax * a('clock') + RULES.hoursMax * a('hours') + RULES.locMax * a('loc') + evalPts + absPts + qualPts : null;
      return { week_start: wk, week_end: addDays(wk, 6), days: list, score: r2(score),
        bonus_hours: r3(sc.reduce((s, x) => s + x.bonus_hours, 0)), bonus_pay: r2(sc.reduce((s, x) => s + x.bonus_pay, 0)), max_bonus_pay: r2(sc.reduce((s, x) => s + x.max_bonus_pay, 0)) };
    });
    const alerts = [];
    if (absMonth >= 2) alerts.push({ level: 'high', text: `${absMonth} absences without notice this month: termination review.` });
    if (absSix >= 4) alerts.push({ level: 'high', text: `${absSix} absences without notice in 6 months: termination review.` });
    else if (absSix === 3) alerts.push({ level: 'mid', text: '3 absences without notice in 6 months: final warning.' });
    if (complaints > 1 || touchups > 1) alerts.push({ level: 'mid', text: `${complaints} complaints and ${touchups} touch-ups this month: limit exceeded, review and warning.` });
    const rate = rateOn(book, e.id, monthEnd(month) < today ? monthEnd(month) : today, e.hourly_wage);
    const bonusHours = scored.reduce((s, x) => s + x.bonus_hours, 0), bonusPay = scored.reduce((s, x) => s + x.bonus_pay, 0), maxPay = scored.reduce((s, x) => s + x.max_bonus_pay, 0);
    out.push({
      employee_id: String(e.id), name: e.name, title: e.title, employment_status: e.employment_status, month, rate: r2(rate), worked,
      days: dayRows, weeks, days_counted: scored.length,
      on_time: scored.filter(x => x.clock === 1).length, half_days: scored.filter(x => x.clock === 0.5).length, zero_days: scored.filter(x => x.clock === 0).length,
      hours_full: scored.filter(x => x.hours === 1).length, hours_half: scored.filter(x => x.hours === 0.5).length,
      outside_days: scored.filter(x => x.loc === 0 && !x.mark).length,
      marked: scored.filter(x => x.mark).map(x => ({ date: x.date, mark: x.mark })),
      avg_paid_hours: worked ? r2(scored.filter(x => !x.mark).reduce((s, x) => s + (x.paid_hours || 0), 0) / Math.max(1, scored.filter(x => !x.mark).length)) : null,
      points: { clock: r2(punct), hours: r2(hrs), location: r2(loc), eval: evalPts, absence: absPts, quality: qualPts },
      eval_set: evalSet, eval_comment: inp.eval_comment || '',
      absence_code: absenceCode, quality_code: qualityCode, codes_manual: { absence: inp.absence_code != null, quality: inp.quality_code != null },
      incidents: inMonth.map(x => ({ id: x.id, date: x.date, kind: x.kind, project: x.project || '', reason: x.reason || '', excused: !!Number(x.excused) })),
      counts: { absences: absMonth, no_shows: noShowMonth, absences_6mo: absSix, complaints, touchups },
      alerts, finalized_at: inp.finalized_at || null,
      total: r2(total), classification: classify(total),
      bonus_hours: r3(bonusHours), bonus_pay: r2(bonusPay), max_bonus_pay: r2(maxPay),
      bonus_per_week: sched.on(e.id, today), bonus_custom: sched.custom(e.id, today), bonus_changes: sched.byEmp.get(String(e.id)) || []
    });
  }
  return { tz, month, today, rules: RULES, bonus_per_week: sched.companyOn(today), bonus_base: sched.base, bonus_company: sched.company, employees: out };
}

/* Scores for one Monday-Friday week. The daily rules average the week's days; the
   monthly rules (evaluation, absence, complaints) come from each day's month. The
   week belongs to the month of its Thursday: that is the month the manager edits,
   finalizes or opens from the week view. */
export async function weekScores(anyDay, onlyId) {
  const mon = mondayOf(anyDay), fri = addDays(mon, 4), main = addDays(mon, 3).slice(0, 7);
  const months = [...new Set([mon.slice(0, 7), fri.slice(0, 7)])];
  const per = []; for (const mo of months) per.push(await monthScores(mo, onlyId));
  const base = per.find(r => r.month === main) || per[0];
  const out = base.employees.map(m => {
    const rows = [], monthsInfo = [];
    for (const r of per) {
      const e = r.employees.find(x => x.employee_id === m.employee_id); if (!e) continue;
      const mine = e.days.filter(d => d.date >= mon && d.date <= fri);
      if (mine.length || r.month === main) monthsInfo.push({ month: r.month, eval: e.points.eval, absence: e.points.absence, quality: e.points.quality, eval_set: e.eval_set, finalized_at: e.finalized_at });
      for (const d of mine) rows.push({ ...d, m_eval: e.points.eval, m_abs: e.points.absence, m_qual: e.points.quality });
    }
    rows.sort((a, b) => a.date < b.date ? -1 : 1);
    const sc = rows.filter(x => !x.in_progress), worked = sc.length > 0;
    const avg = k => sc.length ? sc.reduce((a, x) => a + x[k], 0) / sc.length : null;
    const pts = worked ? { clock: RULES.punctMax * avg('clock'), hours: RULES.hoursMax * avg('hours'), location: RULES.locMax * avg('loc'), eval: avg('m_eval'), absence: avg('m_abs'), quality: avg('m_qual') }
      : { clock: null, hours: null, location: null, eval: m.points.eval, absence: m.points.absence, quality: m.points.quality };
    const total = worked ? pts.clock + pts.hours + pts.location + pts.eval + pts.absence + pts.quality : null;
    const sum = k => sc.reduce((a, x) => a + (x[k] || 0), 0), plain = sc.filter(x => !x.mark);
    return {
      employee_id: m.employee_id, name: m.name, title: m.title, employment_status: m.employment_status, rate: m.rate, worked,
      month: main, week_start: mon, week_end: addDays(mon, 6), days: rows, days_counted: sc.length,
      on_time: sc.filter(x => x.clock === 1).length, half_days: sc.filter(x => x.clock === 0.5).length, zero_days: sc.filter(x => x.clock === 0).length,
      hours_full: sc.filter(x => x.hours === 1).length, hours_half: sc.filter(x => x.hours === 0.5).length,
      outside_days: sc.filter(x => x.loc === 0 && !x.mark).length,
      avg_paid_hours: worked ? r2(plain.reduce((a, x) => a + (x.paid_hours || 0), 0) / Math.max(1, plain.length)) : null,
      points: Object.fromEntries(Object.entries(pts).map(([k, v]) => [k, r2(v)])),
      eval_set: m.eval_set, eval_comment: m.eval_comment, absence_code: m.absence_code, quality_code: m.quality_code, codes_manual: m.codes_manual,
      counts: m.counts, incidents: m.incidents, alerts: m.alerts, finalized_at: m.finalized_at, months: monthsInfo,
      total: r2(total), classification: classify(total),
      bonus_hours: r3(sum('bonus_hours')), bonus_pay: r2(sum('bonus_pay')), max_bonus_pay: r2(sum('max_bonus_pay')),
      bonus_per_week: m.bonus_per_week, bonus_custom: m.bonus_custom, bonus_changes: m.bonus_changes
    };
  });
  return { tz: base.tz, today: base.today, rules: RULES, bonus_per_week: base.bonus_per_week, bonus_base: base.bonus_base, bonus_company: base.bonus_company, week_start: mon, week_end: addDays(mon, 6), month: main, employees: out };
}

export async function yearScores(year, onlyId) {
  const tz = await companyTz(), today = localNow(tz).date, cur = today.slice(0, 7);
  const months = []; for (let m = 1; m <= 12; m++) { const mo = `${year}-${pad(m)}`; if (mo <= cur) months.push(mo); }
  const per = {};
  for (const mo of months) {
    const r = await monthScores(mo, onlyId);
    for (const e of r.employees) {
      const p = (per[e.employee_id] ||= { employee_id: e.employee_id, name: e.name, title: e.title, employment_status: e.employment_status, rate: e.rate, bonus_per_week: e.bonus_per_week, bonus_custom: e.bonus_custom, bonus_changes: e.bonus_changes, months: {}, notFinal: [], bonus_hours: 0, bonus_pay: 0 });
      p.months[mo] = e.worked ? e.total : null;
      if (e.worked && !e.finalized_at && mo < cur) p.notFinal.push(mo);
      p.bonus_hours += e.bonus_hours || 0; p.bonus_pay += e.bonus_pay || 0;
    }
  }
  const rows = Object.values(per).map(p => {
    const vals = Object.values(p.months).filter(v => v != null);
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    return { ...p, average: r2(avg), classification: classify(avg), months_worked: vals.length, final: !p.notFinal.length, bonus_hours: r3(p.bonus_hours), bonus_pay: r2(p.bonus_pay) };
  });
  rows.filter(r => r.average != null).sort((a, b) => b.average - a.average).forEach((r, i) => { r.rank = i + 1; });
  const sched = await bonusSchedule();
  return { tz, rules: RULES, months, employees: rows, bonus_per_week: sched.companyOn(today), bonus_base: sched.base, bonus_company: sched.company };
}

/* Bonus earned per finished day since the bonus started, for one painter. */
async function bonusDays(empId) {
  const tz = await companyTz(), today = localNow(tz).date, out = [];
  for (let mo = RULES.bonusFrom.slice(0, 7); mo <= today.slice(0, 7); mo = addMonths(mo, 1)) {
    const e = (await monthScores(mo, empId)).employees[0]; if (!e) continue;
    for (const d of e.days) if (!d.in_progress && d.date < today && d.date >= RULES.bonusFrom) out.push(d);
  }
  return { days: out, today };
}
const dateOf = iso => String(iso || '').slice(0, 10);
export async function bonusSummary(empId) {
  await ensurePerformance();
  const { days, today } = await bonusDays(empId);
  const reqs = await sql`SELECT * FROM bonus_requests WHERE employee_id=${empId} ORDER BY created_at DESC`;
  const live = reqs.filter(r => r.status !== 'denied');
  const lastTo = live.length ? live.reduce((m, r) => r.period_to > m ? r.period_to : m, '') : '';
  const open = days.filter(d => !lastTo || d.date > lastTo);
  const sum = (l, k) => l.reduce((a, d) => a + (d[k] || 0), 0);
  const anchor = live.length ? dateOf(live[0].created_at) : RULES.bonusFrom;
  const [ay, am, ad] = anchor.split('-').map(Number);
  const nextDate = new Date(Date.UTC(ay, am - 1 + RULES.requestEveryMonths, ad)).toISOString().slice(0, 10);
  const pending = reqs.find(r => r.status === 'pending');
  const wk = mondayOf(today), mo = today.slice(0, 7);
  return {
    today, from: RULES.bonusFrom, available_hours: r3(sum(open, 'bonus_hours')), available_pay: r2(sum(open, 'bonus_pay')),
    available_from: open[0]?.date || null, available_to: open.length ? open[open.length - 1].date : null,
    max_available_pay: r2(sum(open, 'max_bonus_pay')),
    earned_total_pay: r2(sum(days, 'bonus_pay')), earned_total_hours: r3(sum(days, 'bonus_hours')),
    week_pay: r2(sum(days.filter(d => d.date >= wk), 'bonus_pay')), week_max: r2(sum(days.filter(d => d.date >= wk), 'max_bonus_pay')),
    month_pay: r2(sum(days.filter(d => d.date.slice(0, 7) === mo), 'bonus_pay')), month_max: r2(sum(days.filter(d => d.date.slice(0, 7) === mo), 'max_bonus_pay')),
    next_request: nextDate, can_request: !pending && today >= nextDate && sum(open, 'bonus_pay') > 0, pending: !!pending,
    paid_total: r2(reqs.filter(r => r.status === 'approved').reduce((a, r) => a + Number(r.approved_amount ?? r.amount), 0)),
    requests: reqs.map(r => ({ id: r.id, period_from: r.period_from, period_to: r.period_to, hours: Number(r.hours), amount: Number(r.amount), approved_amount: r.approved_amount == null ? null : Number(r.approved_amount), status: r.status, note: r.note || '', manager_note: r.manager_note || '', created_at: r.created_at, decided_at: r.decided_at }))
  };
}
export async function pendingBonusRequests() { await ensurePerformance(); return Number((await sql`SELECT COUNT(*) AS n FROM bonus_requests WHERE status='pending'`)[0].n || 0); }
export async function unseenBonusAnswers(empId) { await ensurePerformance(); return Number((await sql`SELECT COUNT(*) AS n FROM bonus_requests WHERE employee_id=${empId} AND status<>'pending' AND seen_at IS NULL`)[0].n || 0); }

/* Manager reminders: painters with no clock-in today (after 8:15, weekdays) and evaluations still on 18 in the last week of the month. */
const isPainterRole = e => !/manager|admin|owner/i.test(String(e.title || ''));
export async function managerReminders() {
  await ensurePerformance();
  const tz = await companyTz(), now = localNow(tz), today = now.date, out = { today, noClockIn: [], evalDue: null };
  const emps = (await sql`SELECT id,name,title FROM employees WHERE employment_status='active' ORDER BY name`).filter(isPainterRole);
  const wd = weekday(today);
  if (wd >= 1 && wd <= 5 && now.minutes > 495) {
    const since = new Date(Date.now() - 36 * 3600000).toISOString();
    const recent = await sql`SELECT employee_id,clock_in FROM shifts WHERE clock_in>=${since}`;
    const inToday = new Set(recent.filter(s => parts(s.clock_in, tz).date === today).map(s => String(s.employee_id)));
    const marked = new Set((await sql`SELECT employee_id FROM performance_day_marks WHERE day=${today}`).map(m => String(m.employee_id)));
    out.noClockIn = emps.filter(e => !inToday.has(String(e.id)) && !marked.has(String(e.id))).map(e => ({ id: String(e.id), name: e.name }));
  }
  // Last 7 days of the month (and the first 3 of the next one, for the month just ended).
  const mo = today.slice(0, 7), daysLeft = (Date.parse(monthEnd(mo) + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000;
  const target = daysLeft <= 6 ? mo : Number(today.slice(8, 10)) <= 3 ? addMonths(mo, -1) : null;
  if (target) {
    const from = new Date(Date.parse(`${target}-01T00:00:00Z`) - 86400000).toISOString(), to = new Date(Date.parse(monthEnd(target) + 'T00:00:00Z') + 2 * 86400000).toISOString();
    const worked = new Set((await sql`SELECT DISTINCT employee_id FROM shifts WHERE clock_in>=${from} AND clock_in<${to}`).map(r => String(r.employee_id)));
    const inputs = new Map((await sql`SELECT employee_id,eval_score,finalized_at FROM performance_inputs WHERE month=${target}`).map(r => [String(r.employee_id), r]));
    const due = emps.filter(e => worked.has(String(e.id)) && inputs.get(String(e.id))?.eval_score == null && !inputs.get(String(e.id))?.finalized_at);
    if (due.length) out.evalDue = { month: target, names: due.map(e => e.name), days_left: target === mo ? daysLeft : 0 };
  }
  return out;
}

const okMonth = v => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(v || ''));
const okDay = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) && !Number.isNaN(Date.parse(v));
async function isFinalized(id, month) { const r = (await sql`SELECT finalized_at FROM performance_inputs WHERE employee_id=${id} AND month=${month}`)[0]; return !!r?.finalized_at; }
const lockedMsg = 'This month is finalized. Reopen it first to change anything.';
const credit = v => v === '' || v == null ? null : [0, 0.5, 1].includes(Number(v)) ? Number(v) : undefined;

export default async function handler(req, res) {
  try {
    await ensurePerformance();
    const u = new URL(req.url, 'https://workclock.invalid'), b = req.body || {};
    const month = u.searchParams.get('month'), year = Number(u.searchParams.get('year'));
    if (u.searchParams.get('mine') === '1') {
      const emp = await getEmployeeSession(req); if (!emp) return json(res, 401, { error: 'Employee login required.' });
      if (req.method === 'POST') {
        if (!requireSameOrigin(req, res)) return;
        if (b.action === 'bonus_seen') { await sql`UPDATE bonus_requests SET seen_at=${nowIso()} WHERE employee_id=${emp.id} AND status<>'pending' AND seen_at IS NULL`; return json(res, 200, { ok: true }); }
        if (b.action !== 'bonus_request') return json(res, 400, { error: 'Unknown action.' });
        const s = await bonusSummary(emp.id);
        if (s.pending) return json(res, 400, { error: 'You already have a bonus request waiting.' });
        if (s.today < s.next_request) return json(res, 400, { error: `You can request your bonus from ${s.next_request}.` });
        if (!(s.available_pay > 0)) return json(res, 400, { error: 'There is no bonus to request yet.' });
        const note = String(b.note || '').trim().slice(0, 300) || null;
        await sql`INSERT INTO bonus_requests(employee_id,period_from,period_to,hours,amount,status,note,created_at) VALUES(${emp.id},${s.available_from},${s.available_to},${s.available_hours},${s.available_pay},'pending',${note},${nowIso()})`;
        await audit('employee', emp.id, 'bonus_requested', { amount: s.available_pay, from: s.available_from, to: s.available_to });
        return json(res, 200, { ok: true, bonus: await bonusSummary(emp.id) });
      }
      if (u.searchParams.get('bonus') === '1') return json(res, 200, { bonus: await bonusSummary(emp.id) });
      const week = u.searchParams.get('week');
      if (okDay(week)) {
        const r = await weekScores(week, emp.id), prev = await weekScores(addDays(r.week_start, -7), emp.id);
        return json(res, 200, { ...r, bonus_per_week: r.employees[0]?.bonus_per_week ?? r.bonus_per_week, bonus_company: undefined, bonus_base: undefined, me: r.employees[0] || null, prev: prev.employees[0] ? { total: prev.employees[0].total, week_start: prev.week_start } : null, employees: undefined, bonus: await bonusSummary(emp.id) });
      }
      if (okMonth(month)) { const r = await monthScores(month, emp.id); return json(res, 200, { ...r, bonus_per_week: r.employees[0]?.bonus_per_week ?? r.bonus_per_week, bonus_company: undefined, bonus_base: undefined, me: r.employees[0] || null, employees: undefined, bonus: await bonusSummary(emp.id) }); }
      if (year >= 2000 && year <= 2100) { const r = await yearScores(year, emp.id); return json(res, 200, { ...r, me: r.employees[0] || null, employees: undefined }); }
      return json(res, 400, { error: 'Choose a month or a year.' });
    }
    const manager = await getManager(req); if (!manager) return json(res, 401, { error: 'Manager login required.' });
    if (req.method === 'GET') {
      if (u.searchParams.get('marks') === '1') {
        const f = u.searchParams.get('from'), t = u.searchParams.get('to');
        if (!okDay(f) || !okDay(t)) return json(res, 400, { error: 'Choose dates.' });
        return json(res, 200, { marks: await sql`SELECT employee_id,day,mark,note FROM performance_day_marks WHERE day>=${f} AND day<=${t}`, labels: Object.fromEntries(Object.entries(MARKS).map(([k, v]) => [k, v.label])) });
      }
      if (u.searchParams.get('reminders') === '1') return json(res, 200, await managerReminders());
      if (u.searchParams.get('bonusRequests') === '1') {
        const rows = await sql`SELECT b.*,e.name FROM bonus_requests b JOIN employees e ON e.id=b.employee_id ORDER BY CASE b.status WHEN 'pending' THEN 0 ELSE 1 END, b.created_at DESC LIMIT 200`;
        return json(res, 200, { requests: rows.map(r => ({ ...r, id: String(r.id), employee_id: String(r.employee_id), hours: Number(r.hours), amount: Number(r.amount), approved_amount: r.approved_amount == null ? null : Number(r.approved_amount) })), bonus_per_week: await bonusPerWeek() });
      }
      if (okDay(u.searchParams.get('week'))) return json(res, 200, await weekScores(u.searchParams.get('week')));
      if (okMonth(month) && u.searchParams.get('employeeId')) return json(res, 200, await monthScores(month, Number(u.searchParams.get('employeeId'))));
      if (okMonth(month)) return json(res, 200, await monthScores(month));
      if (year >= 2000 && year <= 2100) return json(res, 200, await yearScores(year));
      return json(res, 400, { error: 'Choose a month or a year.' });
    }
    if (req.method !== 'PATCH' && req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
    if (!requireSameOrigin(req, res)) return;
    const now = nowIso();
    if (b.timezone !== undefined) {
      const tz = String(b.timezone);
      try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); } catch { return json(res, 400, { error: 'Unknown time zone.' }); }
      await sql`INSERT INTO app_settings(key,value,updated_at) VALUES('company_timezone',${tz},${now}) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at`;
      await audit('manager', manager.id, 'company_timezone_set', { tz });
      return json(res, 200, { ok: true });
    }
    if (b.action === 'bonus_rate' || (b.bonusPerWeek !== undefined && b.startDate)) {
      // A dated change: for one painter (employeeId) or for the company (no employeeId).
      const empId = b.employeeId ? Number(b.employeeId) : null, start = String(b.startDate || '');
      if (!okDay(start)) return json(res, 400, { error: 'Choose the date the change starts.' });
      if (start < RULES.bonusFrom) return json(res, 400, { error: `The bonus started on ${RULES.bonusFrom}; choose that date or later.` });
      const raw = b.action === 'bonus_rate' ? b.perWeek : b.bonusPerWeek, v = raw === null || raw === '' ? null : Number(raw);
      if (v === null && !empId) return json(res, 400, { error: 'Enter bonus hours per week from 0 to 10.' });
      if (v !== null && (!Number.isFinite(v) || v < 0 || v > 10)) return json(res, 400, { error: 'Enter bonus hours per week from 0 to 10.' });
      if (empId && !(await sql`SELECT id FROM employees WHERE id=${empId}`)[0]) return json(res, 404, { error: 'Painter not found.' });
      await ensurePerformance();
      if (empId) await sql`DELETE FROM bonus_rate_changes WHERE employee_id=${empId} AND start_date=${start}`;
      else await sql`DELETE FROM bonus_rate_changes WHERE employee_id IS NULL AND start_date=${start}`;
      await sql`INSERT INTO bonus_rate_changes(employee_id,per_week,start_date,created_at,created_by) VALUES(${empId},${v},${start},${now},${manager.id})`;
      await audit('manager', manager.id, 'bonus_rate_change', { employee_id: empId, per_week: v, start_date: start });
      const sched = await bonusSchedule(), today = localNow(await companyTz()).date;
      return json(res, 200, { ok: true, bonus_per_week: sched.companyOn(today), bonus_company: sched.company, changes: empId ? (sched.byEmp.get(String(empId)) || []) : undefined });
    }
    if (b.action === 'bonus_rate_delete') {
      await ensurePerformance();
      const r = (await sql`SELECT * FROM bonus_rate_changes WHERE id=${Number(b.id)}`)[0];
      if (!r) return json(res, 404, { error: 'Change not found.' });
      await sql`DELETE FROM bonus_rate_changes WHERE id=${r.id}`;
      await audit('manager', manager.id, 'bonus_rate_change_removed', { employee_id: r.employee_id, per_week: r.per_week, start_date: r.start_date });
      return json(res, 200, { ok: true });
    }
    if (b.bonusPerWeek !== undefined) {
      const v = Number(b.bonusPerWeek);
      if (!Number.isFinite(v) || v < 0 || v > 10) return json(res, 400, { error: 'Enter bonus hours per week from 0 to 10.' });
      await sql`INSERT INTO app_settings(key,value,updated_at) VALUES('bonus_hours_per_week',${String(v)},${now}) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at`;
      await audit('manager', manager.id, 'bonus_per_week_set', { hours: v });
      return json(res, 200, { ok: true, bonus_per_week: v });
    }
    if (b.action === 'bonus_decide') {
      const r = (await sql`SELECT * FROM bonus_requests WHERE id=${Number(b.id)}`)[0];
      if (!r) return json(res, 404, { error: 'Request not found.' });
      if (!['approved', 'denied'].includes(b.status)) return json(res, 400, { error: 'Choose approve or deny.' });
      const amt = b.amount === '' || b.amount == null ? Number(r.amount) : Number(b.amount);
      if (b.status === 'approved' && (!Number.isFinite(amt) || amt < 0 || amt > 100000)) return json(res, 400, { error: 'Enter a valid amount.' });
      const mnote = String(b.note || '').trim().slice(0, 300) || null;
      await sql`UPDATE bonus_requests SET status=${b.status},approved_amount=${b.status === 'approved' ? Math.round(amt * 100) / 100 : null},manager_note=${mnote},decided_at=${now},decided_by=${manager.id},seen_at=NULL WHERE id=${r.id}`;
      await audit('manager', manager.id, 'bonus_' + b.status, { request: r.id, employee_id: r.employee_id, requested: Number(r.amount), approved: b.status === 'approved' ? amt : null, note: mnote });
      return json(res, 200, { ok: true });
    }
    const id = Number(b.employeeId); if (!Number.isInteger(id) || id <= 0) return json(res, 400, { error: 'Choose a painter.' });
    const reply = async mo => json(res, 200, { ok: true, employee: (await monthScores(mo, id)).employees[0] });

    if (b.action === 'day_mark') { // Dashboard: no show / absent / unpaid / paid / approved, or clear
      if (!okDay(b.day)) return json(res, 400, { error: 'Choose a day.' });
      const mo = b.day.slice(0, 7); if (await isFinalized(id, mo)) return json(res, 400, { error: lockedMsg });
      const mark = b.mark ? String(b.mark) : null;
      if (mark && !MARKS[mark]) return json(res, 400, { error: 'Choose how to mark the day.' });
      const note = String(b.note || '').trim().slice(0, 200) || null;
      if (mark) await sql`INSERT INTO performance_day_marks(employee_id,day,mark,note,created_at,created_by) VALUES(${id},${b.day},${mark},${note},${now},${manager.id}) ON CONFLICT(employee_id,day) DO UPDATE SET mark=excluded.mark,note=excluded.note,created_at=excluded.created_at,created_by=excluded.created_by`;
      else await sql`DELETE FROM performance_day_marks WHERE employee_id=${id} AND day=${b.day}`;
      await audit('manager', manager.id, mark ? 'performance_day_marked' : 'performance_day_mark_cleared', { employee_id: id, day: b.day, mark, note });
      return reply(mo);
    }
    if (b.action === 'eval') { // Rule: manager evaluation, monthly 0-25 (18 by default)
      if (!okMonth(b.month)) return json(res, 400, { error: 'Choose a month.' });
      if (await isFinalized(id, b.month)) return json(res, 400, { error: lockedMsg });
      const v = b.score === '' || b.score == null ? null : Number(b.score);
      if (v != null && (!Number.isFinite(v) || v < 0 || v > RULES.evalMax)) return json(res, 400, { error: 'The manager evaluation must be from 0 to 25.' });
      const comment = String(b.comment ?? '').trim().slice(0, 500) || null;
      await sql`INSERT INTO performance_inputs(employee_id,month,eval_score,eval_comment,updated_at) VALUES(${id},${b.month},${v},${comment},${now})
        ON CONFLICT(employee_id,month) DO UPDATE SET eval_score=excluded.eval_score,eval_comment=excluded.eval_comment,updated_at=excluded.updated_at`;
      await audit('manager', manager.id, 'performance_eval', { employee_id: id, month: b.month, score: v, comment });
      return reply(b.month);
    }
    if (b.action === 'day_override') { // adjust one day's clock-in / hours / location credit
      if (!okDay(b.day)) return json(res, 400, { error: 'Choose a day.' });
      const mo = b.day.slice(0, 7); if (await isFinalized(id, mo)) return json(res, 400, { error: lockedMsg });
      const pc = credit(b.clock), hc = credit(b.hours), lc = credit(b.loc);
      if ([pc, hc, lc].includes(undefined)) return json(res, 400, { error: 'Choose full, half or zero.' });
      const reason = String(b.reason || '').trim().slice(0, 200);
      if (pc == null && hc == null && lc == null) await sql`DELETE FROM performance_day_exceptions WHERE employee_id=${id} AND day=${b.day}`;
      else {
        if (!reason) return json(res, 400, { error: 'Write the reason for the change.' });
        await sql`INSERT INTO performance_day_exceptions(employee_id,day,reason,punct_credit,hours_credit,loc_credit,created_at,created_by) VALUES(${id},${b.day},${reason},${pc},${hc},${lc},${now},${manager.id})
          ON CONFLICT(employee_id,day) DO UPDATE SET reason=excluded.reason,punct_credit=excluded.punct_credit,hours_credit=excluded.hours_credit,loc_credit=excluded.loc_credit,created_at=excluded.created_at,created_by=excluded.created_by`;
      }
      await audit('manager', manager.id, 'performance_day_override', { employee_id: id, day: b.day, clock: pc, hours: hc, loc: lc, reason });
      return reply(mo);
    }
    if (b.action === 'codes') { // absence and complaints/touch-ups; '' = automatic from the records
      if (!okMonth(b.month)) return json(res, 400, { error: 'Choose a month.' });
      if (await isFinalized(id, b.month)) return json(res, 400, { error: lockedMsg });
      const ab = b.absence_code === '' || b.absence_code == null ? null : Number(b.absence_code);
      const qu = b.quality_code === '' || b.quality_code == null ? null : Number(b.quality_code);
      if (ab != null && ![0, 1].includes(ab)) return json(res, 400, { error: 'Absence code must be 0 or 1.' });
      if (qu != null && ![0, 1, 2].includes(qu)) return json(res, 400, { error: 'Quality code must be 0, 1 or 2.' });
      await sql`INSERT INTO performance_inputs(employee_id,month,absence_code,quality_code,updated_at) VALUES(${id},${b.month},${ab},${qu},${now})
        ON CONFLICT(employee_id,month) DO UPDATE SET absence_code=excluded.absence_code,quality_code=excluded.quality_code,absences=NULL,touchups=NULL,updated_at=excluded.updated_at`;
      await audit('manager', manager.id, 'performance_codes', { employee_id: id, month: b.month, absence_code: ab, quality_code: qu });
      return reply(b.month);
    }
    if (b.action === 'incident_add') {
      if (!okDay(b.date)) return json(res, 400, { error: 'Choose the date.' });
      if (!['absence', 'complaint', 'touchup'].includes(b.kind)) return json(res, 400, { error: 'Choose absence, complaint or touch-up.' });
      const mo = b.date.slice(0, 7); if (await isFinalized(id, mo)) return json(res, 400, { error: lockedMsg });
      const reason = String(b.reason || '').trim().slice(0, 500), project = String(b.project || '').trim().slice(0, 120) || null;
      if (!reason) return json(res, 400, { error: 'Write what happened.' });
      await sql`INSERT INTO performance_incidents(employee_id,date,kind,project,reason,excused,created_at,created_by) VALUES(${id},${b.date},${b.kind},${project},${reason},${b.excused ? 1 : 0},${now},${manager.id})`;
      await audit('manager', manager.id, 'performance_incident', { employee_id: id, date: b.date, kind: b.kind, excused: !!b.excused, reason });
      return reply(mo);
    }
    if (b.action === 'incident_delete') {
      const x = (await sql`SELECT * FROM performance_incidents WHERE id=${Number(b.id)} AND employee_id=${id}`)[0];
      if (!x) return json(res, 404, { error: 'Not found.' });
      const mo = x.date.slice(0, 7); if (await isFinalized(id, mo)) return json(res, 400, { error: lockedMsg });
      await sql`DELETE FROM performance_incidents WHERE id=${x.id}`;
      await audit('manager', manager.id, 'performance_incident_deleted', { employee_id: id, incident: x });
      return reply(mo);
    }
    if (b.action === 'finalize' || b.action === 'reopen') {
      if (!okMonth(b.month)) return json(res, 400, { error: 'Choose a month.' });
      const e = (await monthScores(b.month, id)).employees[0];
      if (!e || !e.worked) return json(res, 400, { error: 'No work this month: nothing to finalize.' });
      if (b.action === 'finalize') {
        await sql`INSERT INTO performance_inputs(employee_id,month,updated_at,finalized_at,finalized_by,final_score) VALUES(${id},${b.month},${now},${now},${manager.id},${e.total})
          ON CONFLICT(employee_id,month) DO UPDATE SET finalized_at=excluded.finalized_at,finalized_by=excluded.finalized_by,final_score=excluded.final_score`;
        await audit('manager', manager.id, 'performance_finalized', { employee_id: id, month: b.month, score: e.total, bonus_hours: e.bonus_hours, bonus_pay: e.bonus_pay });
      } else {
        const reason = String(b.reason || '').trim().slice(0, 300);
        if (!reason) return json(res, 400, { error: 'Write why the month is being reopened.' });
        await sql`UPDATE performance_inputs SET finalized_at=NULL,finalized_by=NULL WHERE employee_id=${id} AND month=${b.month}`;
        await audit('manager', manager.id, 'performance_reopened', { employee_id: id, month: b.month, reason });
      }
      return reply(b.month);
    }
    return json(res, 400, { error: 'Unknown action.' });
  } catch (e) { console.error(e); return json(res, 500, { error: 'Server error' }); }
}
