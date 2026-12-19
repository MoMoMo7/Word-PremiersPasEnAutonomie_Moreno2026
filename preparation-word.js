'use strict';
(()=>{
 const id=document.body.dataset.expected||new URLSearchParams(location.search).get('id');
 if(!Object.hasOwn(preparationWordData,id)||!Object.hasOwn(wordFilenames,id))return;
 const target=document.getElementById('assets'),lesson=wordFilenames[id],source=preparationWordData[id];
 if(!target||!lesson.source)return;
 const add=(parent,tag,text='',cls='')=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;};
 const notes={
  atelier:'Si tu retapes le texte, garde le titre sans gras et les trois éléments de matériel sur trois lignes distinctes.',
  recette:'Garde les ingrédients et les étapes sur des lignes séparées, sans puces ni numéros. Les titres Ingrédients et Préparation sont en gras.',
  poste:'Garde le titre en gras, taille 20, et les sous-titres Matériel et Préparation en gras. Ne numérote pas encore les listes.',
  police:'Garde le titre en taille 18 et les deux paragraphes sans surlignage ni soulignement.',
  invitation:'Garde le titre en taille 16. Ne centre ni ne justifie encore le texte.',
  interligne:'Garde une vraie ligne vide entre les deux grands paragraphes. Si tu tapes le texte, appuie deux fois sur Entrée entre ces deux paragraphes. Ne modifie pas encore leur interligne.',
  inventaire:'Garde les outils dans le désordre du modèle. Les sous-titres Matériel et Avant de partir sont en gras ; n’ajoute pas encore les puces ni les numéros.',
  copie:'Le document doit commencer avec trois styles différents. Si le collage ne conserve pas les couleurs, applique à la première phrase Georgia, 18 pt, bleu ; à la deuxième phrase le gras et le rouge ; à la troisième phrase Arial, 11 pt, italique et vert. Laisse la partie Version nettoyée vide.',
  securite:'Garde le sous-titre Avant de commencer en gras. Ne mets pas encore de couleur de fond ni de bordure.',
  affichage:'Laisse une ligne libre après « Ce que j’ai testé : » pour tes observations.',
  bilan6:'Garde la ligne « Introduction à écrire » : tu la remplaceras en retapant les deux paragraphes de l’image. Mets les sous-titres Ce que je prépare et Mes premiers pas en gras, sans puces ni numéros.',
  'anatomie-lettre':'Garde le texte à gauche, en Arial 12, sans mise en forme. Tu vas organiser les blocs pendant l’activité.',
  'offre-solaria':'Garde toutes les lignes et phrases dans l’ordre du texte fourni. Ne modifie aucun mot. La mise en page sera faite pendant l’activité.',
  'dossier-iles':'Laisse les titres sans style de titre. Garde les lignes Accès en rouge. Les sauts de page seront créés pendant l’activité.',
  colonnes:'Garde le récit sans numéro de ligne et sans saut de section. Tu les créeras pendant l’activité.',
  bilingue:'Garde les titres et paragraphes séparés. Remplace le texte à traduire dans la deuxième partie pendant l’activité.',
  amitie:'Tu peux adapter ces textes ou écrire les tiens. Les titres, les sauts de page et les images seront mis en forme pendant l’activité.',
  candidature:'Garde les rubriques sans mise en forme. Tu organiseras le CV pendant l’activité.',
  gras:'Garde les quatre titres à travailler sans gras. Tu les modifieras pendant l’activité.'
 };
 // This box is created only for real Word starter files; image downloads are unaffected.
 const supplemental=[...target.querySelectorAll('.recipe-photo-source, .dossier-references')];
 target.replaceChildren();
 const grid=add(target,'div','','prep-choices');
 const downloadCard=add(grid,'div','','prep-choice prep-download');
 add(downloadCard,'h3','Télécharger le fichier Word');
 add(downloadCard,'p',id==='copie'?'Recommandé : le texte contient déjà les différentes couleurs et polices.':'Le document de départ est déjà préparé.');
 const file=add(downloadCard,'a','','file');file.href=lesson.source;file.download=downloadFilename(lesson.source);
 const icon=add(file,'span','W','file-icon');icon.setAttribute('aria-hidden','true');
 add(file,'strong','Télécharger le fichier Word');
 const self=add(grid,'div','','prep-choice prep-self');
 add(self,'h3','Créer mon propre fichier Word');
 add(self,'p','Prépare toi-même ton document.');
 const toggle=add(self,'button','Comment faire ?','prep-open');
 toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','preparer-word');
 const panel=add(target,'section','','prep-guide');panel.id='preparer-word';panel.hidden=true;
 const title=add(panel,'h3','Créer mon document Word');title.id='preparer-word-title';panel.setAttribute('aria-labelledby',title.id);
 const list=add(panel,'ol','','prep-instructions');
 for(const line of [
  'Ouvre Word sur ton ordinateur (menu Démarrer), ou Word en ligne si tu y as accès. Word pour ordinateur est recommandé.',
  'Choisis Nouveau, puis Document vierge.',
  'Copie le texte de départ ci-dessous, puis colle-le dans Word avec Ctrl+V. Tu peux aussi le retaper.',
  'Dans Word, choisis Conserver la mise en forme source si les options de collage apparaissent.'
 ])add(list,'li',line);
 const tools=add(panel,'div','','prep-copy-tools');
 const copy=add(tools,'button','Copier le texte de départ','soft prep-copy');copy.type='button';
 const status=add(tools,'p','','prep-copy-status');status.setAttribute('role','status');
 const preview=add(panel,'details','','prep-preview');add(preview,'summary','Voir le texte de départ');
 const text=add(preview,'pre',source.text,'prep-source-text');text.setAttribute('tabindex','0');
 const tip=add(panel,'p','', 'prep-manual');
 add(tip,'strong','Si tu retapes le texte ou si la présentation du collage est différente : ');
 const firstGroup=['atelier','recette','poste','police','bilan6'];
 const normalStyle=['anatomie-lettre','offre-solaria','candidature'].includes(id)?'Utilise Arial 12, interligne simple et espacement après 0 pt. ':id==='gras'?'Utilise Arial 12. ':firstGroup.includes(id)?'Utilise Arial 13. Dans Paragraphe, règle l’interligne sur 1,15 et l’espacement Après sur 0 pt. ':'Utilise Arial 13. Dans Paragraphe, règle l’interligne sur 1 et l’espacement Après sur 5 pt. ';
 tip.append(normalStyle+notes[id]);
 const save=add(panel,'p','', 'prep-save');
 add(save,'strong','Enregistre ton document : ');
 save.append('Fichier → Enregistrer sous. Choisis ton dossier et complète le nom avec ton prénom et ton n° de cours. Consulte l’aide « Comment nommer mon fichier ? » juste en dessous.');
 supplemental.forEach(el=>target.append(el));
 toggle.addEventListener('click',()=>{
  panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));
  toggle.textContent=panel.hidden?'Comment faire ?':'Masquer l’aide';
 });
 copy.addEventListener('click',async()=>{
  // Prefer rich clipboard data to retain the starter's format. Plain text and
  // a selectable model remain available if the browser does not support it.
  try{
   if(typeof ClipboardItem==='function'&&navigator.clipboard?.write){
    try{
     const entry=new ClipboardItem({'text/plain':new Blob([source.text],{type:'text/plain'}),'text/html':new Blob([source.html],{type:'text/html'})});
     await navigator.clipboard.write([entry]);
     status.textContent='Texte copié. Colle-le dans Word.';return;
    }catch{}
   }
   await navigator.clipboard.writeText(source.text);
   status.textContent='Texte copié. Colle-le dans Word, puis suis les indications de présentation ci-dessous.';
  }catch{
   preview.open=true;text.focus();
   status.textContent='Sélectionne le texte affiché et copie-le avec Ctrl+C.';
  }
 });
})();
