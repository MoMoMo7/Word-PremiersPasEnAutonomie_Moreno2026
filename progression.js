'use strict';
(()=>{
 const host=document.getElementById('courseProgress');if(!host)return;
 const add=(p,t,v='',c='')=>{const el=document.createElement(t);if(v)el.textContent=v;if(c)el.className=c;p.append(el);return el;};
 let loading=false;
 async function load(){
  if(loading)return;loading=true;
  try{
   const response=await wordLocal.request('/api/progression',{credentials:'same-origin',cache:'no-store'});
   if(!response.ok)throw Error('progress unavailable');
   const state=await response.json();
   if(typeof autonomie!=='undefined')autonomie.restore(state);
   if(typeof homePreparation!=='undefined')homePreparation.render(state);
   host.replaceChildren();
   const top=add(host,'div','','progress-overview');
   const title=add(top,'div');if(!document.getElementById('homeProgress'))add(title,'h2','Ma progression');
   const total=state.groups.reduce((n,g)=>n+g.done,0),all=state.groups.reduce((n,g)=>n+g.total,0);
   const compact=document.querySelector('#homeProgress > summary');if(compact&&!state.preview){const name=compact.querySelector('span:last-child');if(name)name.textContent='Ma progression · '+total+' / '+all;}
   add(title,'p',state.preview?'Aperçu enseignant : les tests sont accessibles sans enregistrer de score.':total+' activités terminées sur '+all+'.','muted');
   const score=add(top,'div','','progress-total');
   add(score,'span','Score général');
   add(score,'strong',state.groups.some(g=>g.score!==null)?state.totalScore+'/100':'À débloquer');
   add(score,'small',state.groups.filter(g=>g.mastered).length+' groupe(s) maîtrisé(s) sur 4');
   const grid=add(host,'div','','progress-groups');
   for(const [i,g] of state.groups.entries()){
    const box=add(grid,'section','','progress-group');
    const heading=add(box,'div','','progress-heading');
    const n=add(heading,'span',String(i+1),'progress-group-number');n.setAttribute('aria-hidden','true');
    const h=add(heading,'h3',g.title);
    const line=add(box,'div','','progress-count');
    add(line,'span',g.done+' sur '+g.total+' activités terminées');
    add(line,'strong',Math.round(g.done/g.total*100)+' %');
    const meter=add(box,'progress');meter.max=g.total;meter.value=g.done;meter.setAttribute('aria-label',g.title+' : '+g.done+' activités terminées sur '+g.total);
    const result=add(box,'p',g.score!==null?((g.unlocked?'Meilleur score : ':'Score précédent : ')+g.score+'/25'+(g.mastered?' · Maîtrisé':'')):g.unlocked?'Test final disponible':'Test final à débloquer','group-result'+(g.mastered?' mastered':''));
    if(state.verified?.includes(g.id))add(box,'p','✓ Document vérifié par mon enseignant','score-mastered');
    const actions=add(box,'div','','progress-actions');
    const a=add(actions,'a','Voir les activités','soft');a.href='#'+g.id;
    const memo=add(actions,'a','Fiche de synthèse','memo-launch');memo.href='memo.html?fiche=bilan-'+encodeURIComponent(g.id);
    if(g.unlocked){
     const test=add(actions,'a',g.score===null?'Passer le test final':'Refaire le test','solid');test.href='test.html?group='+encodeURIComponent(g.id);
     if(g.score!==null){const corrections=add(actions,'a','Voir mes dernières corrections','soft libre-corrections');corrections.href='test.html?group='+encodeURIComponent(g.id)+'&corrections=1';}
    }else{
     const locked=add(actions,'span','Test verrouillé','progress-locked');locked.setAttribute('aria-disabled','true');
    }
   }
   const reset=add(host,'div','','libre-reset');
   add(reset,'p','Les résultats sont gardés seulement sur cet appareil. Sur un ordinateur partagé, efface-les quand tu as terminé.');
   const clear=add(reset,'button','Effacer ma progression');clear.type='button';
   clear.addEventListener('click',()=>{if(!window.confirm('Effacer définitivement toutes les étapes, activités et notes de ce parcours libre sur ce navigateur ?'))return;try{wordLocal.reset();location.hash='homeProgress';location.reload();}catch{add(reset,'p','Impossible d’effacer les données locales.');}});
   const done=new Set(state.completed);
   for(const a of document.querySelectorAll('.lesson-link[data-activity]')){
    if(done.has(a.dataset.activity)&&!a.querySelector('.lesson-done'))add(a,'span','✓ Terminée','lesson-done');
   }
  }catch{
   if(typeof homePreparation!=='undefined')homePreparation.error(load);
   host.replaceChildren();
   add(host,'h2','Ma progression');
   add(host,'p','Impossible de récupérer ta progression. Vérifie que le stockage local est autorisé dans ton navigateur.','muted');
   const retry=add(host,'button','Réessayer','soft');retry.type='button';retry.addEventListener('click',load);
  }finally{loading=false;}
 }
 load();window.addEventListener('pageshow',()=>load());
})();
