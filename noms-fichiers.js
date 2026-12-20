'use strict';
(()=>{
 const target=document.getElementById('fileNaming');if(!target)return;
 const home=document.body.dataset.view==='home';
 const id=home?'atelier':document.body.dataset.expected||new URLSearchParams(location.search).get('id');
 if(!Object.hasOwn(wordFilenames,id))return;
 const lesson=wordFilenames[id];
 const node=(parent,tag,txt='',cls='')=>{const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt;parent.append(e);return e;};
 function name(parent,stem,example){
  const e=node(parent,'code','','file-name-code');
  node(e,'span',stem+'_');
  node(e,'strong',example?'Lina_406004':'PRENOM_N°COURS',example?'file-name-complete':'file-name-placeholder');
  node(e,'span','.docx');
 }
 node(target,'p','Enregistre ton fichier Word avec ton prénom et ton n° de cours.','file-name-reminder');
 const details=node(target,'details','','file-naming-help');
 node(details,'summary','Comment nommer mon fichier ?');
 const guide=node(details,'div','','naming-infographic');
 node(guide,'h2','Comment nommer ton fichier Word ?','naming-heading');
 const steps=node(guide,'ol','','naming-steps');
 const items=[
  [home?'Ouvre ton document dans Word.':lesson.source?'Ouvre ton document dans Word.':lesson.reuse?'Ouvre le document de l’activité précédente.':'Crée ton document dans Word.',home?'Télécharge le fichier ou crée un document Word vide.':lesson.source?'Télécharge le fichier de départ ou crée ton propre document.':lesson.sameFile?'Continue dans ce même dossier.':lesson.reuse?'Conserve aussi ton fichier précédent.':'Travaille dans Word.'],
  [lesson.sameFile?'Clique sur « Enregistrer ».':'Clique sur « Enregistrer sous ».',lesson.sameFile?'Garde le même fichier et le même nom.':'Choisis le dossier dans lequel tu veux enregistrer ton travail.'],
  ['Vérifie le nom du fichier.','Remplace PRENOM par ton prénom et N°COURS par ton n° de cours. Sans n° de cours, écris LIBRE.']
 ];
 items.forEach(([title,desc],i)=>{const row=node(steps,'li','','naming-step');const num=node(row,'span',String(i+1),'naming-step-number');num.setAttribute('aria-hidden','true');const copy=node(row,'div');node(copy,'strong',title);node(copy,'p',desc);});
 for(const [index,stem] of lesson.stems.entries()){
  const block=node(guide,'div','','naming-example');
  if(lesson.stems.length>1)node(block,'h3',id==='candidature'?(index===0?'Fichier 1 · CV':'Fichier 2 · Lettre de motivation'):(index===0?'Fichier 1 · Numéros de ligne':'Fichier 2 · Deux colonnes'));
  const before=node(block,'div','','naming-before');
  node(before,'p','AVANT · Nom à compléter','naming-label');name(before,stem,false);
  const after=node(block,'div','','naming-after');
  node(after,'p','APRÈS · Exemple','naming-label');name(after,stem,true);
 }
 if(id==='candidature')for(const stem of lesson.stems)node(guide,'p','PDF : '+stem+'_PRENOM_N°COURS.pdf (exemple : '+stem+'_Lina_406004.pdf).','naming-note');
 if(id==='reponse')node(guide,'p','Garde aussi le PDF : '+lesson.stems[0]+'_PRENOM_N°COURS.pdf (exemple : '+lesson.stems[0]+'_Lina_406004.pdf).','naming-note');
 node(guide,'p','Si Word masque l’extension .docx, ne l’ajoute pas une deuxième fois.','naming-note');
 node(guide,'p','Éducation numérique_Moreno 2026','naming-credit');
 if(id==='candidature'){
  const prep=node(target,'p','Reprends ta lettre de l’activité 41 : ','application-start');
  const letter=node(prep,'a','Demander un stage');letter.href='activite.html?id=lettre';letter.target='_blank';letter.rel='noopener noreferrer';
 }
 if(!home){
 const handin=node(target,'div','','submission-help');
 const guideLink=node(handin,'a','Comment remettre mon travail ?','submission-help-link');
 parcoursEleve.submissionLink(guideLink,home?null:id);
 node(handin,'p','Outlook, partage OneDrive ou conversion en PDF. Suis les indications de ton enseignant.');
 }
 // Even if a user downloads from an older page, the same filename is supplied by the server.
 document.querySelectorAll('a.file').forEach(a=>{
  const source=a.getAttribute('href');
  if(source&&source.endsWith('.docx'))a.download=downloadFilename(source);
 });
})();
