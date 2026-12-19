'use strict';
(()=>{
 const button=document.getElementById('returnActivity');
 if(!button)return;
 const params=new URLSearchParams(location.search),id=params.get('activite');
 document.querySelectorAll?.('[data-remise-memo]').forEach(a=>{
  const q=new URLSearchParams(params);q.set('fiche',a.dataset.remiseMemo);q.set('origine','remise');a.href='memo.html?'+q.toString();
 });
 const activity=id==='gras'?{id:'gras',href:'gras.html'}:modules.find(m=>m.id===id);
 if(!activity)return; // Direct access: the link leads to the catalogue.
 const route=activity.href||'activite.html?id='+encodeURIComponent(activity.id);
 const dest=route+(route.includes('?')?'&':'?')+'reprendre=1';
 button.href=dest;
 button.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return;
  event.preventDefault();
  // Usually the original tab remains at the exact step. Close this guide if allowed.
  try{window.close();}catch{}
  // If closing is blocked, restore the validated checkpoint and reopen the activity.
  setTimeout(()=>{
   const mode=params.get('mode'),step=params.get('etape'),sub=params.get('sousEtape');
   if(['guided','practice','solo'].includes(mode)&&/^\d{1,3}$/.test(step??'')&&/^\d{1,3}$/.test(sub??''))
    parcoursEleve.save(activity.id,mode,Number(step),Number(sub));
   location.assign(dest);
  },150);
 });
})();
