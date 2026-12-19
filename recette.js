'use strict';
const ficha={
 title:'La ratatouille',
 labels:['Ingrédients','Préparation'],
 intro:["Aujourd’hui, nous préparons une ratatouille pour quatre personnes. Tu peux la préparer à l’avance et la réchauffer plus tard.", "Avant de commencer, prépare le matériel : une planche à découper, un couteau, un saladier et une grande poêle."],
 items:["350 g d’aubergines", "350 g de courgettes", "350 g de poivrons", "350 g d’oignons", "500 g de tomates bien mûres", "3 gousses d’ail", "De l’huile d’olive", "Un peu de thym"],
 instructions:["Lave les aubergines, les courgettes, les poivrons et les tomates. Coupe-les en morceaux et mets-les dans le saladier.", "Épluche les oignons et l’ail. Coupe-les, puis fais-les revenir dans la poêle avec un peu d’huile.", "Ajoute les légumes et le thym. Laisse cuire à feu doux jusqu’à ce que les légumes soient tendres. Remue de temps en temps."]
};
const steps=[
 {name:'Agrandis le titre',command:'Mets le titre en taille 24.',route:'Accueil › Police › Taille de police',guide:['Sélectionne le titre « La ratatouille ».','Dans Accueil, groupe Police, choisis la taille 24.'],help:'Change le nombre dans la case à côté du nom de la police. Seul le titre doit grandir.'},
 {name:'Organise les ingrédients',command:'Mets les ingrédients en liste à puces.',route:'Accueil › Paragraphe › Puces',guide:['Sélectionne les huit lignes : de « 350 g d’aubergines » à « Un peu de thym ».','Dans Accueil, groupe Paragraphe, clique sur Puces.'],help:'Ne prends pas le mot « Ingrédients ». Le bouton Puces montre des points devant des lignes.'},
 {name:'Numérote la préparation',command:'Fais une liste numérotée avec les trois étapes de la préparation.',route:'Accueil › Paragraphe › Numérotation',guide:['Sélectionne les trois paragraphes de préparation : de « Lave les aubergines » à « Remue de temps en temps. ».','Dans Accueil, groupe Paragraphe, clique sur Numérotation.'],help:'Ne tape pas les chiffres. Utilise le bouton qui montre 1, 2, 3. Ne sélectionne pas le titre « Préparation ».'},
 {name:'Mets le conseil en italique',command:'Mets la deuxième phrase du premier paragraphe en italique.',route:'Accueil › Police › Italique',guide:['Sélectionne « Tu peux la préparer à l’avance et la réchauffer plus tard. ».','Dans Accueil, groupe Police, clique sur Italique (I).'],help:'Sélectionne seulement la deuxième phrase, pas le premier paragraphe entier.'},
 {name:'Écris une quatrième étape',command:'Ajoute une quatrième étape dans Word. Dis comment tu sers la ratatouille.',route:null,guide:['Dans Word, clique à la fin de l’étape 3. Appuie une fois sur Entrée pour faire apparaître le 4.','Complète cette phrase dans Word : « Sers la ratatouille avec… »'],help:'Tu peux dire si tu la sers chaude ou froide, ou avec quoi tu la sers.'},
 {name:'Insère une vraie photo',command:'Insère la photo de la ratatouille sous le titre. Réduis sa taille et centre-la sur la page.',route:'Insertion › Images › Cet appareil',routes:[null,'Insertion › Images › Cet appareil',null,'Accueil › Paragraphe › Centrer'],guide:['Télécharge la photo proposée ou choisis une photo de ratatouille sur Internet. Dans Word, clique à la fin du titre, puis appuie sur Entrée.','Dans Word, clique sur Insertion, Images, puis Cet appareil. Sélectionne la photo téléchargée, puis clique sur Insérer.','Clique sur la photo. Réduis sa taille en faisant glisser une poignée d’angle vers l’intérieur.','Clique à côté de la photo dans le même paragraphe. Dans Accueil, groupe Paragraphe, clique sur Centrer.'],help:'Choisis la photo téléchargée. Si l’image flotte devant le texte, sélectionne-la et choisis Aligné sur le texte dans Options de disposition. Réduis-la par un angle, puis centre son paragraphe dans Accueil.'}
];
const lastStep=steps.length-1;
const modes={guided:'Je découvre',practice:'Je m’entraîne',solo:'Je me débrouille seul'};
const get=id=>document.getElementById(id);
let mode=null,n=0,g=0,show=false,fin=false;
const btns=[...document.querySelectorAll('[data-mode]')];
function put(parent,tag,text,cls){const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=text;parent.append(e);return e;}
function action(label,fn,main=false){const b=put(get('actions'),'button',label,main?'solid':'soft');b.type='button';b.onclick=fn;return b;}
function tip(on,text='',route=''){
 const t=get('tip');t.hidden=!on;t.replaceChildren();
 if(on&&route)afficherCheminWord(t,route);
 if(on&&text)put(t,'p',text);
}
function sheet(){
 const box=get('paper');box.replaceChildren();
 const end=show&&(mode==='solo'||fin), upto=end?lastStep:show?n:-1;
 put(box,'p',ficha.title,'titleLine'+(upto>=0?' enlarged':''));
 if(upto>=5){const img=put(box,'img','','example-recipe-photo');img.src='Ratatouille_photo.jpg';img.alt='Photo de ratatouille';}
 ficha.intro.forEach((x,i)=>{if(i===0&&upto>=3){const p=put(box,'p','Aujourd’hui, nous préparons une ratatouille pour quatre personnes. ','recipe-intro');put(p,'em','Tu peux la préparer à l’avance et la réchauffer plus tard.');}else put(box,'p',x,'recipe-intro');});
 put(box,'p',ficha.labels[0],'matHead');
 if(upto>=1){const ul=put(box,'ul','');ficha.items.forEach(x=>put(ul,'li',x));}else ficha.items.forEach(x=>put(box,'p',x));
 put(box,'p',ficha.labels[1],'matHead');
 if(upto>=2){const ol=put(box,'ol','');ficha.instructions.forEach(x=>put(ol,'li',x));if(end&&fin)put(ol,'li','Sers la ratatouille chaude, avec du riz.');}else ficha.instructions.forEach(x=>put(box,'p',x));
 get('previewLabel').textContent='DOCUMENT DE RÉFÉRENCE';

 get('compareline').textContent=show?(fin?'La phrase 4 est un exemple. Garde ta propre phrase si elle explique comment servir la ratatouille.':'Compare cet exemple avec ta fiche dans Word.'):'Ceci est un aperçu. Fais les changements dans ton fichier Word.';
}
function checklist(parent,checking=false){
 const ul=put(parent,'ul','','tasklist');
 ['Le titre est en taille 24.','Le conseil dans l’introduction est en italique.','Les huit ingrédients ont des puces.','Les trois premières étapes sont numérotées de 1 à 3.',checking?'Ta phrase porte le numéro 4 et dit comment servir la ratatouille.':'Ajoute une quatrième étape. Écris une phrase pour dire comment tu sers la ratatouille.','La photo est centrée sous le titre, de taille adaptée et ne cache pas le texte.'].forEach(x=>put(ul,'li',x));
}
function draw(focus=true){
 parcoursEleve.stop();
 get('work').hidden=false;
 btns.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mode===mode)));
 get('prompt').replaceChildren();get('actions').replaceChildren();tip(false);
 const d=steps[n], pr=get('prompt');
 if(fin){
   get('stepTag').textContent=modes[mode];
   get('taskTitle').textContent='Vérifie ton fichier';
   checklist(pr,true);
   action('Revoir les consignes',()=>start(mode));
   action('Comparer avec l’exemple',parcoursEleve.compareAction);
   parcoursEleve.finishControls(get('actions'),'recette');
 }else if(mode==='solo'){
   get('stepTag').textContent=modes[mode];
   get('taskTitle').textContent='Voici le résultat à obtenir';
   put(pr,'p','Mets la recette en forme et complète-la dans Word.','instruction');
   checklist(pr);
   action('Un indice',()=>{if(get('tip').hidden)tip(true,'Dans Accueil, cherche la taille dans Police. Les boutons Puces et Numérotation sont côte à côte dans Paragraphe. Pour la photo : Insertion, Images, Cet appareil.');else tip(false);});
   action('Vérifier mon fichier',finish,true);
 }else{
   get('stepTag').textContent=modes[mode]+' · Étape '+(n+1)+' sur '+steps.length;
   get('taskTitle').textContent=d.name;
   if(mode==='guided'){
     put(pr,'p',d.guide[g],'instruction');
     afficherCheminWord(pr,d.routes?d.routes[g]:d.route);
     if(n===0&&g===0){const pic=parcoursEleve.illustration();if(pic)pr.append(pic);}
     if(g>0)action('Action précédente',()=>{g--;draw();});
     action(g+1<d.guide.length?'Action suivante':n===lastStep?'Vérifier mon fichier':'Étape suivante',()=>{
       if(g+1<d.guide.length){g++;draw();}else next();
     },true);
   }else{
     put(pr,'p',d.command,'instruction');
     action(n===lastStep?'Vérifier mon fichier':'Étape suivante',next,true);
   }
   if(n>0)action('Étape précédente',()=>{n--;g=0;show=false;draw();});
 }
 if(!fin)parcoursEleve.controls({actions:get('actions'),prompt:pr,mode,hint:()=>{if(get('tip').hidden)tip(true,d.help,d.route);else tip(false);}});
 parcoursEleve.resultVisibility(mode,fin);sheet();
 parcoursEleve.save('recette',mode,n,g);
 if(focus)get('taskTitle').focus();
}
function next(){if(n===lastStep)finish();else{n++;g=0;show=false;draw();}}
function finish(){fin=true;show=false;draw();}
function start(m){mode=m;n=0;g=0;show=false;fin=false;draw();}
btns.forEach(b=>b.addEventListener('click',()=>start(b.dataset.mode)));


function enterWordLesson(){
 const c=parcoursEleve.checkpoint('recette',steps.length);
 parcoursEleve.lessonPosition('recette');mode=c?.mode??'guided';n=c?.step??0;g=Math.min(c?.sub??0,steps[n].guide.length-1);draw(false);
}
document.addEventListener('DOMContentLoaded',enterWordLesson);
