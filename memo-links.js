'use strict';
(()=>{
 const target=document.getElementById('fileNaming');if(!target)return;
 const home=document.body.dataset.view==='home',id=document.body.dataset.expected||new URLSearchParams(location.search).get('id');
 const entries=Object.entries(memoData).filter(([,m])=>m.activities.includes(id));
 if(!home&&!entries.length)return;
 const box=document.createElement('div');box.className='memo-activity-links';
 if(home){
  if(document.getElementById('homeTools'))return;
  const a=document.createElement('a');a.className='memo-launch';a.href='memo.html';a.textContent='Tous les mémos visuels';box.append(a);
 }else{
  for(const [key,m] of entries){const a=document.createElement('a');a.className='memo-launch';a.textContent='Mémo visuel : '+m.title;parcoursEleve.submissionLink(a,id,'memo.html?fiche='+encodeURIComponent(key));box.append(a);}
 }
 target.append(box);
})();
