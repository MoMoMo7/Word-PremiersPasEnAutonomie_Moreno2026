'use strict';
const get=id=>document.getElementById(id);
function element(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;
}
function link(parent,label,href,cls=''){const a=element(parent,'a',label,cls);a.href=href;return a;}
function route(x){return x.href||'activite.html?id='+encodeURIComponent(x.id);}
function home(){
 for(const [key,title,desc] of groups){
  const s=element(get('catalog'),'section','','path-section');s.id=key;
  const header=element(s,'div','','path-heading'),visual=element(header,'img','','path-visual');
  visual.src='visuel-parcours-'+key+'.png';visual.alt='';visual.width=286;visual.height=162;
  const copy=element(header,'div');element(copy,'h2',title);element(copy,'p',desc,'muted');const g=element(s,'div','','path-grid');
  for(const m of modules.filter(x=>x.group===key)){
   const a=link(g,'',route(m),'lesson-link'+(m.id==='atelier'?' start-here':''));
   a.dataset.activity=m.id;
   element(a,'span','Activité '+(modules.indexOf(m)+1)+' sur '+modules.length+(m.badge==='Bilan'?' · Bilan':''),'lesson-kicker');
   element(a,'strong',m.title);element(a,'em',m.desc);
   element(a,'span',m.time+' min environ','duration');
  }
 }
}
const stepTitles={"ruban":["Observe les onglets","Repère les groupes","Suis un chemin","Règle la police"],"invitation":["Centre le titre et la date","Justifie le texte","Aligne les informations"],"interligne":["Repère les paragraphes","Règle les interlignes","Ajoute un espace après"],"inventaire":["Trie de A à Z","Personnalise les puces","Personnalise la numérotation"],"copie":["Copie et colle le texte","Efface la mise en forme","Présente la copie"],"securite":["Fais ressortir le titre","Ajoute une trame de fond","Encadre le paragraphe"],"affichage":["Teste la règle","Compare deux affichages","Teste le zoom"],"plat":["Présente ton plat","Liste les ingrédients","Écris la préparation","Insère une photo","Relis et enregistre"],"poste":["Organise le matériel","Numérote la préparation","Ajoute une étape","Aère les blocs","Mets le rappel en rouge"],"saisie":["Saisis le premier bloc","Saisis la suite","Mets le titre en forme","Aère les paragraphes","Réduis la note"],"police":["Fais ressortir le titre","Aère les paragraphes","Surligne les informations","Souligne les mots utiles","Ajoute une phrase"],"bilan6":["Saisis l’introduction","Mets le titre en forme","Aère l’introduction","Organise les documents","Numérote les démarches","Surligne les durées","Mets le conseil en italique","Souligne les informations","Mets le rappel en rouge","Réduis la note","Centre et aère l’introduction","Encadre le rappel"],"horaire":["Oriente la page","Écris le titre","Insère le tableau","Ajoute une ligne","Ajoute une colonne","Écris un rappel"],"tableau":["Fusionne les cellules","Centre les cellules","Distingue les jours","Repère les ateliers","Ajoute les bordures","Écris la légende"],"carte":["Règle les dimensions","Règle les marges de la cellule","Écris les coordonnées","Mets le nom en valeur","Présente le service"],"schema":["Crée la forme principale","Crée cinq formes","Ajoute les connecteurs","Groupe les éléments","Explique le lien"],"magazine":["Écris le titre","Insère les encadrés","Ajoute une photo","Ajoute un trait","Écris un conseil"],"graphique":["Insère le graphique","Saisis les données","Règle le titre","Interprète le graphique"],"pages":["Crée l’en-tête","Crée le pied de page","Insère les numéros","Vérifie les pages"],"sommaire":["Applique les styles","Réserve la page du sommaire","Insère la table","Actualise le sommaire"],"illustrer":["Insère les trois photos","Ajoute les légendes","Indique les crédits","Déplace les accès en notes","Rends les notes lisibles"],"colonnes":["Prépare le texte","Délimite le récit","Numérote les lignes","Observe et réponds"],"tarif":["Saisis les prix","Aligne les virgules","Complète l’offre"],"formulaire":["Prépare la fiche","Ajoute les cases","Crée le champ de date","Crée la liste","Teste une copie"],"lettre":["Règle la page","Place les coordonnées","Écris l’objet et l’appel","Rédige la demande","Termine et relis"],"mise-en-page":["Choisis A4","Règle les marges","Change l’orientation","Écris le titre"],"semaine":["Prépare la page","Construis la semaine","Complète les activités","Présente le tableau","Explique ton horaire"],"neuf-cartes":["Prépare la page","Crée neuf cellules","Règle les espacements","Duplique la carte","Vérifie avant impression"],"region":["Crée le nuage","Ajoute quatre ellipses","Remplis avec des photos","Relie et légende","Groupe le schéma"],"image":["Insère deux photos","Rogne la deuxième","Supprime le fond","Règle l’habillage","Compare les images"],"sondage":["Insère un histogramme","Saisis les deux séries","Ajoute titre et légende","Interprète les réponses"],"graphique-personnel":["Prépare des données","Choisis un graphique","Présente les données","Interprète les valeurs","Vérifie et enregistre"],"dossier-iles":["Prépare la page","Crée la couverture","Sépare les chapitres","Vérifie les pages"],"table-illustrations":["Prépare la dernière page","Insère la table des illustrations","Actualise une légende","Vérifie le dossier"],"bilingue":["Prépare les titres","Délimite le français","Crée deux colonnes","Présente la traduction","Vérifie les sections"],"amitie":["Crée la couverture","Structure les chapitres","Identifie les pages","Crée le sommaire","Insère les images et crédits","Indique l’origine du texte","Termine le dossier"],"anatomie-lettre":["Règle la page","Place les adresses et la date","Présente l’objet et l’appel","Organise les paragraphes","Place la signature"],"offre-solaria":["Règle la page","Organise les coordonnées","Présente l’objet et l’appel","Justifie le texte","Vérifie la signature"],"excuse":["Règle la page","Place les coordonnées","Écris l’objet et l’appel","Explique ton absence","Termine et relis"],"reclamation":["Choisis le cas avec ton binôme","Règle la page","Place les coordonnées","Présente la réclamation","Relis et échange"],"reponse":["Lis la lettre reçue","Règle la page","Inverse les rôles","Propose une solution","Relis et enregistre","Crée le PDF"]};
Object.assign(stepTitles,{candidature:['Prépare le CV','Adapte la lettre','Enregistre les deux documents Word','Crée les deux PDF','Rédige le courriel Outlook','Joins les deux PDF et vérifie']});
function exercise(){
 const id=new URLSearchParams(location.search).get('id'),i=modules.findIndex(x=>x.id===id);
 const m=modules[i];if(!m||m.href){get('unavailable').hidden=false;return;}
 document.title='Éducation numérique_Moreno 2026 · '+m.title;get('title').textContent=m.title;get('desc').textContent=m.desc;
 get('category').hidden=true;parcoursEleve.lessonPosition(m.id);
 get('setup').textContent=m.intro||'Ouvre un document Word vide. Tu écris et tu mets en forme dans Word, pas sur cette page.';
 get('lesson').hidden=false;
 showExpected(m.id,m.steps.map(s=>s[0]));
 if(m.seed){
  get('starter').hidden=false;
  const seed=get('seed');
  if(m.seedLabel)get('starterLabel').textContent=m.seedLabel;
  if(m.seedImage){
   const img=element(seed,'img','','seed-image');img.src=m.seedImage;
   img.alt='Texte à retaper. La version texte accessible se trouve juste en dessous.';
   const full=link(seed,'Agrandir le modèle (nouvel onglet)',m.seedImage,'return');
   full.target='_blank';full.rel='noopener';
   const all=element(seed,'details','','seed-accessible');
   element(all,'summary','Ouvrir le texte accessible');
   for(const line of m.seed)element(all,'p',line);
  }else {
   for(const line of m.seed)element(seed,'p',line);
  }
 }
 function drawGrid(variant){
  get('starter').hidden=false;get('starterLabel').textContent=variant.gridLabel||'TABLEAU DE DÉPART';
  const seed=get('seed');seed.replaceChildren();
  const t=element(seed,'table','','starter-grid');element(t,'caption',variant.gridCaption||'Horaire à recopier');
  variant.grid.forEach((row,i)=>{const tr=t.insertRow();row.forEach((v,j)=>{const c=element(tr,i===0||j===0?'th':'td',v);if(i===0)c.scope='col';else if(j===0)c.scope='row';});});
 }
 if(m.grid)drawGrid(m);
 if(m.previous){
  const prev=modules.find(x=>x.id===m.previous);const cont=element(get('assets'),'div','','dossier-continue');
  element(cont,'strong','Reprends ton dossier Les îles de Suisse');element(cont,'p','Ouvre le fichier enregistré lors de l’activité précédente. Enregistre les modifications dans ce même fichier.');
  link(cont,'Revoir l’activité précédente',route(prev),'soft');
 }
 if(m.asset){
  parcoursEleve.referenceDownload(get('assets'),m.asset[0],m.asset[1]);
 }
 const photos=m.photos??(m.photo?[m.photo]:[]);
 for(const [photoIndex,photo] of photos.entries()){
  const source=element(get('assets'),'div','','recipe-photo-source');
  const img=element(source,'img');img.src=photo.src;img.alt=photo.alt;img.width=1100;img.height=733;
  const copy=element(source,'div');
  parcoursEleve.referenceDownload(copy,photo.label,photo.src);
  imageWeb.addSearch(copy,m.id,photoIndex,photo.alt);
  const credit=element(copy,'p','Photo : ','recipe-photo-credit');
  const a=link(credit,photo.author+' · Wikimedia Commons',photo.link);a.target='_blank';a.rel='noopener noreferrer';
  credit.append(' · ');const lic=link(credit,photo.license,photo.licenseUrl);lic.target='_blank';lic.rel='noopener noreferrer';
  credit.append(' (image redimensionnée).');
  if(m.group==='dossiers'){
   const btn=element(copy,'button','Copier le crédit de la photo','soft photo-copy');btn.type='button';
   const status=element(copy,'p','','recipe-photo-credit');status.setAttribute('role','status');
   const value=photo.author+' — Wikimedia Commons — '+photo.license+' — '+photo.link+' — '+photo.licenseUrl+' (image redimensionnée).';
   btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(value);status.textContent='Crédit copié. Colle-le sous la légende.';}catch{status.textContent=value;}});
  }
 }

 if(photos.length)imageWeb.showGuide(m.id);
 if(letterVisual.isLetter(m.id))letterVisual.showAid(m.id);
 if(['reclamation','reponse'].includes(m.id))letterVisual.showPair(m.id);
 if(m.id==='dossier-iles'){
  const refs=element(get('assets'),'details','','dossier-references');
  element(refs,'summary','Sources des informations sur les îles');
  for(const [label,url] of [['Ticino Tourisme : îles de Brissago','https://www.ticino.ch/fr/lieu/iles-de-brissago-jardin-botanique/8ce8fad4-aa07-4571-b077-a6bb39c0014b'],['Suisse Tourisme : île Saint-Pierre','https://www.myswitzerland.com/fr-fr/destinations/ile-st-pierre/'],['Zurich Tourisme : île d’Ufnau','https://www.zuerich.com/fr/visite/nature/lile-dufnau']]){
   const a=link(element(refs,'p'),label,url);a.target='_blank';a.rel='noopener noreferrer';
  }
 }
 const buttons=[...document.querySelectorAll('[data-mode]')], labels={guided:'Je découvre',practice:'Je m’entraîne',solo:'Je me débrouille seul'};
 let mode,n,done;
 const action=(label,f,main=false)=>{const b=element(get('actions'),'button',label,main?'solid':'soft');b.type='button';b.onclick=f;};
 const autonomous=()=>mode==='solo'?m.solo:null;
 const checklist=(p)=>{const u=element(p,'ul','','tasklist');for(const goal of autonomous()?.goals??m.steps.map(s=>s[0]))element(u,'li',goal);};
 function refreshVariant(){
  if(!m.solo)return;
  const v=autonomous();
  drawGrid(v||m);
  get('setup').textContent=(v||m).intro;
  get('stageNote').textContent=v?'Ce programme est une source de données, pas un fichier à télécharger. Crée le tableau dans Word.':'Ce texte est un point de départ. Fais le travail dans ton fichier Word.';
  parcoursEleve.lessonPosition(m.id,v?40:m.time);
  updateWordAid(v?m.id+'Solo':m.id);
  if(v){
   const preview=get('resultat-attendu');preview.open=false;preview.hidden=true;
  }else showExpected(m.id,m.steps.map(s=>s[0]));
 }
 const horaireVisuals={
  0:['paysage','Page en paysage : plus large que haute.'],
  2:['insertion','Sélection de 4 colonnes et 4 lignes.'],
  3:['ligne','Depuis la dernière case, Tab ajoute une ligne.']
 };
 function render(focus=true){
  parcoursEleve.stop();
  get('workPanel').hidden=false;const p=get('prompt'),h=get('help'),title=get('stepTitle');
  p.replaceChildren();get('actions').replaceChildren();h.hidden=true;h.textContent='';
  get('tag').textContent=labels[mode]+(!done&&mode!=='solo'?' · Étape '+(n+1)+' sur '+m.steps.length:'');parcoursEleve.resultVisibility(mode,done);
  if(done){
    title.textContent='Vérifie ton fichier';checklist(p);element(p,'p',autonomous()?.check??m.check,'route-tag');
    const v=autonomous();
    if(m.id==='sondage'){
     const extension=element(p,'details','','optional-extension');
     element(extension,'summary','Pour aller plus loin (facultatif)');
     element(extension,'p','Si tu disposes d’un compte scolaire et que ton enseignant est d’accord, crée un court sondage Oui / Non dans Microsoft Forms. Recueille des réponses anonymes, exporte les résultats puis recrée ton graphique dans Word. Ce complément ne compte pas dans ta progression.');
    }
    if(v)showExpected(m.id,v.goals,[['saisieTitle','Mon horaire d’atelier'],['table',[...v.grid,v.added]],['p',v.reminder],['note','L’activité du vendredi et le rappel sont des exemples. Garde ta propre idée.']]);
    action('Revoir les consignes',()=>{done=false;n=0;if(autonomous()){get('resultat-attendu').open=false;get('resultat-attendu').hidden=true;}render();});
    action('Comparer avec l’exemple',parcoursEleve.compareAction);
    parcoursEleve.finishControls(get('actions'),m.id);
  }else if(mode==='solo'){
    title.textContent='Voici le résultat à obtenir';checklist(p);
    action('Vérifier mon fichier',()=>{done=true;render();},true);
  }else{
    const [goal,guide,hint]=m.steps[n];title.textContent=stepTitles[m.id]?.[n]||'Étape '+(n+1);
    element(p,'p',mode==='guided'?guide:goal,'instruction');
    const chemin=Object.hasOwn(cheminsWord,m.id)&&cheminsWord[m.id][n];
    if(mode==='guided'&&chemin)afficherCheminWord(p,(Array.isArray(chemin)?chemin.join(' › '):'Accueil › '+chemin));
    let visual;
    if(m.id==='horaire'&&Object.hasOwn(horaireVisuals,n)){
     const [asset,caption]=horaireVisuals[n];
     visual=element(p,'figure','','word-visual');
     const img=element(visual,'img');img.src='visuel-horaire-'+asset+'.png';img.alt='';img.width=400;img.height=224;
     element(visual,'figcaption',caption);visual.hidden=mode==='practice';
    }
    if(!visual&&n===0&&mode==='guided'){
     const picture=parcoursEleve.illustration();
     if(picture)p.append(picture);
    }
    const reveal=()=>{
      h.hidden=!h.hidden;
      if(visual)visual.hidden=h.hidden;
      h.textContent=h.hidden?'':hint;
      if(!h.hidden&&chemin)afficherCheminWord(h,(Array.isArray(chemin)?chemin.join(' › '):'Accueil › '+chemin));
    };
    if(n>0)action('Étape précédente',()=>{n--;render();});
    action(n===m.steps.length-1?'Vérifier mon fichier':'Étape suivante',()=>{if(n===m.steps.length-1)done=true;else n++;render();},true);
    parcoursEleve.controls({actions:get('actions'),prompt:p,mode,hint:reveal});
  }
  if(mode==='solo'&&!done)parcoursEleve.controls({actions:get('actions'),prompt:p,mode});
  parcoursEleve.save(m.id,mode,n);
  if(focus)title.focus();
 }
 function start(next,at=0,focus=true){
  mode=next;n=at;done=false;
  for(const z of buttons)z.setAttribute('aria-pressed',String(z.dataset.mode===mode));
  refreshVariant();render(focus);
 }
 for(const b of buttons)b.onclick=()=>start(b.dataset.mode);
 const checkpoint=parcoursEleve.checkpoint(m.id,m.steps.length);
 start(checkpoint?.mode??'guided',checkpoint?.step??0,false);
}
const view=document.body.dataset.view;if(view==='home'){home();parcoursEleve.home(modules,route);}else if(view==='work')exercise();
