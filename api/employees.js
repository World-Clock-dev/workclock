import { sql, norm, json, requireManager, requireSameOrigin, audit, nowIso, hashSecret, round2 } from './_db.js';
import { setWage, wageHistory, deleteWage, companyTz, localDate } from './_wages.js';

function validEmail(value) {
  if (value === undefined || value === null || String(value).trim() === '') return null;
  const e = String(value).trim();
  return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e.toLowerCase() : undefined;
}
function validWage(value) { const n = Number(value); return Number.isFinite(n) && n >= 0 && n <= 100000 ? n : null; }
function validId(value) { const n = Number(value); return Number.isInteger(n) && n > 0 ? n : null; }
function validTitle(value) {
  if (value === undefined || value === null || String(value).trim() === '') return null;
  const t = String(value).trim().replace(/\s+/g, ' ');
  return t.length <= 80 ? t : undefined;
}
function validPin(value) { const pin = String(value || '').trim(); return /^\d{4}$/.test(pin) ? pin : null; }

export default async function handler(req, res) {
  try {
    const manager = await requireManager(req, res); if (!manager) return;
    if (!requireSameOrigin(req, res)) return;
    if (req.method === 'GET') {
      const wh = validId(new URL(req.url, 'https://workclock.invalid').searchParams.get('wageHistory'));
      if (wh) return json(res, 200, { history: await wageHistory(wh) });
      const rows = await sql`SELECT id,name,title,email,hourly_wage,active,employment_status,(pin_hash IS NOT NULL) AS has_pin FROM employees
        ORDER BY CASE employment_status WHEN 'active' THEN 0 WHEN 'vacation' THEN 1 ELSE 2 END, name`;
      // How long each person has worked here (job start date, else first shift) and raises still to come.
      const extra = new Map(rows.map(r => [String(r.id), {}]));
      try { for (const r of await sql`SELECT employee_id,start_date FROM employee_records`) if (extra.has(String(r.employee_id))) extra.get(String(r.employee_id)).start_date = r.start_date || null; } catch {}
      for (const r of await sql`SELECT employee_id,MIN(clock_in) AS first FROM shifts GROUP BY employee_id`) if (extra.has(String(r.employee_id))) extra.get(String(r.employee_id)).first_shift = r.first;
      try { const today = new Date().toISOString().slice(0, 10);
        for (const r of await sql`SELECT employee_id,effective_date,hourly_wage FROM wage_history WHERE effective_date>${today} ORDER BY effective_date`) { const x = extra.get(String(r.employee_id)); if (x && !x.next_raise) x.next_raise = { date: r.effective_date, wage: Number(r.hourly_wage) }; } } catch {}
      return json(res, 200, { employees: rows.map(r => ({ ...r, ...extra.get(String(r.id)) })) });
    }
    if (req.method === 'POST') {
      const b=req.body||{}, name=String(b.name||'').trim().replace(/\s+/g,' '), wage=validWage(b.wage??0), pin=validPin(b.pin), email=validEmail(b.email), title=validTitle(b.title);
      if (email===undefined) return json(res,400,{error:'Enter a valid employee email or leave it blank.'});
      if (title===undefined) return json(res,400,{error:'Employee title must be 80 characters or fewer.'});
      if (!name||name.length>120) return json(res,400,{error:'Enter a valid employee name (1–120 characters).'});
      if (wage===null) return json(res,400,{error:'Enter a valid hourly wage.'});
      if (!pin) return json(res,400,{error:'Enter a 4-digit employee PIN.'});
      const max=Number((await sql`SELECT value FROM app_settings WHERE key='max_active_employees' LIMIT 1`)[0]?.value||100);
      const count=await sql`SELECT count(*) AS n FROM employees WHERE active=1`;
      const existing=await sql`SELECT id FROM employees WHERE normalized_name=${norm(name)} LIMIT 1`;
      if (count[0].n>=max&&!existing.length)return json(res,400,{error:`Maximum ${max} active employees.`});
      const rows=await sql`
        INSERT INTO employees(name,normalized_name,title,email,hourly_wage,active,employment_status,pin_hash,failed_pin_attempts,pin_locked_until,updated_at)
        VALUES(${name},${norm(name)},${title},${email},${round2(wage)},1,'active',${await hashSecret(pin)},0,null,${nowIso()})
        ON CONFLICT(normalized_name) DO UPDATE SET name=excluded.name,title=excluded.title,email=excluded.email,hourly_wage=excluded.hourly_wage,active=1,employment_status='active',pin_hash=excluded.pin_hash,failed_pin_attempts=0,pin_locked_until=null,updated_at=excluded.updated_at
        RETURNING id,name,title,email,hourly_wage,active,employment_status,true AS has_pin`;
      await sql`DELETE FROM employee_sessions WHERE employee_id=${rows[0].id}`;
      await audit('manager',manager.id,existing.length?'employee_reactivated_or_updated':'employee_created',{employee_id:rows[0].id,title});
      return json(res,200,{employee:rows[0]});
    }
    if (req.method === 'PATCH') {
      const b=req.body||{},id=validId(b.id); if(!id)return json(res,400,{error:'Employee id required.'});
      if (b.action==='wage_delete') {
        const ok=await deleteWage(id,validId(b.historyId));
        if(!ok)return json(res,400,{error:'That rate cannot be removed.'});
        await audit('manager',manager.id,'wage_change_removed',{employee_id:id,history_id:b.historyId});
        return json(res,200,{ok:true});
      }
      if (b.status!==undefined) {
        const status=String(b.status||'').trim();
        if(!['active','vacation','terminated'].includes(status))return json(res,400,{error:'Status must be active, vacation, or terminated.'});
        // Terminated employees cannot sign in, but every record they produced is kept.
        const canLogIn=status!=='terminated';
        if(status==='active'){
          const max=Number((await sql`SELECT value FROM app_settings WHERE key='max_active_employees' LIMIT 1`)[0]?.value||100);
          const count=await sql`SELECT count(*) AS n FROM employees WHERE active=1 AND id<>${id}`;
          if(count[0].n>=max)return json(res,400,{error:`Maximum ${max} active employees.`});
        }
        const rows=await sql`UPDATE employees SET employment_status=${status},active=${canLogIn},updated_at=${nowIso()} WHERE id=${id} RETURNING id,name,title,email,hourly_wage,active,employment_status,(pin_hash IS NOT NULL) AS has_pin`;
        if(!rows.length)return json(res,404,{error:'Employee not found.'});
        if(!canLogIn)await sql`DELETE FROM employee_sessions WHERE employee_id=${id}`;
        await audit('manager',manager.id,'employee_status_changed',{employee_id:id,status});
        return json(res,200,{employee:rows[0]});
      }
      if (b.pin!==undefined) {
        const pin=validPin(b.pin); if(!pin)return json(res,400,{error:'PIN must be exactly 4 digits.'});
        const rows=await sql`UPDATE employees SET pin_hash=${await hashSecret(pin)},failed_pin_attempts=0,pin_locked_until=null,updated_at=${nowIso()} WHERE id=${id} RETURNING id,name,title,email,hourly_wage,active,employment_status,true AS has_pin`;
        if(!rows.length)return json(res,404,{error:'Employee not found.'});
        await sql`DELETE FROM employee_sessions WHERE employee_id=${id}`;
        await audit('manager',manager.id,'employee_pin_reset',{employee_id:id});
        return json(res,200,{employee:rows[0]});
      }
      const wage=validWage(b.wage); if(wage===null)return json(res,400,{error:'Invalid wage.'});
      const title=validTitle(b.title); if(title===undefined)return json(res,400,{error:'Employee title must be 80 characters or fewer.'});
      const email=validEmail(b.email); if(email===undefined)return json(res,400,{error:'Invalid employee email.'});
      const titleProvided=b.title!==undefined, emailProvided=b.email!==undefined;
      // A new rate starts on its effective date (today unless given); earlier shifts keep the old rate.
      const cur=(await sql`SELECT hourly_wage FROM employees WHERE id=${id}`)[0];
      if(!cur)return json(res,404,{error:'Employee not found.'});
      const eff=b.effectiveDate===undefined||b.effectiveDate===''?null:String(b.effectiveDate);
      if(eff!==null&&(!/^\d{4}-\d{2}-\d{2}$/.test(eff)||Number.isNaN(Date.parse(eff))))return json(res,400,{error:'Choose the date the new rate starts.'});
      let wageNow=Number(cur.hourly_wage);
      if(round2(wage)!==round2(cur.hourly_wage)||eff!==null){
        const day=eff||localDate(new Date(),await companyTz());
        wageNow=await setWage(id,wage,day,manager.id,String(b.wageNote||'').trim().slice(0,200)||null);
        await audit('manager',manager.id,'wage_changed',{employee_id:id,from:Number(cur.hourly_wage),to:wage,effective_date:day});
      }
      // The manager is the only one who can change a name; it is the name the employee signs in with.
      if(b.name!==undefined&&String(b.name).trim()){
        const nm=String(b.name).trim().replace(/\s+/g,' ');
        if(nm.length>120)return json(res,400,{error:'Enter a valid employee name (1–120 characters).'});
        const clash=await sql`SELECT id FROM employees WHERE normalized_name=${norm(nm)} AND id<>${id}`;
        if(clash.length)return json(res,400,{error:'Another employee already has this name.'});
        const before=(await sql`SELECT name FROM employees WHERE id=${id}`)[0];
        if(before&&before.name!==nm){
          await sql`UPDATE employees SET name=${nm},normalized_name=${norm(nm)},updated_at=${nowIso()} WHERE id=${id}`;
          try{await sql`UPDATE employee_records SET full_name=${nm} WHERE employee_id=${id}`;}catch{}
          await audit('manager',manager.id,'employee_renamed',{employee_id:id,from:before.name,to:nm});
        }
      }
      const rows=await sql`UPDATE employees SET hourly_wage=${round2(wageNow)},title=CASE WHEN ${titleProvided} THEN ${title} ELSE title END,email=CASE WHEN ${emailProvided} THEN ${email} ELSE email END,updated_at=${nowIso()} WHERE id=${id} RETURNING id,name,title,email,hourly_wage,active,employment_status,(pin_hash IS NOT NULL) AS has_pin`;
      if(!rows.length)return json(res,404,{error:'Employee not found.'});
      await audit('manager',manager.id,'employee_updated',{employee_id:id,wage,title,email});
      return json(res,200,{employee:rows[0]});
    }
    if (req.method === 'DELETE') {
      const du=new URL(req.url,'https://workclock.invalid');
      const id=validId(du.searchParams.get('id')); if(!id)return json(res,400,{error:'Employee id required.'});
      if(du.searchParams.get('hard')==='1'){
        // Delete for good only when the person has no work history; otherwise
        // they must be marked Terminated so payroll and records stay intact.
        const has=async t=>{try{return (await sql([`SELECT 1 AS x FROM ${t} WHERE employee_id=`,' LIMIT 1'],id)).length>0;}catch{return false;}};
        for(const t of ['shifts','supply_requests','uniform_requests','vacation_used','vacation_bank'])
          if(await has(t))return json(res,400,{error:'This employee has work history (shifts, requests or vacation), so they cannot be deleted. Mark them Terminated instead: they can no longer sign in and their records are kept.',code:'HAS_HISTORY'});
        const emp=(await sql`SELECT name FROM employees WHERE id=${id}`)[0];if(!emp)return json(res,404,{error:'Employee not found.'});
        for(const t of ['employee_sessions','employee_files','employee_records','project_employees','performance_inputs','pin_reset_requests','chat_messages','chat_threads']){try{await sql([`DELETE FROM ${t} WHERE employee_id=`,''],id);}catch{}}
        try{await sql`UPDATE vehicles SET employee_id=NULL WHERE employee_id=${id}`;}catch{}
        await sql`DELETE FROM employees WHERE id=${id}`;
        await audit('manager',manager.id,'employee_deleted',{employee_id:id,name:emp.name});
        return json(res,200,{ok:true,deleted:true});
      }
      const rows=await sql`UPDATE employees SET active=0,employment_status='terminated',updated_at=${nowIso()} WHERE id=${id} AND active=1 RETURNING id,name`;
      if(!rows.length)return json(res,404,{error:'Employee not found.'});
      await sql`DELETE FROM employee_sessions WHERE employee_id=${id}`;
      await audit('manager',manager.id,'employee_deactivated',{employee_id:id});
      return json(res,200,{ok:true});
    }
    return json(res,405,{error:'Method not allowed'});
  } catch(e){console.error(e);return json(res,500,{error:'Server error'});}
}
