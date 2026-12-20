'use strict';
const autonomie=(()=>{
 const words=[
 ['cliquer','Appuyer une fois sur le bouton gauche de la souris.','🖱'],['double-cliquer','Appuyer deux fois, rapidement.','🖱'],['sélectionner','Choisir le texte à modifier : il devient coloré.','▰'],['curseur','Le petit trait qui indique où tu vas écrire.','│'],['ruban','La zone des boutons de Word, en haut.','▤'],['onglet','Un mot en haut de Word : Accueil, Insertion…','▱'],['police','La forme des lettres : Times New Roman, Arial…','Aa'],['gras','Des lettres plus épaisses.','𝐆'],['italique','Des lettres inclinées.','𝑰'],['souligner','Mettre un trait sous les lettres.','U̲'],['aligner','Placer le texte à gauche, au centre ou à droite.','≡'],['paragraphe','Une partie du texte, terminée avec la touche Entrée.','¶'],['interligne','La distance entre les lignes.','↕'],['espacement','Le vide avant ou après un paragraphe.','↕'],['puces','Des points devant chaque élément d’une liste.','•'],['numérotation','Des nombres devant les éléments : 1, 2, 3…','1.'],['copier','Garder l’original et préparer une copie.','Ctrl+C'],['coller','Placer la copie à l’endroit choisi.','Ctrl+V'],['annuler','Revenir en arrière après une erreur.','Ctrl+Z'],['enregistrer','Garder ton document pour le retrouver.','💾'],['fichier','Un document, une photo ou un PDF que tu peux ouvrir.','📄'],['dossier','Un endroit où ranger plusieurs fichiers.','📁'],['télécharger','Copier un fichier d’Internet sur ton ordinateur.','↓'],['renommer','Changer le nom d’un fichier.','✎'],['insérer','Ajouter un élément dans un document.','＋'],['image','Une photo ou un dessin.','▧'],['marge','Le vide entre le bord de la feuille et le texte.','▯'],['portrait','Une feuille plus haute que large.','▯'],['paysage','Une feuille plus large que haute.','▭'],['tableau','Des cases avec des lignes et des colonnes.','▦'],['cellule','Une case dans un tableau.','□'],['fusionner','Réunir plusieurs cases en une grande case.','▭'],['colonne','Une suite de cases ou de texte de haut en bas.','‖'],['saut de page','Commencer sur une nouvelle page.','↵'],['section','Une partie du document avec ses propres réglages de page.','§'],['style','Une présentation enregistrée, par exemple Titre 1.','T₁'],['en-tête','La zone en haut de chaque page.','▤'],['pied de page','La zone en bas de chaque page.','▁'],['sommaire','La liste des titres et de leurs numéros de page.','☷'],['table des matières','Le sommaire construit à partir des styles de titres.','☷'],['légende','Le texte qui identifie une photo ou un dessin.','Fig. 1'],['note de bas de page','Une explication en bas de la page.','¹'],['tabulation','Un repère pour aligner du texte avec la touche Tab.','⇥'],['destinataire','La personne qui reçoit une lettre ou un courriel.','✉'],['expéditeur','La personne qui envoie le message.','✉'],['objet','Le sujet de la lettre ou du courriel.','✎'],['signature','Ton nom à la fin d’un document ou d’un message.','✎'],['PDF','Un fichier qui garde la présentation de ton document.','PDF'],['pièce jointe','Un fichier ajouté à un courriel.','📎'],['partager','Donner à une autre personne un accès à ton fichier.','↗'],['graphique','Un dessin qui représente des nombres.','▥']
 ];
 const languages=[['','Choisir dans Google Traduction'],['ps','Pachto'],['fa','Persan'],['ar','Arabe'],['uk','Ukrainien'],['ti','Tigrinya'],['so','Somali'],['en','Anglais'],['tr','Turc'],['es','Espagnol'],['pt','Portugais']];
 const el=(parent,tag,text='',cls='')=>{let e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;};
 const btn=(p,t,fn,cls='soft')=>{const b=el(p,'button',t,cls);b.type='button';b.addEventListener('click',fn);return b;};
 const link=(p,t,url,cls='soft')=>{const a=el(p,'a',t,cls);a.href=url;return a;};
 let language='';try{language=sessionStorage.getItem('word-aide-langue')||'';}catch{}
 function langUI(p,text){
  const label=el(p,'label','Ma langue : ');const select=el(label,'select');for(const [v,t] of languages){const o=el(select,'option',t);o.value=v;}select.value=language;
  const a=link(p,'Traduire dans ma langue','https://translate.google.com/');a.target='_blank';a.rel='noopener noreferrer';
  const refresh=()=>{const q=new URLSearchParams({sl:'fr',text:text(),op:'translate'});if(select.value)q.set('tl',select.value);a.href='https://translate.google.com/?'+q;};
  select.addEventListener('change',()=>{language=select.value;try{sessionStorage.setItem('word-aide-langue',language);}catch{}refresh();});a.addEventListener('click',refresh);refresh();
  el(p,'small','Traducteur automatique : vérifie le sens. Si ta langue (par exemple le dari) n’est pas dans la liste, choisis-la dans Google Traduction.','muted');
 }
 function speak(text,slow=false){
  if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined')return false;
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=slow?.72:.88;const voices=window.speechSynthesis.getVoices();const f=voices.find(v=>/^fr[-_]FR/i.test(v.lang)&&/female|femme|hortense|denise|julie|amelie|amélie|audrey|virginie/i.test(v.name))||voices.find(v=>/^fr[-_]FR/i.test(v.lang));if(f)u.voice=f;window.speechSynthesis.speak(u);return true;
 }
 function wordCard(p,w){
  p.replaceChildren();el(p,'span',w[2],'auto-word-symbol');el(p,'strong',w[0]);el(p,'p',w[1],'auto-word-definition');btn(p,'Écouter le mot',()=>{if(!speak(w[0]+'. '+w[1],true))el(p,'p','Lecture audio non disponible sur cet ordinateur.');});langUI(p,()=>w[0]+' : '+w[1]);
 }
 const demos=[
  [/sélection|gras|italique|police|soulign|taille/i,'Sélectionner et mettre en forme',['La ratatouille','La ratatouille','La ratatouille'],['Clique au début du texte.','Garde le bouton gauche appuyé et glisse jusqu’à la fin.','Relâche. Clique ensuite sur la commande demandée.'],'selection'],
  [/puce|numérot|liste/i,'Faire une liste',['Pommes\nPoires\nPain','Pommes\nPoires\nPain','• Pommes\n• Poires\n• Pain'],['Écris un élément par ligne.','Sélectionne les lignes.','Dans Accueil, clique sur Puces ou Numérotation.'],'list'],
  [/tableau|cellule|colonne|fusion/i,'Organiser un tableau',['Jour | Activité','Lundi | Atelier','Mardi | Sport'],['Repère les lignes (horizontalement).','Repère les colonnes (verticalement).','Clique dans une cellule, puis utilise la commande demandée.'],'table'],
  [/image|photo|illustration/i,'Insérer une image',['Texte','Insertion › Images','Texte\n▧'],['Clique où tu veux placer l’image.','Choisis Insertion, puis Images.','Choisis le fichier. Pour réduire l’image, tire sur un coin.'],'photo'],
  [/saut de page|page|marge|paysage|portrait/i,'Organiser la page',['▯','▯  ↔  ▭','▯  ▯'],['Regarde la page avant le changement.','Repère les commandes de mise en page ou d’insertion.','Vérifie l’aperçu après le changement.'],'page'],
  [/enregistrer|fichier|télécharg|renomm/i,'Garder son fichier',['Mon document','Fichier › Enregistrer sous','Exercice_Lina_406004.docx'],['Ouvre le menu Fichier.','Choisis Enregistrer sous (ou Enregistrer une copie).','Choisis le dossier et le nom. Vérifie que tu peux rouvrir le fichier.'],'file'],
  [/style|titre|sommaire|matière/i,'Structurer avec les titres',['Mon dossier','Titre 1 : Mon dossier','Mon dossier … 1'],['Clique dans le titre.','Choisis le style de titre demandé.','Les styles permettent de construire le sommaire.'],'heading'],
  [/paragraphe|interligne|espacement|align/i,'Aérer le texte',['Bonjour.\nBienvenue.','Bonjour.\nBienvenue.','Bonjour.\n\nBienvenue.'],['Clique dans le paragraphe.','Cherche les commandes dans Accueil, groupe Paragraphe.','Vérifie l’espace ou l’alignement obtenu.'],'spacing']
 ];
 let checkpoint=null,lastSent='',pending=Promise.resolve(),helpStatus=null;
 function send(path,c,help){
  const body=new URLSearchParams({activity:c.id,mode:c.mode,step:String(c.step),sub:String(c.sub),...(help===undefined?{}:{help:help?'1':'0'})});
  return fetch(path,{method:'POST',body,credentials:'same-origin',keepalive:true}).then(async r=>{if(!r.ok)throw Error('Connexion indisponible');return r.json();});
 }
 function save(id,mode,step,sub=0){
  checkpoint={id,mode,step,sub};const k=[id,mode,step,sub].join('|');if(k===lastSent)return;lastSent=k;
  const c=checkpoint;pending=pending.catch(()=>{}).then(()=>send('/api/progression/etape',c)).then(()=>{if(helpStatus&&checkpoint===c)helpStatus.textContent='';}).catch(()=>{if(lastSent===k)lastSent='';if(helpStatus&&checkpoint===c)helpStatus.textContent='Étape gardée sur cet onglet. Connexion nécessaire pour la retrouver ailleurs.';});
 }
 function step({actions,prompt,mode,hint,listen,slow,status,indice}) {
  const lines=prompt.querySelectorAll('.instruction, li');const text=(lines.length?Array.from(lines,e=>e.textContent).join(' '):prompt.textContent).trim();if(!text)return;
  const languageHost=document.getElementById('aidLanguage'),gesture=document.getElementById('aidGesture'),teacher=document.getElementById('aidTeacher');
  if(!languageHost||!gesture||!teacher)return;
  // The three contextual areas change with the consigne; the four categories
  // and the permanent resources never move or multiply.
  const existingHint=document.getElementById('help')||document.getElementById('tip');
  if(existingHint&&gesture.contains(existingHint))document.querySelector('.activity .task')?.append(existingHint);
  languageHost.replaceChildren();gesture.replaceChildren();teacher.replaceChildren();
  const audio=el(languageHost,'div','','aid-button-list');audio.append(listen,slow);languageHost.append(status);
  const translate=el(languageHost,'div','','auto-translation');langUI(translate,()=>text);
  const matched=words.filter(w=>{const norm=t=>t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();const key=norm(w[0]).replace(/(?:er|ir)$/,'');return norm(text).includes(key);}).slice(0,6);
  if(matched.length){el(languageHost,'h3','Les mots de cette étape');const row=el(languageHost,'div','','auto-chips');const card=el(languageHost,'div','','auto-word-card');card.hidden=true;for(const w of matched)btn(row,w[0],()=>{card.hidden=false;wordCard(card,w);});}
  if(indice){gesture.append(indice);if(existingHint)gesture.append(existingHint);}
  const example=el(gesture,'div','','auto-demo');example.hidden=true;
  const showDemo=btn(gesture,'Montre-moi le geste',()=>{
   example.replaceChildren();example.hidden=false;
   const demo=demos.find(d=>d[0].test(text));
   if(!demo){el(example,'p','Voici un repère pour cette activité. Cherche le même onglet et le même bouton dans Word.');const visual=typeof parcoursEleve!=='undefined'?parcoursEleve.illustration():null;if(visual)example.append(visual);else el(example,'p','Relis une phrase à la fois. Dans Word, cherche les mots de la consigne dans la barre de recherche.');return;}
   el(example,'h3',demo[1]);el(example,'small','Exemple simplifié du geste, pas une capture de Word.','muted');
   let i=0;const figure=el(example,'div','','auto-demo-figure demo-'+demo[4]),note=el(example,'p');const next=btn(example,'Voir le geste suivant',()=>{i=(i+1)%demo[2].length;draw();});
   function draw(){figure.textContent=demo[2][i];figure.dataset.stage=String(i);note.textContent=(i+1)+' / '+demo[2].length+' · '+demo[3][i];next.textContent=i===demo[2].length-1?'Revoir le geste':'Voir le geste suivant';}draw();
  });
  gesture.insertBefore(showDemo,example);
  const ask=el(teacher,'div','','auto-help-request');let requested=false;const state=el(ask,'p','Ton enseignant verra ton activité et ton étape.','muted');state.setAttribute('role','status');
  const request=btn(ask,'Prévenir mon enseignant',async()=>{if(!checkpoint)return;request.disabled=true;try{await pending;const r=await send('/api/progression/aide',checkpoint,!requested);if(r.preview){state.textContent='Aperçu enseignant : aucune demande envoyée.';return;}requested=!requested;state.textContent=requested?'Demande enregistrée. Tu peux continuer à travailler.':'Demande annulée.';request.textContent=requested?'Annuler ma demande':'Prévenir mon enseignant';}catch{state.textContent='Impossible d’envoyer la demande. Réessaie.';}finally{request.disabled=false;}});
  helpStatus=el(actions,'p','','auto-save-status');helpStatus.setAttribute('role','status');
  mobileHelp(actions);
 }
 function mobileHelp(actions){
  const a=btn(actions,'J’ai besoin d’aide',()=>{
   const panel=document.getElementById('lessonAidPanel');if(!panel)return;panel.open=true;
   panel.scrollIntoView({block:'start',behavior:'auto'});panel.querySelector('summary')?.focus();
  },'soft aid-mobile-launch');a.setAttribute('aria-controls','lessonAidPanel');
 }
 function finish(actions){
  const gesture=document.getElementById('aidGesture'),existingHint=document.getElementById('help')||document.getElementById('tip');
  if(gesture?.contains(existingHint))document.querySelector('.activity .task')?.append(existingHint);
  if(gesture){gesture.replaceChildren();el(gesture,'p','Pour revoir un geste, reviens aux consignes ou consulte un mémo.');}
  const lang=document.getElementById('aidLanguage');if(lang){lang.replaceChildren();el(lang,'p','Retrouve la consigne complète et sa traduction en bas de la page.');}
  const teacher=document.getElementById('aidTeacher');if(teacher){teacher.replaceChildren();el(teacher,'p','Si ton document n’est pas terminé, reviens aux consignes pour demander de l’aide à cette étape.');}
  if(document.getElementById('lessonAidPanel'))mobileHelp(actions);
 }
 function restore(state){
  if(state.preview||!Array.isArray(state.completed)||typeof modules==='undefined')return;
  if(!state.checkpoint){try{sessionStorage.removeItem('burenum-etape-word-v1');}catch{}const a=document.getElementById('courseStart'),info=document.getElementById('courseResume');if(a&&info){const next=modules.find(x=>!state.completed.includes(x.id));a.href=next?(next.href||'activite.html?id='+encodeURIComponent(next.id)):'#catalogueToggle';a.textContent=next?(state.completed.length?'Continuer':'Commencer'):'Revoir mes activités';info.textContent=next&&state.completed.length?next.title:'';}return;}
  const c=state.checkpoint;const m=modules.find(x=>x.id===c.id);if(!m)return;
  const a=document.getElementById('courseStart'),info=document.getElementById('courseResume');if(!a||!info)return;
  if(state.completed.includes(c.id)){
   try{sessionStorage.removeItem('burenum-etape-word-v1');}catch{}
   const next=modules.find(x=>!state.completed.includes(x.id));if(!next){a.href='#catalogueToggle';a.textContent='Revoir mes activités';info.textContent='Toutes les activités sont terminées.';return;}
   a.href=next.href||'activite.html?id='+encodeURIComponent(next.id);a.textContent='Continuer';info.textContent=next.title;return;
  }
  try{sessionStorage.setItem('burenum-etape-word-v1',JSON.stringify(c));}catch{}
  const url=m.href||'activite.html?id='+encodeURIComponent(m.id);a.href=url+(url.includes('?')?'&':'?')+'reprendre=1';a.textContent='Reprendre mon travail';info.textContent=m.title+' · Étape '+(c.step+1)+(c.sub?' · Action '+(c.sub+1):'');
 }
 function setup(){
  const prep=document.querySelector('.lesson-prep'),rail=document.getElementById('lessonAidRail'),host=document.getElementById('aidFiles'),gesture=document.getElementById('aidGestureTools');
  if(!prep||!rail||!host||!gesture)return;
  // Move existing resources, with their event listeners intact. Keep the short
  // filename reminder next to the mandatory document preparation.
  const naming=document.getElementById('fileNaming');
  if(naming){
   const reminder=naming.querySelector('.file-name-reminder');if(reminder)prep.insertBefore(reminder,naming);
   const memos=naming.querySelector('.memo-activity-links');if(memos)gesture.append(memos);
   const application=naming.querySelector('.application-start');if(application)prep.insertBefore(application,naming);
   host.append(naming);
  }
  const extra=document.querySelector('.quick-help');if(extra)gesture.append(extra);
  const letter=document.getElementById('letterAid');if(letter&&!letter.hidden){const details=letter.querySelector('details');if(details){const label=details.querySelector('summary');const open=btn(gesture,label?.textContent||'Modèle de lettre',()=>{details.open=true;details.scrollIntoView({block:'start'});label?.focus();});open.classList.add('aid-link');}}
  const row=el(host,'details','','auto-prep');el(row,'summary','Ouvrir Word ou retrouver mon fichier');
  el(row,'p','Ouvre Word dans une autre fenêtre. Garde les consignes ici. Sur Windows, utilise la touche Windows + flèche gauche ou droite pour placer les deux fenêtres côte à côte.');const first=link(row,'Mes premiers pas sur l’ordinateur','premiers-pas.html','aid-link');first.target='_blank';first.rel='noopener noreferrer';
  const id=document.body.dataset.expected||new URLSearchParams(location.search).get('id');
  const dictionary=document.getElementById('aidLanguageTools')?.querySelector('a');if(dictionary&&id)parcoursEleve.submissionLink(dictionary,id,'lexique.html');
  if(id){const ribbon=link(gesture,'Comprendre le ruban et les commandes','environnement.html?module=ruban','aid-link');parcoursEleve.submissionLink(ribbon,id,'environnement.html?module=ruban');const files=link(host,'Enregistrer et retrouver un fichier (Bureau / OneDrive)','environnement.html?module=fichiers','aid-link');parcoursEleve.submissionLink(files,id,'environnement.html?module=fichiers');}
  const rescue=({pages:1,sommaire:2,illustrer:3,'table-illustrations':4})[id];
  if(rescue){const recovery=el(host,'details','','auto-prep');el(recovery,'summary','J’ai perdu le document de l’activité précédente');el(recovery,'p','Utilise cette copie de secours seulement si tu ne retrouves pas ton dossier. Ouvre le fichier, remplace le prénom et le n° de cours, enregistre-le, puis continue.');const filename='Secours_iles_etape_'+rescue+'.docx';const a=link(recovery,'Télécharger le document de secours',filename,'solid');a.download=filename.replace('.docx','_PRENOM_N°COURS.docx');}
  if(typeof modules!=='undefined'&&id&&modules.find(m=>m.id===id)?.group==='pro'){
   const aid=el(gesture,'details','','auto-prep');el(aid,'summary','Des phrases pour m’aider à écrire');
   const list=el(aid,'ul');for(const phrase of ['Je vous écris au sujet de…','Je souhaite…','Le [date], j’ai…','Je vous demande de…','Je suis motivé(e) par…','Je vous remercie pour votre aide.','Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.'])el(list,'li',phrase);el(aid,'p','Choisis les phrases utiles et complète-les avec tes propres informations. Ne copie pas toutes les phrases.','muted');
  }
  // An adjacent rail at ordinary desktop widths; on narrow windows (including
  // a split screen with Word), put the exact same controls before translation.
  const layout=document.querySelector('.lesson-layout'),panel=document.getElementById('lessonAidPanel'),mq=window.matchMedia('(min-width: 1100px)');
  function position(){if(mq.matches){layout.append(rail);panel.open=true;}else{const anchor=document.querySelector('details.comprendre')||document.getElementById('resultat-attendu');if(anchor)anchor.before(rail);panel.open=false;}}
  position();mq.addEventListener('change',position);
  document.getElementById('aidReturn')?.addEventListener('click',()=>{const title=document.getElementById('stepTitle')||document.getElementById('taskTitle');if(title){title.scrollIntoView({block:'center'});title.focus();}});
  // Only one category stays open; the categories remain in a stable order.
  const categories=Array.from(rail.querySelectorAll('.aid-category'));for(const category of categories)category.addEventListener('toggle',()=>{if(category.open)categories.forEach(other=>{if(other!==category)other.open=false;});});
 }
 document.addEventListener('DOMContentLoaded',setup);
 return {words,el,btn,link,langUI,wordCard,speak,step,finish,save,restore};
})();
