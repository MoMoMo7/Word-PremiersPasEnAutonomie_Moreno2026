'use strict';
(()=>{
 const host=document.getElementById('firstSteps'),{el,btn,link,langUI,speak}=autonomie;
 const tasks=[
 ['Cliquer','Clique sur la case bleue.','click'],
 ['Sélectionner','Sélectionne le mot Bonjour avec la souris : clique au début, garde le bouton appuyé, glisse vers la fin, puis relâche.','select'],
 ['Écrire au clavier','Écris exactement : Bonjour, j’ai 17 ans. Merci ! Tu peux utiliser les touches du clavier suisse romand.','type'],
 ['Copier et coller','Sélectionne le texte de la première case. Fais Ctrl + C. Clique dans la deuxième case et fais Ctrl + V.','copy'],
 ['Annuler une erreur','Écris le mot école. Écris ensuite un caractère par erreur. Utilise Ctrl + Z (ou le bouton Annuler dans Word).','undo'],
 ['Nommer ton fichier','Écris un nom de fichier avec un prénom et un numéro de cours. Essaie avec cet exemple : Fiche_Lina_406004.docx.','name'],
 ['Retrouver et ouvrir ton fichier','Dans ce petit exemple, ouvre le dossier Téléchargements, puis ouvre le fichier Word.','folder'],
 ['Mes premiers mots dans Word','Observe ces trois zones : Accueil pour mettre en forme, Insertion pour ajouter, Fichier pour ouvrir et enregistrer. Pour ajouter une photo, où cliques-tu ?','ribbon']
 ];
 let i=0,ok=false;
 function draw(){
  host.replaceChildren();ok=false;
  const [title,desc,type]=tasks[i];el(host,'p','Étape '+(i+1)+' sur '+tasks.length,'eyebrow');const meter=el(host,'progress');meter.max=tasks.length;meter.value=i+1;meter.setAttribute('aria-label','Étape '+(i+1)+' sur '+tasks.length);el(host,'h2',title);el(host,'p',desc);
  const controls=el(host,'div','','actions');btn(controls,'Écouter lentement',()=>{if(!speak(desc,true))status.textContent='Lecture audio non disponible ici.';});
  const trans=el(host,'details','','auto-prep');el(trans,'summary','Traduire la consigne dans ta langue');langUI(trans,()=>desc);
  const stage=el(host,'div','','auto-task-stage');const status=el(host,'p','','test-status');status.setAttribute('role','status');
  function success(){ok=true;status.textContent='✓ Bravo ! Tu peux passer à la suite.';forward.disabled=false;}
  function input(label,value=''){const l=el(stage,'label',label);const x=el(l,'input');x.type='text';x.value=value;x.autocomplete='off';return x;}
  if(type==='click')btn(stage,'Clique ici',success,'solid');
  if(type==='select'){const p=el(stage,'p','Bonjour','auto-selection-text');p.setAttribute('tabindex','0');btn(stage,'Vérifier la sélection',()=>{if(window.getSelection()?.toString().trim()==='Bonjour')success();else status.textContent='Sélectionne le mot avec ta souris, puis essaie encore.';});p.addEventListener('mouseup',()=>{if(window.getSelection()?.toString().trim()==='Bonjour')success();});}
  if(type==='type'){const a=input('Écris ici : ');btn(stage,'Vérifier',()=>{if(a.value.trim().replace(/[’‘]/g,"'")==="Bonjour, j'ai 17 ans. Merci !")success();else status.textContent='Compare avec le modèle, y compris les accents et la ponctuation.';});}
  if(type==='copy'){const a=input('Texte à copier : ','Voici mon document.');a.readOnly=true;const b=input('Colle ici : ');btn(stage,'Vérifier',()=>{if(b.value==='Voici mon document.')success();else status.textContent='Sélectionne, copie puis colle le texte dans la deuxième case.';});}
  if(type==='undo'){const a=input('Écris ici : ');btn(stage,'Annuler le dernier caractère (exercice)',()=>{a.value=a.value.slice(0,-1);a.focus();});btn(stage,'Vérifier',()=>{if(a.value.trim()==='école')success();else status.textContent='Le texte final doit être : école.';});}
  if(type==='name'){const a=input('Nom du fichier (exemple fictif) : ');btn(stage,'Vérifier',()=>{if(/^Fiche_Lina_406004(?:\.docx)?$/i.test(a.value.trim()))success();else status.textContent='Vérifie le prénom, le numéro et les deux traits bas. Le nom peut se terminer par .docx.';});}
  if(type==='folder'){btn(stage,'📁 Téléchargements',()=>{stage.replaceChildren();btn(stage,'📄 Fiche_Lina_406004.docx',()=>{el(stage,'p','Document ouvert (simulation).');success();});});btn(stage,'📁 Images',()=>{status.textContent='La fiche a été téléchargée. Cherche dans Téléchargements.';});}
  if(type==='ribbon'){for(const label of ['Fichier','Accueil','Insertion'])btn(stage,label,()=>{if(label==='Insertion')success();else status.textContent='Insertion permet d’ajouter une image. Essaie encore.';});}
  const nav=el(host,'div','','actions');if(i>0)btn(nav,'Précédent',()=>{i--;draw();});
  const forward=btn(nav,i===tasks.length-1?'Terminer':'J’ai réussi · Suite',()=>{if(i===tasks.length-1){host.replaceChildren();el(host,'h2','Tu as terminé les premiers pas !');el(host,'p','Tu peux commencer l’atelier. Garde le dictionnaire à portée de main.');link(host,'Commencer l’activité 1','atelier.html','solid');}else{i++;draw();}},'solid');forward.disabled=!ok;
  btn(nav,'Passer cette étape',()=>{if(i<tasks.length-1){i++;draw();}else location.href='atelier.html';});
 }
 draw();
})();
