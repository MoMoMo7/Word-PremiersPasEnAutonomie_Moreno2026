'use strict';
(()=>{
 const {el,btn,link,langUI,speak}=autonomie;
 const get=id=>document.getElementById(id),visual=get('envVisual'),questions=get('envQuestion'),status=get('envStatus'),actions=get('envActions'),menu=get('envMenu'),title=get('envTitle'),meta=get('envMeta'),text=get('envText'),official=get('envOfficial');
 const params=new URLSearchParams(location.search);
 let mi=Math.max(0,environnementModules.findIndex(m=>m.id===params.get('module'))),si=0,version='desktop',procedureIndex=0,nextButton=null,ready=false,spoken='';
 let prepState=null,saving=false,preview=false,interacted=false;
 const requested=Number(params.get('step'));
 if(params.has('step')&&Number.isInteger(requested)&&requested>=0&&requested<environnementModules[mi].steps.length)si=requested;
 const lessonState=()=>prepState?.modules.find(m=>m.id===environnementModules[mi].id);
 const prepRow=id=>prepState?.modules.find(m=>m.id===id);
 const explain=(msg,good=true)=>{status.textContent=msg;status.className='env-status '+(good?'env-good':'env-retry');};
 const unlock=msg=>{ready=true;if(nextButton&&!saving)nextButton.disabled=false;if(msg)explain(msg);};
 const choice=(p,label,fn,selected=false)=>{const b=btn(p,label,fn,'env-choice');b.setAttribute('aria-pressed',String(selected));return b;};
 const external=(p,label,url)=>{const a=link(p,label,url,'aid-link');a.target='_blank';a.rel='noopener noreferrer';return a;};
 const choices=(p,items,onClick,initial)=>{
  const row=el(p,'div','','env-choices');const buttons=items.map((item,i)=>choice(row,item,()=>{buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));onClick(i);},i===initial));return row;
 };
 function drawMenu(){
  menu.replaceChildren();
  environnementModules.forEach((m,i)=>{const row=prepRow(m.id),b=btn(menu,(envPreparationIds.includes(m.id)?(envPreparationIds.indexOf(m.id)+1)+'. ':'Complément : ')+m.title,()=>{if(saving)return;interacted=true;mi=i;si=row?.next??0;draw(true);get('envChoose').open=false;},'env-module');b.setAttribute('aria-current',i===mi?'step':'false');el(b,'small',m.desc);if(row&&!preview)el(b,'small',row.done===row.total?'✓ Terminé':row.done+'/'+row.total+' étapes','env-module-state');});
 }
 function versionSelect(parent,onChange){
  el(parent,'h3','J’utilise…','env-label');choices(parent,['Word installé sur l’ordinateur','Word en ligne (navigateur)'],i=>{version=i===0?'desktop':'web';onChange();},version==='desktop'?0:1);
 }
 function capture(parent,key){
  const [file,description,sourceKey]=envCaptures[key],source=envCaptureSources[sourceKey];
  const figure=el(parent,'figure','','env-capture'),frame=el(figure,'div','','env-capture-frame');
  const src='capture-word-'+file+'.png',img=el(frame,'img','','env-real-image');img.src=src;img.alt=description;img.loading='lazy';
  const caption=el(figure,'figcaption','','env-capture-caption');
  el(caption,'span',description);
  const links=el(caption,'div','','env-capture-links');external(links,'Agrandir la capture',src);
  if(source.url)external(links,source.label,source.url);else el(links,'span',source.label,'env-source');
  return frame;
 }
 function mark(frame,rect,marker){
  const [left,top,width,height]=rect;
  marker.setAttribute('style','left:'+left+'%;top:'+top+'%;width:'+width+'%;height:'+height+'%');
 }
 function annotated(parent,key,items){
  const frame=capture(parent,key),marker=el(frame,'div','','env-capture-highlight');marker.setAttribute('aria-hidden','true');
  const legend=el(parent,'div','','env-capture-legend'),description=el(parent,'p','','env-explain');
  description.setAttribute('role','status');
  function show(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));mark(frame,items[i][2],marker);description.textContent=items[i][0]+' : '+items[i][1];}
  const buttons=items.map(([name],i)=>choice(legend,(i+1)+'. '+name,()=>show(i),i===0));show(0);
 }
 function windowDiagram(){
  const scene=el(visual,'div','','env-window');
  el(scene,'p','Voici une vraie fenêtre de Word sur Windows. Clique sur un nom pour le repérer.','env-caption');
  annotated(scene,'fenetre',[
   ['Barre de titre','Le nom du document et parfois son état d’enregistrement.',[39.5,.4,20.5,4]],
   ['Onglets','Les mots qui organisent les outils : Accueil, Insertion…',[.4,5,55.8,3.9]],
   ['Ruban','La zone où les commandes sont regroupées.',[.3,9,99.3,12.1]],
   ['Groupe Police','Des outils de la même famille, ici les outils pour changer l’écriture.',[6.6,9,20.9,12.1]],
   ['Commande Gras','Un bouton qui réalise une action, ici écrire en gras.',[7.3,14.4,1.5,3]],
   ['Zone de rédaction','La page blanche où tu écris ton texte.',[22.2,26.7,55.8,69.6]],
   ['Barre d’état','Des informations, par exemple le nombre de pages.',[.3,96.8,99.2,2.7]],
   ['Zoom','Agrandit ou réduit l’affichage, sans changer la taille des lettres dans le document.',[86.1,96.8,12.8,2.7]]
  ]);
  el(scene,'p','Selon ta version de Word, les couleurs et certains boutons peuvent changer.','muted');
 }
 function hierarchy(){
  const scene=el(visual,'div','','env-window');
  annotated(scene,'accueil',[
   ['Onglet Accueil','Je choisis la famille des outils.',[11.4,2,9.4,20]],
   ['Groupe Police','Je repère le groupe pour modifier l’écriture.',[14.9,24,46.6,73]],
   ['Commande Gras','Je clique sur G pour mettre les lettres en gras.',[16.4,59,3.7,15]]
  ]);
  const chemin=el(scene,'div','','env-path-legend');
  for(const [key,label] of [['tab','Onglet : Accueil'],['group','Groupe : Police'],['command','Commande : Gras']])el(chemin,'span',label,'env-path-'+key);
 }
 function extraCapture(parent,label,key){
  const detail=el(parent,'details','','env-capture-detail');el(detail,'summary',label);capture(detail,key);
 }
 function ribbon(){
  const layout=el(visual,'div','','env-ribbon');el(layout,'p','Choisis un onglet pour voir sa vraie capture et les commandes utiles.','env-caption');
  const nav=el(layout,'div','','env-tab-list'),photo=el(layout,'div','','env-ribbon-photo'),body=el(layout,'div','','env-ribbon-groups'),extras=el(layout,'div','','env-capture-extras');
  function display(i){
   photo.replaceChildren();body.replaceChildren();extras.replaceChildren();buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   capture(photo,envRibbonCaptures[i]);
   if(i===0)el(photo,'p','Fichier ouvre un menu, et non un ruban de mise en forme.','env-caption');
   if(i===7)el(photo,'p','Exemple : cet onglet apparaît quand une image est sélectionnée.','env-caption');
   for(const [group,commands] of environnementOnglets[i][1]){const box=el(body,'section','','env-group');el(box,'h3',group);for(const command of commands.split(' · '))el(box,'span',command,'env-command');}
   if(i===1){extraCapture(extras,'Voir de près le groupe Police','police');extraCapture(extras,'Voir de près le groupe Paragraphe','paragraphe');}
   if(i===7)extraCapture(extras,'Voir les commandes d’un tableau','tableau');
  }
  const buttons=environnementOnglets.map(([name],i)=>choice(nav,name,()=>display(i),i===1));display(1);
  el(layout,'p','Les captures montrent plusieurs versions de Word. La position et le nom des commandes peuvent varier. Les onglets spéciaux apparaissent quand tu sélectionnes un objet, ou si une option est activée.','muted');
 }
 function field(p,label,value=''){
  const l=el(p,'label',label,'env-field');const input=el(l,'input');input.type='text';input.value=value;input.autocomplete='off';input.spellcheck=false;return input;
 }
 function gesture(s){
  const box=el(visual,'div','','env-try');
  if(s.kind==='cursor'){
   const input=field(box,'Exercice :','Je vais à l’école');btn(box,'Vérifier',()=>{if(input.value.trim()==='Je vais à l’école.')unlock('✓ Le point est bien à la fin.');else explain('Vérifie le texte : Je vais à l’école.',false);},'soft verification-action');
  }else if(s.kind==='select'){
   const input=field(box,'Sélectionne le mot :','Je vais à l’école.');input.readOnly=true;btn(box,'Vérifier',()=>{if(input.value.slice(input.selectionStart,input.selectionEnd)==='école')unlock('✓ Tu as sélectionné le mot école.');else explain('Sélectionne uniquement les cinq lettres du mot école.',false);});
  }else if(s.kind==='copy'){
   const src=field(box,'Texte à copier :','Mon premier document.');src.readOnly=true;const dst=field(box,'Colle ici :');btn(box,'Vérifier',()=>{if(dst.value===src.value)unlock('✓ Le texte est identique.');else explain('Le texte doit être exactement identique.',false);});
  }else if(s.kind==='undo'){
   const paper=el(box,'div','Mon premier documentz','env-demo-paper');btn(box,'Annuler la dernière lettre',()=>{paper.textContent='Mon premier document';unlock('✓ L’erreur a été annulée. Dans Word : Ctrl+Z.');});
  }else if(s.kind==='filename'){
   el(box,'p','Exemple : Activite_01_Lina_406004.docx','env-code');const input=field(box,'Essaie avec le prénom Lina et le n° 406004 :');btn(box,'Vérifier',()=>{if(/^Activite_01_Lina_406004(?:\.docx)?$/i.test(input.value.trim()))unlock('✓ Le nom est clair. Word peut ajouter .docx lui-même.');else explain('Vérifie les mots dans l’ordre et les deux traits bas après 01 et Lina.',false);});
  }
 }
 function downloadSample(parent){
  const box=el(parent,'div','','env-filelab');
  link(box,'Télécharger le fichier Word d’essai','Essai_gestion_fichiers.docx','solid').download='Essai_PRENOM_N°COURS.docx';
  el(box,'p','Remplace PRENOM et N°COURS par ton prénom et ton n° de cours dans le nom : Essai_PRENOM_N°COURS.docx.','env-caption');
  el(box,'p','Ouvre Téléchargements dans l’Explorateur. Ouvre le fichier, vérifie son nom, puis ferme-le.','env-caption');
 }
 function rightClick(){
  const box=el(visual,'div','','env-filelab');
  el(box,'p','Simulation : aucun fichier réel n’est modifié.','env-caption');
  const file=btn(box,'📄 Essai.docx',()=>explain('Fais un clic droit sur ce fichier ou utilise le bouton sous le fichier.',false),'env-choice env-lab-file');
  const controls=el(box,'div','','actions'),menu=el(box,'div','','env-lab-menu');
  function openMenu(){menu.replaceChildren();el(menu,'strong','Actions sur Essai.docx');el(menu,'p','Choisis Renommer.');choices(menu,['Ouvrir','Renommer','Supprimer'],i=>{if(i===1)unlock('✓ Le clic droit donne accès aux actions comme Renommer.');else explain('Choisis Renommer.',false);});}
  file.addEventListener('contextmenu',e=>{e.preventDefault();openMenu();});
  btn(controls,'Afficher le menu d’actions',openMenu,'soft');
 }
 function splitWindows(){
  const g=el(visual,'div','','env-split');
  for(const [head,body] of [['Consigne du site','Mets le titre en gras.'],['Mon document Word','Mon premier document']]){
   const pane=el(g,'section','','env-split-pane');el(pane,'strong',head);el(pane,'p',body);
  }
  el(visual,'p','Schéma : les deux fenêtres sont visibles en même temps.','env-caption');
 }
 function fileLab(s){
  const op=s.operation,box=el(visual,'div','','env-filelab');
  el(box,'p','Simulation : aucun fichier réel n’est modifié.','env-caption');
  let selected='',trashSelected=false,done=false,phase='initial',name='Essai.docx',destination='';
  const scene=el(box,'div','','env-lab-scene'),controls=el(box,'div','','env-lab-controls');
  function drawScene(){
   scene.replaceChildren();
   const zones=el(scene,'div','','env-lab-zones'),from=el(zones,'section','','env-lab-zone');
   el(from,'h3','📁 Dossier de départ');
   function item(parent,f,isTrash=false){
    const b=choice(parent,'📄 '+f,()=>{
     if(done)return;
     if(isTrash){trashSelected=true;}else{selected=f;trashSelected=false;}
     drawScene();
    },isTrash?trashSelected:selected===f);b.className+=' env-lab-file';return b;
   }
   if(op==='folder'){el(from,'p',done?'📁 Mes exercices':'Dossier vide');return;}
   if(phase!=='moved'&&phase!=='trash')item(from,name);
   item(from,'Cours.docx');
   if(op==='copy'||op==='move'){
    const dest=el(zones,'section','','env-lab-zone');el(dest,'h3','📁 Mes exercices');
    if(done)el(dest,'p','📄 '+name);else el(dest,'p','Dossier vide','muted');
   }
   if(op==='restore'){
    const bin=el(zones,'section','','env-lab-zone');el(bin,'h3','🗑 Corbeille');
    if(phase==='trash')item(bin,name,true);else el(bin,'p','Corbeille vide','muted');
   }
  }
  function checkFile(){if(selected!=='Essai.docx'){explain('Sélectionne uniquement Essai.docx, pas Cours.docx.',false);return false;}return true;}
  function finish(msg){done=true;drawScene();controls.replaceChildren();el(controls,'p','✓ '+msg,'env-lab-result');unlock(msg);}
  drawScene();
  if(op==='folder'){
   const input=field(controls,'Nom du nouveau dossier :');
   btn(controls,'Créer le dossier',()=>{if(input.value.trim().toLocaleLowerCase('fr')!=='mes exercices')return explain('Écris Mes exercices.',false);finish('Le dossier Mes exercices a été créé.');},'solid');
  }else if(op==='rename'){
   const input=field(controls,'Nouveau nom du fichier :');
   btn(controls,'Renommer',()=>{if(!checkFile())return;if(!/^Essai_Lina_406004(?:\.docx)?$/i.test(input.value.trim()))return explain('Écris Essai_Lina_406004.docx.',false);name='Essai_Lina_406004.docx';selected=name;finish('Même fichier, nouveau nom.');},'solid');
  }else if(op==='copy'||op==='move'){
   el(controls,'p','Choisis le dossier de destination.');choices(controls,['Mes exercices','Autre dossier'],i=>{destination=i===0?'Mes exercices':'Autre dossier';});
   btn(controls,op==='copy'?'Copier ici':'Déplacer ici',()=>{if(!checkFile())return;if(destination!=='Mes exercices')return explain('Choisis Mes exercices.',false);phase=op==='copy'?'copied':'moved';finish(op==='copy'?'Tu vois deux fichiers : l’original et la copie.':'Le fichier se trouve maintenant dans Mes exercices.');},'solid');
  }else if(op==='restore'){
   btn(controls,'Mettre à la corbeille',()=>{if(!checkFile())return;phase='trash';selected='';drawScene();controls.replaceChildren();el(controls,'p','Sélectionne Essai.docx dans la Corbeille.');btn(controls,'Restaurer',()=>{if(!trashSelected)return explain('Sélectionne le fichier dans la Corbeille.',false);phase='restored';selected='Essai.docx';finish('Le fichier est revenu dans son dossier de départ.');},'solid');explain('Le fichier est dans la Corbeille. Restaure-le.');},'solid');
  }
  const details=el(box,'details','','env-capture-detail');el(details,'summary','Essayer avec un vrai fichier (avec ton enseignant)');
  const instructions={
   folder:'Dans ton dossier d’entraînement, fais un clic droit dans un espace vide. Choisis Nouveau > Dossier et écris Mes exercices.',
   rename:'Ferme le fichier d’essai. Dans l’Explorateur ou OneDrive, sélectionne-le et choisis Renommer. Garde le format Word et ajoute ton prénom et ton n° de cours.',
   copy:'Sélectionne ton fichier d’essai dans l’Explorateur. Utilise Ctrl+C. Ouvre Mes exercices et utilise Ctrl+V. Vérifie les deux fichiers.',
   move:'Sélectionne ta copie d’essai. Utilise Ctrl+X. Ouvre le dossier de destination et utilise Ctrl+V. Vérifie le nouvel emplacement.',
   restore:'Dans un dossier local personnel non synchronisé, ferme ton fichier d’essai, vérifie son nom et sélectionne-le. Utilise Suppr (jamais Maj+Suppr). Si une suppression définitive est annoncée, annule. Ouvre la Corbeille Windows, sélectionne ton fichier d’essai et choisis Restaurer. Pour un fichier d’essai personnel dans OneDrive, utilise la corbeille du site OneDrive. Ne touche jamais aux fichiers partagés et ne vide pas la corbeille.'
  };
  el(details,'p',instructions[op]);
  if(op!=='folder')downloadSample(details);
 }
 function procedure(s){
  const box=el(visual,'div','','env-procedure');const area=el(box,'div','','env-procedure-step'),controls=el(box,'div','','actions');
  function drawAction(){const seq=s[version];area.replaceChildren();el(area,'p','Action '+(procedureIndex+1)+' sur '+seq.length,'env-caption');el(area,'strong',seq[procedureIndex]);spoken=s.text+' '+seq[procedureIndex];previous.disabled=procedureIndex===0;forward.textContent=procedureIndex===seq.length-1?'J’ai terminé ces actions':'Action suivante';showOfficial(s);}
  const previous=btn(controls,'Action précédente',()=>{if(procedureIndex>0){procedureIndex--;drawAction();}});
  const forward=btn(controls,'Action suivante',()=>{if(procedureIndex<s[version].length-1){procedureIndex++;drawAction();}else unlock('✓ Tu as terminé les actions.');},'solid');
  const versionBox=el(visual,'div','','env-version');visual.insertBefore(versionBox,box);
  versionSelect(versionBox,()=>{procedureIndex=0;ready=false;if(nextButton)nextButton.disabled=true;explain('');drawAction();});drawAction();
 }
 function comparison(s){
  const grid=el(visual,'div','','env-comparison');
  for(const [label,desc,example] of [s.a,s.b]){const card=el(grid,'section','','env-compare-card');el(card,'h3',label);el(card,'p',desc);el(card,'p',example,'env-code');}
  if(s.note)el(visual,'p',s.note,'env-note');
 }
 function simpleVisual(s){
  switch(s.kind){
   case 'shortcuts':{const g=el(visual,'div','','env-shortcuts');for(const [k,v] of [['Ctrl+C','Copier'],['Ctrl+V','Coller'],['Ctrl+X','Couper'],['Ctrl+Z','Annuler'],['Ctrl+S','Enregistrer'],['Ctrl+A','Tout sélectionner']]){const box=el(g,'div','','env-shortcut');el(box,'kbd',k);el(box,'span',v);}break;}
   case 'comparison3':{const g=el(visual,'div','','env-comparison');for(const [k,v] of [['Télécharger','Une copie sur ton ordinateur.'],['Enregistrer','Tes changements dans le fichier.'],['Partager','Un accès au fichier en ligne.']]){const c=el(g,'section','','env-compare-card');el(c,'h3',k);el(c,'p',v);}break;}
   case 'folders':{const g=el(visual,'div','','env-folders');el(g,'strong','📁 Éducation numérique');const sub=el(g,'div','','env-folder-level');el(sub,'strong','📁 Word');const l=el(sub,'div','','env-folder-level');el(l,'p','📁 Mes exercices');el(l,'p','📄 Activite_01_Lina_406004.docx');el(l,'p','📁 Mes évaluations');el(sub,'p','📁 Excel');el(sub,'p','📁 PowerPoint');break;}
   case 'formats':{const g=el(visual,'div','','env-comparison');for(const [k,v] of [['.docx','Document Word modifiable'],['.pdf','Présentation à vérifier et à envoyer'],['.jpg / .png','Photo ou image']]){const c=el(g,'div','','env-compare-card');el(c,'h3',k);el(c,'p',v);}break;}
   case 'sync':{const g=el(visual,'div','','env-comparison');for(const [k,v] of [['☁ En ligne','Internet peut être nécessaire pour ouvrir le fichier.'],['↻ Synchronisation','Le transfert est en cours.'],['✕ Erreur','Vérifie la connexion ou demande de l’aide.']]){const c=el(g,'div','','env-compare-card');el(c,'h3',k);el(c,'p',v);}break;}
  }
 }
 function showOfficial(s){
  official.replaceChildren();const href=version==='web'&&s.webOfficial?s.webOfficial:s.official;
  if(href)external(official,'Voir les images et l’aide officielle Microsoft',href);
 }
 function drawQuiz(s){
  el(questions,'h3',s.question);spoken+=' '+s.question;
  choices(questions,s.options,i=>{if(i===s.answer)unlock('✓ '+s.feedback);else {ready=false;if(nextButton)nextButton.disabled=true;explain('Pas encore. Relis le repère et essaie une autre réponse.',false);}});
 }
 function move(){
  if(si<environnementModules[mi].steps.length-1){si++;draw(true);}
  else if(environnementModules[mi].id===envPreparationIds.at(-1)&&params.get('preparation')==='1'&&typeof location.assign==='function'){location.assign('index.html#preparation');}
  else if(mi<environnementModules.length-1){mi++;si=0;draw(true);}
  else get('returnActivity').click();
 }
 async function advance(){
  if(saving||!ready)return;
  interacted=true;
  if(!envPreparationIds.includes(environnementModules[mi].id)||typeof wordLocal.request!=='function'){move();return;}
  const id=environnementModules[mi].id,step=si;
  saving=true;nextButton.disabled=true;explain('Enregistrement de cette étape…');
  try{
   const r=await wordLocal.request('/api/preparation/terminer',{method:'POST',credentials:'same-origin',body:new URLSearchParams({module:id,step:String(step)})});
   const data=await r.json();if(!r.ok)throw Error(data.error||'Impossible d’enregistrer.');
   prepState=data.preparation;preview=data.preview;
   saving=false;move();
  }catch(e){
   saving=false;nextButton.disabled=false;explain('Impossible d’enregistrer cette étape. Vérifie que le navigateur autorise le stockage local, puis réessaie.',false);
  }
 }
 function skip(){if(saving)return;interacted=true;move();}
 async function loadPreparation(){
  if(typeof wordLocal.request!=='function')return;
  try{
   const r=await wordLocal.request('/api/progression',{credentials:'same-origin',cache:'no-store'});if(!r.ok)return;
   const d=await r.json();if(!d.preparation||saving)return;
   prepState=d.preparation;preview=d.preview;
   // Avoid interrupting a learner who started interacting during the request.
   if(!interacted&&!params.has('module')&&!params.has('step')&&params.get('preparation')==='1'){
    const next=prepState.modules.find(m=>m.done<m.total);
    if(next){mi=environnementModules.findIndex(m=>m.id===next.id);si=next.next;draw();return;}
   }
   drawMenu();drawMeta();
  }catch{}
 }
 function drawMeta(){
  const m=environnementModules[mi],row=lessonState();meta.replaceChildren();
  el(meta,'strong',m.title);el(meta,'span',(envPreparationIds.includes(m.id)?'Module '+(envPreparationIds.indexOf(m.id)+1)+' sur '+envPreparationIds.length:'Complément')+' · Étape '+(si+1)+' sur '+m.steps.length);
  const meter=el(meta,'progress');meter.max=m.steps.length;meter.value=row&&!preview?row.done:0;
  meter.setAttribute('aria-label',m.title+' : '+meter.value+' étapes terminées sur '+meter.max);
  if(row&&!preview)el(meta,'span',row.done+'/'+row.total+' étapes enregistrées'+(row.doneSteps.includes(si)?' · ✓ cette étape est déjà terminée':''));
  else el(meta,'span',preview?'Aperçu enseignant · aucun résultat enregistré':!envPreparationIds.includes(environnementModules[mi].id)?'Entraînement libre, sans score.':'Ta progression est enregistrée quand tu valides une étape.','muted');
 }
 function draw(focus=false){
  // Refreshing a preparation step should resume that step, but contextual
  // help URLs keep their original activity-return parameters.
  if(params.get('preparation')==='1'&&typeof history!=='undefined'&&typeof history.replaceState==='function'){
   const u=new URLSearchParams(params);u.set('module',environnementModules[mi].id);u.set('step',String(si));history.replaceState(null,'','?'+u.toString());
  }
  const m=environnementModules[mi],s=m.steps[si];visual.replaceChildren();questions.replaceChildren();actions.replaceChildren();meta.replaceChildren();status.textContent='';status.className='env-status';nextButton=null;procedureIndex=0;
  if('speechSynthesis'in window)window.speechSynthesis.cancel();title.textContent=s.title;text.textContent=s.text;spoken=s.text;
  drawMeta();
  ready=!(s.question||['cursor','select','copy','undo','filename','procedure','mission','filelab','rightclick'].includes(s.kind));
  if(s.kind==='window')windowDiagram();
  else if(s.kind==='hierarchy')hierarchy();
  else if(s.kind==='ribbon')ribbon();
  else if(s.kind==='versions')versionSelect(visual,()=>{explain(version==='desktop'?'Word installé : tu travailles dans une application.':'Word en ligne : tu travailles dans ton navigateur.');});
  else if(['cursor','select','copy','undo','filename'].includes(s.kind))gesture(s);
  else if(s.kind==='procedure')procedure(s);
  else if(s.kind==='comparison')comparison(s);
  else if(s.kind==='filelab')fileLab(s);
  else if(s.kind==='rightclick')rightClick();
  else if(s.kind==='downloadtest')downloadSample(visual);
  else if(s.kind==='splitwindows')splitWindows();
  else if(s.kind==='mission'){const l=el(visual,'label','','env-mission');const c=el(l,'input');c.type='checkbox';el(l,'span',s.check);c.addEventListener('change',()=>{ready=c.checked;if(nextButton)nextButton.disabled=!ready;});}
  else if(s.kind==='complete')el(visual,'p','✓ Tu peux revenir aux modules quand tu en as besoin. Aucun score n’est enregistré.','env-note');
  else simpleVisual(s);
  if(s.capture)extraCapture(visual,'Voir une vraie capture de Word',s.capture);
  if(envQuizCaptures[s.title])extraCapture(visual,'J’ai besoin d’un repère visuel',envQuizCaptures[s.title]);
  if(s.question)drawQuiz(s);
  if(mi>0||si>0)btn(actions,'Précédent',()=>{if(saving)return;interacted=true;if(si>0)si--;else{mi--;si=environnementModules[mi].steps.length-1;}draw(true);});
  nextButton=btn(actions,s.kind==='complete'?'Revenir à mon travail':si===m.steps.length-1?(environnementModules[mi].id===envPreparationIds.at(-1)&&params.get('preparation')==='1'?'Terminer et voir le test final':'Module suivant'):'J’ai compris · Suite',advance,'solid env-next');nextButton.disabled=!ready;
  if(!ready)btn(actions,'Passer cette étape',skip,'env-skip');
  const help=btn(actions,'J’ai besoin d’aide',()=>{get('envAid').open=true;get('envAid').scrollIntoView({block:'start'});},'soft env-mobile-aid');
  get('envTranslate').replaceChildren();langUI(get('envTranslate'),()=>spoken);showOfficial(s);drawMenu();if(focus)title.focus();
 }
 get('envListen').addEventListener('click',()=>{if(!speak(spoken))explain('Lecture audio non disponible ici.',false);});
 get('envSlow').addEventListener('click',()=>{if(!speak(spoken,true))explain('Lecture audio non disponible ici.',false);});
 get('envBackToStep')?.addEventListener('click',()=>{title.scrollIntoView({block:'center'});title.focus();});
 get('envAid').open=window.matchMedia('(min-width: 1100px)').matches;
 draw();loadPreparation();
})();
