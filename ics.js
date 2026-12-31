/* Local ICS import. No network requests. */
(function(){
'use strict';
const unescapeText=s=>s.replace(/\\[nN]/g,'\n').replace(/\\([,;\\])/g,'$1');
const norm=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
function stamp(p){
 if(!p)return null;
 const m=/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(p.value);
 if(!m)return null;
 const [_,y,mo,d,h,mi,se,z]=m;
 const date=y+'-'+mo+'-'+d;
 const t=new Date(date+'T00:00:00Z');
 if(!Number.isFinite(+t)||t.toISOString().slice(0,10)!==date)return null;
 if(!h)return {date,time:'',allDay:true};
 if(+h>23||+mi>59||+(se||0)>59)return null;
 const time=h+':'+mi;
 const tz=p.params.TZID;
 if(z||tz==='UTC'||tz==='Etc/UTC'){
  const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(date+'T'+time+':'+(se||'00')+'Z'));
  const a=Object.fromEntries(f.map(x=>[x.type,x.value]));return {date:a.year+'-'+a.month+'-'+a.day,time:a.hour+':'+a.minute};
 }
 if(tz&&tz!=='Europe/Madrid'&&tz!=='Europe/Paris'&&tz!=='Europe/Andorra'&&tz!=='Europe/Barcelona')return null;
 return {date,time};
}
function parse(text){
 const lines=text.replace(/^\uFEFF/,'').replace(/\r\n|\r/g,'\n').replace(/\n[ \t]/g,'').split('\n');
 if(!lines.some(x=>x.trim().toUpperCase()==='BEGIN:VCALENDAR'))throw Error('format');
 let cur=null,depth=0,rows=[],skipped=0;
 for(const line of lines){
  if(/^BEGIN:VEVENT$/i.test(line)){cur={};depth=0;continue}
  if(/^END:VEVENT$/i.test(line)){
   if(!cur)continue;
   const start=stamp(cur.DTSTART),title=unescapeText(cur.SUMMARY?.value||'').trim();
   if(!start||start.allDay||!title||cur.RRULE||cur.RECURRENCEID||cur['RECURRENCE-ID']){skipped++;cur=null;continue}
   rows.push({date:start.date,time:start.time,title:title.slice(0,500),location:unescapeText(cur.LOCATION?.value||'').slice(0,500),uid:(cur.UID?.value||'').slice(0,1000),cancelled:cur.STATUS?.value.toUpperCase()==='CANCELLED'});cur=null;continue
  }
  if(!cur)continue;
  if(/^BEGIN:/i.test(line)){depth++;continue}
  if(/^END:/i.test(line)){depth=Math.max(0,depth-1);continue}
  if(depth)continue;
  const i=line.indexOf(':');if(i<1)continue;
  const [name,...ps]=line.slice(0,i).split(';');
  const params={};for(const p of ps){const j=p.indexOf('=');if(j>0)params[p.slice(0,j).toUpperCase()]=p.slice(j+1).replace(/^"|"$/g,'')}
  cur[name.toUpperCase()]={value:line.slice(i+1),params};
 }
 return {rows,skipped};
}
function plan(rows,events,start,end){
 const items=[],seen=new Set();let outside=0,duplicate=0;const keyOf=row=>row.uid?'uid:'+row.uid:'title:'+norm(row.title);const counts=new Map();for(const row of rows){const key=keyOf(row);counts.set(key,(counts.get(key)||0)+1)}
 for(const row of rows){
  if(row.date<start||row.date>end){outside++;continue}
  const key=keyOf(row);if(counts.get(key)>1){duplicate++;continue}
  if(seen.has(key)){duplicate++;continue}seen.add(key);
  const hits=events.filter(e=>e.type!=='training'&&e.ics&&(row.uid&&e.ics.uid===row.uid||(!row.uid||!e.ics.uid)&&norm(e.ics.title)===norm(row.title)));
  const manual=events.filter(e=>e.type!=='training'&&!e.ics&&e.date===row.date&&e.time===row.time);
  if(hits.length>1){items.push({row,kind:'conflict'});continue}
  if(hits.length===1){const e=hits[0], prior=e.ics;const changed=prior.date!==row.date||prior.time!==row.time||prior.title!==row.title||prior.location!==row.location||prior.cancelled!==row.cancelled;
   items.push({row,e,kind:changed?'update':'same'});continue}
  items.push({row,kind:manual.length?'manual':'new'});
 }
 return {items,outside,duplicate};
}
window.FutbolICS={parse,plan};
})();
