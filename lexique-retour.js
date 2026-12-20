'use strict';
(()=>{
 const button=document.getElementById('returnActivity');if(!button)return;
 const params=new URLSearchParams(location.search),id=params.get('activite');
 const modes=['guided','practice','solo'];
 function activityFor(id){return modules.find(m=>m.id===id);}
 function valid(c,m){return c&&c.id===m.id&&modes.includes(c.mode)&&Number.isInteger(c.step)&&c.step>=0&&c.step<(m.steps?.length||(m.id==='atelier'?3:6))&&Number.isInteger(c.sub)&&c.sub>=0&&c.sub<=50;}
 function configure(m,c,fromActivity){
  const route=m.href||'activite.html?id='+encodeURIComponent(m.id);
  const dest=valid(c,m)?route+(route.includes('?')?'&':'?')+'reprendre=1':route;
  button.href=dest;button.textContent='Revenir à l’activité en cours';
  button.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
   e.preventDefault();
   function reopen(){if(valid(c,m))parcoursEleve.save(c.id,c.mode,c.step,c.sub);location.assign(dest);}
   if(fromActivity){try{window.close();}catch{}setTimeout(reopen,150);}
   else reopen();
  });
 }
 const explicit=activityFor(id);
 if(explicit){
  const parse=k=>/^\d{1,3}$/.test(params.get(k)||'')?Number(params.get(k)):null;
  configure(explicit,{id,mode:params.get('mode'),step:parse('etape'),sub:parse('sousEtape')},true);return;
 }
 if(params.get('preparation')==='1')return;
 // When entered from the home page, return to the actual unfinished checkpoint
 // stored in the pupil's account. Without one, keep the normal home link.
 if(typeof wordLocal.request==='function')wordLocal.request('/api/progression',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null).then(state=>{
  if(!state||state.preview||!Array.isArray(state.completed))return;
  const c=state.checkpoint,m=activityFor(c?.id);
  if(m&&!state.completed.includes(m.id)&&valid(c,m))configure(m,c,false);
 }).catch(()=>{});
})();
