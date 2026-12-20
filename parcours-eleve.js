'use strict';
const parcoursEleve=(()=>{
 const key=wordLocal.checkpointKey;
 const modes=['guided','practice','solo'];
 function read(){
  try{const item=JSON.parse(sessionStorage.getItem(key));
   return item&&typeof item.id==='string'&&modes.includes(item.mode)&&Number.isInteger(item.step)&&item.step>=0&&Number.isInteger(item.sub)&&item.sub>=0?item:wordLocal.checkpoint();
  }catch{return wordLocal.checkpoint();}
 }
 function checkpoint(id,max){
  if(new URLSearchParams(location.search).get('reprendre')!=='1')return null;
  const item=read();return item?.id===id&&item.step<max?item:null;
 }
 function save(id,mode,step,sub=0){
  try{sessionStorage.setItem(key,JSON.stringify({id,mode,step,sub}));}catch{}
  if(typeof autonomie!=='undefined')autonomie.save(id,mode,step,sub);
  else wordLocal.request('/api/progression/etape',{method:'POST',body:new URLSearchParams({activity:id,mode,step:String(step),sub:String(sub)})});
 }
 // The guide opens in a separate tab; pass only the activity and its local checkpoint.
 function submissionLink(a,id,guide='remettre.html'){
  const url=()=>{const params=new URLSearchParams();
   if(id){params.set('activite',id);const c=read();if(c?.id===id){params.set('mode',c.mode);params.set('etape',String(c.step));params.set('sousEtape',String(c.sub));}}
   return guide+(params.size?(guide.includes('?')?'&':'?')+params.toString():'');
  };
  // Build the stable target now; refresh the checkpoint at the actual click.
  a.href=id?guide+(guide.includes('?')?'&':'?')+'activite='+encodeURIComponent(id):guide;
  a.target='_blank';a.rel='noopener noreferrer';
  a.addEventListener('click',()=>{a.href=url();});
 }
 function home(modules,route){
  const start=document.getElementById('courseStart'),catalogue=document.getElementById('catalogueToggle');
  if(!start||!catalogue)return;
  const visit=read(),m=visit&&modules.find(x=>x.id===visit.id);
  if(m){
   const url=route(m);start.href=url+(url.includes('?')?'&':'?')+'reprendre=1';
   start.textContent='Reprendre';
   document.getElementById('courseResume').textContent=m.title;
  }
  function deepLink(){
   const id=location.hash.slice(1);
   if(['homeProgress','courseProgress'].includes(id)){const p=document.getElementById('homeProgress');if(p)p.open=true;}
   if(['homeTools','fileNaming'].includes(id)){const p=document.getElementById('homeTools');if(p)p.open=true;}
   if(['accueil','pages','dossiers','pro','catalog','catalogueToggle'].includes(id)){catalogue.open=true;document.getElementById(id)?.scrollIntoView();}
  }
  window.addEventListener('hashchange',deepLink);
  window.addEventListener('pageshow',()=>homeResume(start,modules,route));
  deepLink();
 }
 function homeResume(start,modules,route){
  const info=document.getElementById('courseResume'),visit=read(),m=visit&&modules.find(x=>x.id===visit.id);
  if(m){const url=route(m);start.href=url+(url.includes('?')?'&':'?')+'reprendre=1';start.textContent='Reprendre';info.textContent=m.title;}
 }
 function lessonPosition(id,duration){
  const pos=modules.findIndex(item=>item.id===id);
  const box=document.getElementById('lessonPosition');if(!box||pos<0)return;
  const m=modules[pos],total=modules.length,minutes=duration??m.time;
  box.replaceChildren();
  const lane=document.createElement('div');lane.className='lesson-meta';
  const label=document.createElement('strong');label.textContent='Activité '+(pos+1)+' sur '+total;
  const time=document.createElement('span');time.textContent=minutes+' min environ';
  lane.append(label,time);
  const progress=document.createElement('progress');progress.max=total;progress.value=pos+1;
  progress.setAttribute('aria-label','Position dans le parcours : activité '+(pos+1)+' sur '+total);
  const section=document.createElement('span');section.className='lesson-section';
  section.textContent=groups.find(g=>g[0]===m.group)?.[1]??'Atelier Word';
  if(m.badge==='Bilan')section.textContent+=' · Bilan';
  box.append(lane,progress,section);box.hidden=false;
 }
 function referenceDownload(parent,label,href){
  const a=document.createElement('a');a.className='file';a.href=href;a.download=typeof downloadFilename==='function'?downloadFilename(href):href;
  const icon=document.createElement('span');icon.className='file-icon';icon.textContent=href.endsWith('.docx')?'W':'↓';icon.setAttribute('aria-hidden','true');
  const txt=document.createElement('strong');txt.textContent=href.endsWith('.docx')?'Télécharger le fichier Word':label;
  a.append(icon,txt);parent.append(a);return a;
 }
 function resultVisibility(mode,done){
  const root=document.getElementById('resultat-attendu');if(!root)return;
  const visible=mode!=='solo'||done;
  root.hidden=!visible;
  if(!visible)root.open=false;
  document.querySelectorAll('.gestes-visibles').forEach(el=>el.hidden=!visible);
 }
 function compareAction(){const preview=document.getElementById('resultat-attendu');if(!preview)return;preview.hidden=false;preview.open=true;preview.querySelector('summary')?.focus();}
 function nextActivity(id){
  const index=modules.findIndex(item=>item.id===id);
  if(index<0)return null;
  const next=modules[index+1];
  return next
   ?{title:next.title,href:next.href||'activite.html?id='+encodeURIComponent(next.id)}
   :{title:null,href:'index.html#catalogueToggle'};
 }
 function finishControls(actions,id){
  const next=nextActivity(id);
  if(!next)return ()=>{};
  const compare=Array.from(actions.querySelectorAll?.('button')||[]).find(b=>b.textContent==='Comparer avec l’exemple');if(compare)compare.classList.add('verification-action');
  const confirm=document.createElement('button');
  confirm.className='solid completion-confirm';confirm.type='button';confirm.textContent='C’est bon';
  actions.append(confirm);
  if(typeof autonomie!=='undefined'&&document.getElementById('lessonAidPanel'))autonomie.finish(actions);
  let panel,link;
  function complete(preview=false,unlockedTest=null){
   if(panel){link.focus();return;}
   panel=document.createElement('div');panel.className='word-activity-finished';
   const note=document.createElement('p');
   const position=modules.findIndex(item=>item.id===id)+1;
   note.textContent=next.title?'Activité terminée ! ('+position+' sur '+modules.length+')':'Tu as terminé la dernière activité !';
   link=document.createElement('a');link.className='word-next-activity';link.href=next.href;
   const label=document.createElement('strong');
   label.textContent=next.title?'Passer à l’activité suivante':'Revenir à tous les ateliers Word';
   link.append(label);
   if(next.title){
    const name=document.createElement('span');name.textContent=next.title;link.append(name);
   }
   if(preview)note.textContent+=' · Aperçu enseignant (non enregistré).';
   panel.append(note,link);
   const handin=document.createElement('a');handin.className='word-finish-back submission-help-link';handin.textContent='Comment remettre mon travail ?';submissionLink(handin,id);panel.append(handin);
   if(unlockedTest){
    const revision=document.createElement('a');revision.className='memo-launch';revision.textContent='Réviser avec la fiche de synthèse';submissionLink(revision,id,'memo.html?fiche=bilan-'+encodeURIComponent(unlockedTest.id));panel.append(revision);
    const test=document.createElement('a');test.className='word-next-activity word-group-test';test.href='test.html?group='+encodeURIComponent(unlockedTest.id);
    const label=document.createElement('strong');label.textContent=unlockedTest.score===null?'Passer le test final du groupe':'Refaire le test du groupe';
    const name=document.createElement('span');name.textContent=unlockedTest.title;test.append(label,name);panel.append(test);
   }
   if(next.title){
    const back=document.createElement('a');back.className='word-finish-back';back.href='index.html#catalogueToggle';back.textContent='Revenir à toutes les activités';panel.append(back);
   }
   confirm.replaceWith(panel);
   link.focus();
  }
  confirm.addEventListener('click',()=>{
   // Server-backed completion. An unsuccessful save must not look successful.
   if(typeof wordLocal.request!=='function'){complete();return;}
   if(confirm.disabled)return;
   confirm.disabled=true;confirm.textContent='Enregistrement…';
   let info=actions.querySelector('.progress-save-status');
   if(!info){info=document.createElement('p');info.className='progress-save-status';info.setAttribute('role','status');actions.append(info);}
   info.textContent='';
   wordLocal.request('/api/progression/terminer',{method:'POST',body:new URLSearchParams({activity:id}),credentials:'same-origin'}).then(async response=>{
    const result=await response.json();if(!response.ok)throw Error(result.error||'Impossible d’enregistrer.');
    info.remove();const group=modules.find(m=>m.id===id)?.group;complete(result.preview,result.groups?.find(g=>g.id===group&&g.unlocked));
   }).catch(error=>{info.textContent='La progression n’a pas été enregistrée. '+(error.message||'Réessaie.');confirm.disabled=false;confirm.textContent='Réessayer';});
  });
  return complete;
 }
 let recording;
 function stop(){
  if(recording){const a=recording;recording=null;a.pause();}
 }
 function audioId(value){let n=2166136261;for(let i=0;i<value.length;i++)n=Math.imul(n^value.charCodeAt(i),16777619);return (n>>>0).toString(36);}
 function illustration(){
  return document.querySelector('.comprendre .word-visual')?.cloneNode(true);
 }
 function controls({actions,prompt,mode,hint}){
  stop();
  const lane=document.createElement('div');lane.className='word-action-lane';
  const tools=document.createElement('div');tools.className='word-step-tools';lane.append(tools);
  const status=document.createElement('p');status.className='word-step-status';status.setAttribute('role','status');
  function make(label,fn){const b=document.createElement('button');b.type='button';b.className='soft';b.textContent=label;b.onclick=fn;tools.append(b);return b;}
  let slow;
  const play=(rate=1)=>{
   if(recording){stop();listen.textContent='Écouter';if(slow)slow.textContent='Écouter lentement';status.textContent='';return;}
   const lines=prompt.querySelectorAll('.instruction, li');
   const spoken=lines.length?Array.from(lines,e=>e.textContent).join(' '):prompt.textContent;
   if(!spoken.trim())return;
   const hash=audioId(spoken);
   if(typeof consignesAudio!=='undefined'&&consignesAudio.has(hash)){
    const player=new Audio('audio-consigne-'+hash+'.ogg?v=fr-femme-5');
    recording=player;player.playbackRate=rate;listen.textContent='Arrêter l’écoute';status.textContent='';
    const finish=err=>{if(recording!==player)return;recording=null;listen.textContent='Écouter';if(slow)slow.textContent='Écouter lentement';status.textContent=err?'La lecture n’a pas démarré. La consigne reste disponible à l’écran.':'';};
    player.onended=()=>finish(false);player.onerror=()=>finish(true);
    player.play().catch(()=>finish(true));
    return;
   }
   status.textContent='Cette consigne est disponible à l’écran, mais pas encore en audio.';
  };
  const listen=make('Écouter',()=>play(1));
  slow=make('Écouter lentement',()=>play(.75));
  const side=typeof autonomie!=='undefined'&&document.getElementById('aidLanguage');
  if(!side)make('Traduire',()=>{
   const box=document.querySelector('details.comprendre');
   if(!box)return;
   box.open=true;
   box.querySelector('.traduction-bouton')?.focus();
  });
  const indice=mode!=='solo'&&hint?make('Un indice',hint):side?Array.from(actions.querySelectorAll('button')).find(b=>b.textContent==='Un indice')||null:null;
  const next=actions.querySelector('button.solid');
  if(next){if(/suivante/.test(next.textContent))next.setAttribute('aria-label','J’ai réussi, '+next.textContent.toLowerCase());next.classList.add(/Vérifier/.test(next.textContent)?'word-primary-check':'word-primary-nav');lane.append(next);}
  actions.prepend(lane);
  if(side){
   if(next&&/suivante/.test(next.textContent))next.textContent='J’ai réussi · Suite';
   autonomie.step({actions,prompt,mode,hint,listen,slow,status,indice});
   tools.remove();
  }else actions.append(status);
 }
 window.addEventListener('pagehide',stop);
 return {checkpoint,save,submissionLink,home,illustration,controls,finishControls,nextActivity,lessonPosition,referenceDownload,resultVisibility,compareAction,stop};
})();
