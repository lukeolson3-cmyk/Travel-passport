/* Shared week calendar: a time grid with one column per trip day.
   Each plan item with s/e ("HH:MM", 24h) becomes a block. */
window.PCAL=(()=>{
const esc=PMAP.esc;
/* week at a glance: a time grid, one column per trip day; each plan is a block from s to e (24h "HH:MM") */
const WKD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const tod=iso(new Date());
const hm=s=>{const[h,m]=String(s).split(":").map(Number);return h*60+(m||0)};
const fmtH=h=>`${h%12||12} ${h<12?"AM":"PM"}`;
const html=t=>{
  const LT=PMAP.letters(t.plan);
  const days=[];for(let d=new Date(t.start+"T12:00:00");d<=new Date(t.end+"T12:00:00");d.setDate(d.getDate()+1))days.push(iso(d));
  const plan=(t.plan||[]).map((p,i)=>({...p,i,L:LT[i]})).filter(p=>p.s);
  // hours shown: 6 AM to 10 PM, stretched if anything falls outside
  let H0=6,H1=22;plan.forEach(p=>{H0=Math.min(H0,Math.floor(hm(p.s)/60));H1=Math.max(H1,Math.ceil(hm(p.e||p.s)/60))});
  const span=(H1-H0)*60,pos=m=>((m-H0*60)/span*100).toFixed(3)+"%";
  const hours=[];for(let h=H0;h<=H1;h++)hours.push(h);
  const now=new Date(),nowM=now.getHours()*60+now.getMinutes();
  const col=k=>{
    const items=plan.filter(p=>p.date===k).sort((a,b)=>hm(a.s)-hm(b.s));
    // side-by-side lanes when blocks overlap
    const lanes=[];items.forEach(p=>{const s=hm(p.s),e=Math.max(hm(p.e||p.s),s+30);p._s=s;p._e=e;let l=lanes.findIndex(x=>x<=s);if(l<0){l=lanes.length;lanes.push(0)}lanes[l]=e;p._l=l});
    const n=Math.max(1,lanes.length);
    return items.map(p=>{const short=p._e-p._s<60;
      return `<button type="button" class="blk${short?" short":""}" data-i="${p.i}" style="top:${pos(p._s)};height:calc(${pos(p._e)} - ${pos(p._s)});left:calc(${p._l/n*100}% + 3px);width:calc(${100/n}% - 6px)" aria-label="${esc(p.time||"")} ${esc(p.title)}">
        <span class="bt">${esc(p.time||"")}</span><b>${p.L?`<span class="wl">${p.L}</span>`:""}${esc(p.title)}</b></button>`}).join("")
      +(k===tod&&nowM>=H0*60&&nowM<=H1*60?`<i class="now" style="top:${pos(nowM)}"></i>`:"");
  };
  return `<div class="cal" style="--n:${days.length}">
    <p class="cal-hint">Swipe sideways to see every day →</p>
    <div class="cal-scroll"><div class="cal-grid">
      <div class="cal-head"><div></div>${days.map((k,i)=>{const d=new Date(k+"T12:00:00");const tag=k===tod?"Today":i===0?"Arrive":i===days.length-1?"Head home":"";
        return `<div class="ch${k===tod?" today":""}"><b>${WKD[d.getDay()]}</b> <span>${MON[d.getMonth()]} ${d.getDate()}</span>${tag?`<i>${tag}</i>`:""}</div>`}).join("")}</div>
      <div class="cal-body" style="--hours:${H1-H0}">
        <div class="axis">${hours.map(h=>`<span style="top:${pos(h*60)}">${(h-H0)%2===0?fmtH(h):""}</span>`).join("")}</div>
        ${days.map(k=>`<div class="cc${k===tod?" today":""}">${hours.map(h=>`<i class="hl" style="top:${pos(h*60)}"></i>`).join("")}${col(k)}</div>`).join("")}
      </div>
    </div></div>
    <p class="cal-detail" aria-live="polite">Tap a block for details.</p>
  </div>`;
};
const showDetail=(root,t,i)=>{const p=t.plan[i],el=root.querySelector(".cal-detail");if(!p||!el)return;
  root.querySelectorAll(".blk").forEach(b=>b.classList.toggle("sel",+b.dataset.i===i));
  el.innerHTML=`<b>${esc(p.day)} · ${esc(p.time||"")}</b> ${esc(p.title)}${p.note?`<br><span>${esc(p.note)}</span>`:""}${p.ll?` <button type="button" class="linkish" data-map="${i}">Show on map</button>`:""}`};


const wire=(root,t,onMap)=>root.addEventListener("click",e=>{
  const m=e.target.closest("[data-map]");if(m){onMap&&onMap(+m.dataset.map);return}
  const b=e.target.closest(".blk");if(b)showDetail(root,t,+b.dataset.i)});
const has=t=>(t.plan||[]).some(p=>p.s);
return {html,wire,has};
})();
