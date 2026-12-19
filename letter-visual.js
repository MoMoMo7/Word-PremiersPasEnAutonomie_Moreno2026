'use strict';
const letterVisual=(()=>{
 const ids=['anatomie-lettre','offre-solaria','excuse','lettre','reclamation','reponse'];
 const isLetter=id=>ids.includes(id);
 const add=(parent,tag,text='',cls='')=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;parent.append(el);return el;};
 function makePage(parent,model,annotated=false){
  const paper=add(parent,'div','','letter-page'+(annotated?' letter-annotated':''));
  const section=(cls,label,lines)=>{
   const part=add(paper,'div','','letter-zone '+cls);
   if(annotated)add(part,'span',label,'letter-label');
   for(const line of lines)add(part,'p',line);
   return part;
  };
  section('letter-date','Lieu et date',[model.date]);
  section('letter-sender','Expéditeur',model.sender);
  section('letter-recipient','Destinataire',model.recipient);
  section('letter-object','Objet',[model.object]);
  section('letter-appeal','Appel',[model.appeal]);
  const body=add(paper,'div','','letter-body');
  const labels=['Introduction','Exposé des faits','Déduction / demande','Conclusion','Salutations'];
  model.body.forEach((text,i)=>{
   const block=add(body,'div','','letter-paragraph');
   if(annotated)add(block,'span',labels[i],'letter-label');
   add(block,'p',text);
  });
  section('letter-signature','Signature',model.signature);
  if(model.annex||annotated) {
   const annex=add(paper,'div','','letter-zone letter-annex');
   if(annotated)add(annex,'span','Annexe, seulement si un document est joint','letter-label');
   if(model.annex){const p=add(annex,'p');add(p,'strong','Annexe : ');p.append(model.annex);}
   else if(annotated)add(annex,'p','Nom du document joint (si nécessaire)');
  }
  return paper;
 }
 const sample={
  date:'Fribourg, le 18 janvier 2027',sender:['Lina Martin','Rue des Lilas 8','1700 Fribourg'],
  recipient:['Atelier du Pont','À l’attention de Madame Sarah Blanc','Rue du Parc 3','1700 Fribourg'],
  object:'Demande de renseignements',appeal:'Madame,',
  body:['Je vous écris au sujet de votre atelier de réparation de vélos.','Je souhaite découvrir les activités proposées aux jeunes.','Pourriez-vous m’indiquer les horaires de visite ?','Je vous remercie pour votre réponse.','Je vous prie d’agréer, Madame, mes salutations distinguées.'],
  signature:['Lina Martin']
 };
 function showAid(id){
  const target=document.getElementById('letterAid');if(!target||!isLetter(id))return;
  target.hidden=false;target.className='letter-aid';
  const details=add(target,'details','','letter-aid-details');
  add(details,'summary','Structure de la lettre officielle – modèle annoté');
  add(details,'p','Règles de notre cours : A4 portrait, Arial 11, interligne 1,15. Marges de 3 cm à gauche et à droite, de 2,5 cm en haut et en bas.','letter-aid-rule');
  makePage(details,sample,true);
  add(details,'p','Dans ta lettre Word, ne recopie pas les étiquettes colorées. Aligne le destinataire et la signature dans un même bloc à droite ; justifie les paragraphes. Garde un espacement régulier.','letter-aid-rule');
 }
 function showPair(id){
  const target=document.getElementById('pairAid');if(!target)return;
  target.hidden=false;target.className='pair-aid';
  add(target,'h3','Travailler en binôme');
  const phase=add(target,'div','','pair-columns');
  for(const [title,desc] of (id==='reclamation'?[
   ['Élève A · Client','Écris la lettre pour le casque audio.'],
   ['Élève B · Client','Écris la lettre pour la lampe de bureau.']
  ]:[
   ['Élève A · Entreprise','Lis la lettre concernant la lampe et réponds à B.'],
   ['Élève B · Entreprise','Lis la lettre concernant le casque et réponds à A.']
  ])){
   const card=add(phase,'div','','pair-role');add(card,'strong',title);add(card,'p',desc);
  }
  add(target,'p',id==='reclamation'?'Chaque élève rédige son propre document. Dans l’activité suivante, échangez vos lettres et devenez chacun l’entreprise qui répond à l’autre.':'Chacun répond à la lettre de l’autre. À la fin, vous avez tous les deux écrit une lettre de client et une réponse d’entreprise. Montrez vos résultats à votre enseignant.');
  if(id==='reponse'){
   const pdf=add(target,'details','','pair-pdf');add(pdf,'summary','Comment créer le PDF ?');
   const ul=add(pdf,'ol');
   for(const x of ['Enregistre d’abord ton fichier Word (.docx).','Dans Word, clique sur Fichier, puis Enregistrer sous.','Choisis PDF comme type de fichier. Garde le même nom de fichier.','Ouvre le PDF, vérifie les coordonnées et la page. Garde les deux fichiers.'])add(ul,'li',x);
  }
  add(target,'p','Travail en classe uniquement : utilise le canal choisi par l’enseignant. Les coordonnées de la lettre sont fictives. Si tu travailles seul, prends le cas A (casque audio).','pair-note');
 }
 return {isLetter,makePage,showAid,showPair,sample};
})();
