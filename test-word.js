'use strict';
(()=>{
 const group=new URLSearchParams(location.search).get('group'),host=document.getElementById('testPanel'),title=document.getElementById('testTitle'),intro=document.getElementById('testIntro');
 const add=(p,t,v='',c='')=>{const x=document.createElement(t);if(v)x.textContent=v;if(c)x.className=c;p.append(x);return x;};
 const button=(p,text,cls,fn)=>{const b=add(p,'button',text,cls);b.type='button';b.addEventListener('click',fn);return b;};
 const prep=group==='preparation-depart'||group==='preparation-final';
 if(group==='preparation-depart')for(const id of ['testKind','testEyebrow']){const node=document.getElementById(id);if(node)node.textContent='TEST DE DÉPART';}
 const back=p=>{const a=add(p,'a',prep?'Revenir à mes premiers pas':'Revenir à ma progression','soft');a.href=prep?'index.html#preparation':'index.html#homeProgress';return a;};
 let questions=[],answers=[],step=0,preview=false,sending=false;
 async function request(url,form){
  const r=await wordLocal.request(url,{credentials:'same-origin',cache:'no-store',...(form?{method:'POST',body:new URLSearchParams(form)}:{})});
  let data;try{data=await r.json();}catch{}
  if(!r.ok)throw Error(data?.error||'Une erreur est survenue. Réessaie.');
  return data;
 }
 async function start(review=false){
  host.replaceChildren();add(host,'p','Chargement du test…');
  try{
   const data=await request('/api/test?group='+encodeURIComponent(group||''));
   questions=data.questions;answers=Array(questions.length).fill(null);step=0;preview=data.preview;
   title.textContent=data.group.title;
   intro.textContent=preview?'Aperçu enseignant · Les résultats de ce test ne seront pas enregistrés.':prep?'5 questions, 5 points chacune. Réussite à 20/25. Ton meilleur score et tes dernières corrections restent dans ce navigateur, séparément du parcours Word.':'5 étapes, 5 points par étape. Ton meilleur score et les corrections de ton dernier essai sont conservés sur ce navigateur.';
   if(review===true&&data.lastResult){show(data.lastResult);return;}
   draw();
  }catch(e){host.replaceChildren();add(host,'h2','Test indisponible');add(host,'p',e.message);back(host);}
 }
 function draw(){
  host.replaceChildren();
  const top=add(host,'div','','test-step-count');add(top,'strong','Étape '+(step+1)+' sur '+questions.length);add(top,'span','5 points');
  const meter=add(host,'progress');meter.max=questions.length;meter.value=step+1;meter.setAttribute('aria-label','Étape '+(step+1)+' sur '+questions.length);
  const field=add(host,'fieldset','','test-field');const legend=add(field,'legend',questions[step].question);legend.setAttribute('tabindex','-1');
  const options=questions[step].options;
  const next=()=>{
   if(answers[step]===null)return;
   if(step<questions.length-1){step++;draw();}else submit();
  };
  const labels=[];
  for(const [i,value] of options.entries()){
   const label=add(field,'label','','test-option'+(answers[step]===i?' chosen':''));labels.push(label);
   const radio=add(label,'input');radio.type='radio';radio.name='answer';radio.value=String(i);radio.checked=answers[step]===i;
   add(label,'span',value);
   if(questions[step].visuals?.[i])visual(label,questions[step].visuals[i]);
   radio.addEventListener('change',()=>{answers[step]=i;labels.forEach((l,j)=>l.classList.toggle('chosen',j===i));forward.disabled=false;});
  }
  const bar=add(host,'div','','test-actions');
  if(step>0)button(bar,'Étape précédente','soft',()=>{step--;draw();});
  const forward=button(bar,step===questions.length-1?'Voir mon score':'Étape suivante','solid',next);forward.disabled=answers[step]===null;
  const status=add(host,'p','','test-status');status.id='testStatus';status.setAttribute('role','status');
  legend.focus();
 }
 async function submit(){
  if(sending)return;sending=true;
  const status=document.getElementById('testStatus');status.textContent='Calcul et enregistrement du résultat…';
  const controls=[...host.querySelectorAll('button,input')];controls.forEach(b=>b.disabled=true);
  try{
   const result=await request('/api/test',{group,answers:JSON.stringify(answers)});
   show(result);
  }catch(e){status.textContent=e.message;controls.forEach(b=>b.disabled=false);}
  finally{sending=false;}
 }
 function show(result){
  host.replaceChildren();
  const banner=add(host,'div','','test-result'+(result.mastered?' mastery':''));
  add(banner,'h2',result.score>=20?(prep?'Test réussi !':'Groupe maîtrisé !'):result.mastered?'Meilleur score conservé !':'Bravo pour ton travail !');
  add(banner,'strong',result.score+'/25','test-score');
  add(banner,'p',result.preview?'Résultat d’aperçu, non enregistré.':'Ton meilleur score : '+result.best+'/25.'+(result.mastered?' Tu as atteint le seuil de maîtrise.':(prep?' Pour réussir, vise au moins 20/25. Revois les modules puis réessaie.':' Pour maîtriser ce groupe, vise au moins 20/25.')));
  const solutions=add(host,'section','','test-solutions');add(solutions,'h2','Tes réponses et les corrections');
  for(const [i,d] of result.details.entries()){
   const item=add(solutions,'article','','test-correction');
   add(item,'h3',(i+1)+'. '+d.question);
   add(item,'p',(d.ok?'✓ Bonne réponse : ':'Ta réponse : ')+d.selected,d.ok?'score-mastered':'');
   if(!d.ok)add(item,'p','Réponse correcte : '+d.correct,'score-mastered');
   add(item,'p',d.explanation,'muted');
  }
  const practical={accueil:['Écris un titre, mets-le en gras, puis crée une liste de trois éléments.','Vérifie : un titre en gras et trois puces.'],pages:['Crée un document A4 en paysage et insère un tableau de trois colonnes et trois lignes.','Vérifie le tableau et la page dans l’aperçu.'],dossiers:['Crée deux pages, utilise deux titres avec le style Titre 1 et insère une table des matières.','Vérifie que les deux titres apparaissent dans le sommaire.'],pro:['Rédige une petite lettre avec le lieu, la date, un destinataire, un objet et une signature. Enregistre-la en Word puis en PDF.','Ouvre les deux fichiers et vérifie leur présentation.']};
  const task=practical[group];if(task){const box=add(host,'section','','auto-practice');add(box,'h2','À toi de faire dans Word');add(box,'p',task[0]);add(box,'p',task[1]);add(box,'p','Ce travail pratique ne change pas ton score. Compare ton document avec les critères ci-dessus. Si tu travailles avec un enseignant, montre-lui ton document.');const a=add(box,'a','Comment remettre mon fichier ?','soft');a.href='remettre.html';a.target='_blank';a.rel='noopener noreferrer';}
  const actions=add(host,'div','','test-actions');
  if(prep&&result.mastered){const proceed=add(actions,'a','Ouvrir le parcours Word','solid prep-continue');proceed.href='index.html#catalogueToggle';button(actions,'Refaire le test','soft',start);}else{button(actions,'Refaire le test','solid',start);}
  back(actions);
  banner.querySelector('h2').setAttribute('tabindex','-1');banner.querySelector('h2').focus();
 }
 function visual(label,key){
  const v=add(label,'span','','test-visual visual-'+key);v.setAttribute('aria-hidden','true');
  const values={italic:'Titre',bold:'Titre',underline:'Titre',recipe:'Recette\n• Ingrédients\n1. Préparation',paragraph:'Texte texte texte texte texte texte texte texte',colors:'Titre • texte • texte',portrait:'A4',landscape:'A4',small:'Aa',footnote:'────────\n¹ note',header:'Titre du dossier\n────────',columns:'│ │ │', 'date-bottom':'Texte\n\nDate','date-middle':'Texte\nDate\nTexte','date-top':'Date\n\nTexte'};v.textContent=values[key]||'';
 }
 start(new URLSearchParams(location.search).get('corrections')==='1');
})();
