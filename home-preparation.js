'use strict';
const homePreparation=(()=>{
 const host=document.getElementById('preparationProgress');
 const add=(p,t,v='',cls='')=>{const e=document.createElement(t);if(v)e.textContent=v;if(cls)e.className=cls;p.append(e);return e;};
 const link=(p,text,href,cls='')=>{const a=add(p,'a',text,cls);a.href=href;return a;};
 const route=(m,step=m.next)=>'environnement.html?module='+encodeURIComponent(m.id)+'&step='+step+'&preparation=1';
 function render(state){
  if(!host||!state.preparation)return;
  const p=state.preparation,first=p.modules.find(m=>m.done<m.total);
  host.replaceChildren();
  const status=add(host,'div','','prep-home-status');
  add(status,'strong',state.preview?'Aperçu enseignant':p.modulesDone+' sur '+p.modules.length+' modules terminés');
  if(!state.preview)add(status,'span',Math.round(p.done/p.total*100)+' % des étapes');
  const meter=add(host,'progress','','prep-home-meter');meter.max=p.total;meter.value=p.done;meter.setAttribute('aria-label','Préparation : '+p.done+' sur '+p.total+' étapes terminées');
  if(!state.preview&&p.ready)add(host,'p',p.final.passed?'✓ Préparation validée. Tu peux commencer le parcours Word.':'✓ Test de départ réussi. Tu peux passer au parcours Word ou t’entraîner encore.','prep-qualified');
  if(state.preview)add(host,'p','Les modules et les tests sont accessibles en aperçu, sans enregistrer les résultats.','muted');
  const list=add(host,'div','','prep-home-list');
  for(const [i,m] of p.modules.entries()){
   const a=link(list,'',route(m),'prep-module-row');const complete=m.done===m.total;
   add(a,'span',complete?'✓':String(i+1),'prep-module-number'+(complete?' done':''));
   const copy=add(a,'span','','prep-module-copy');add(copy,'strong',m.title);add(copy,'small',m.desc);
   add(a,'span',state.preview?'Ouvrir':complete?'Terminé · Revoir':m.done?m.done+'/'+m.total+' étapes':'À découvrir','prep-module-status'+(complete?' done':''));
   a.setAttribute('aria-label',m.title+', '+m.done+' étapes terminées sur '+m.total+(complete?', revoir':', ouvrir'));
  }
  const actions=add(host,'div','','prep-actions');
  if(!p.ready&&first)link(actions,p.done?'Continuer mes premiers pas':'Commencer mes premiers pas',route(first),'solid prep-main-action');
  else if(p.ready)link(actions,'Ouvrir le parcours Word','#catalogueToggle','solid prep-main-action prep-continue');
  if(p.finalUnlocked)link(actions,p.final.score===null?'Passer le test final':'Refaire le test final · '+p.final.score+'/25','test.html?group=preparation-final','solid prep-test');
  else add(actions,'span','Test final disponible après les '+p.modules.length+' modules','prep-final-locked');
  if(p.final.score!==null)link(actions,'Voir mes corrections du test final','test.html?group=preparation-final&corrections=1','soft libre-corrections');
  const diagnostic=add(host,'div','','prep-diagnostic');
  const info=add(diagnostic,'div');add(info,'strong','Je connais déjà Word');add(info,'p',p.diagnostic.score===null?'Passe le test de départ (5 questions).':'Meilleur résultat au test de départ : '+p.diagnostic.score+'/25.');
  link(diagnostic,p.diagnostic.score===null?'Passer le test de départ':'Refaire le test de départ','test.html?group=preparation-depart','soft');
  if(p.diagnostic.score!==null)link(diagnostic,'Voir mes corrections','test.html?group=preparation-depart&corrections=1','soft libre-corrections');
  if(!state.preview&&(p.diagnostic.previousScore!=null||p.final.previousScore!=null)){
   add(host,'p','Anciens résultats conservés : '+(p.diagnostic.previousScore!=null?'départ '+p.diagnostic.previousScore+'/25. ':'')+(p.final.previousScore!=null?'final '+p.final.previousScore+'/25. ':'')+'De nouveaux gestes t’attendent dans les modules.','muted');
  }
  const start=document.getElementById('courseStart'),resume=document.getElementById('courseResume');
  const mainStarted=state.completed.length>0||!!state.checkpoint||state.groups.some(g=>g.score!==null);
  // Preserve a returning student's existing main-course checkpoint. For a new
  // student, point the hero at preparedness, not an unexplained first activity.
  if(start&&resume&&!mainStarted&&!p.ready&&!state.preview){
   start.href=first?route(first):'test.html?group=preparation-final';
   start.textContent=first?(p.done?'Continuer mes premiers pas':'Commencer mes premiers pas'):'Passer le test final';
   resume.textContent=first?first.title:'Tous tes modules sont terminés.';
  }
 }
 function error(retry){
  if(!host)return;host.replaceChildren();add(host,'p','Impossible de charger la progression. Tu peux encore consulter les modules.','muted');link(host,'Ouvrir les premiers pas','environnement.html','solid');
  const b=add(host,'button','Réessayer','soft');b.type='button';b.addEventListener('click',retry);
 }
 return {render,error};
})();
