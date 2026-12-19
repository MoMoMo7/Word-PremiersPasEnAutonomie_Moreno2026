'use strict';
const ficha={
  title:'Préparer son poste de travail',
  first:'Avant de commencer, lis la consigne de la formatrice. Prépare ta place.',
  second:'À la fin, range les outils et nettoie la table.',
  label:'Matériel nécessaire :',
  items:['Un chiffon','Une boîte de rangement','Une fiche de consignes']
};
const steps=[
 {name:'Rends le titre visible',command:'Mets le titre en Georgia et en gras.', group:'Police', route:'Accueil › Police › Police, puis Gras', guide:['Sélectionne « Préparer son poste de travail ».','Dans Accueil, choisis Georgia dans la liste des polices.', 'Sans désélectionner le titre, clique sur Gras (G).'],help:'Sélectionne le titre entier, sans prendre la phrase en dessous.'},
 {name:'Aère le texte',command:'Ajoute un espace après le premier paragraphe.',group:'Paragraphe',route:'Accueil › Paragraphe › Interligne et espacement de paragraphe',guide:['Clique dans le paragraphe qui commence par « Avant de commencer ».','Ouvre Interligne et espacement de paragraphe.','Choisis Ajouter un espace après le paragraphe.'],help:'Clique dans le premier paragraphe. Ne presse pas Entrée pour créer une ligne vide.'},
 {name:'Organise le matériel',command:'Mets les trois éléments de matériel en liste à puces.',group:'Paragraphe',route:'Accueil › Paragraphe › Puces',guide:['Sélectionne les trois lignes, de « Un chiffon » à « Une fiche de consignes ».','Dans Accueil, groupe Paragraphe, clique sur Puces.'],help:'Ne sélectionne pas la ligne « Matériel nécessaire : ». Seuls les trois éléments reçoivent une puce.'}
];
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
 const end=show&&(mode==='solo'||fin), upto=end?2:show?n:-1;
 put(box,'p',ficha.title,'titleLine'+(upto>=0?' made-bold atelier-georgia':''));
 put(box,'p',ficha.first,upto>=1?'spaced':'');
 put(box,'p',ficha.second);
 put(box,'p',ficha.label,'matHead');
 if(upto>=2){const ul=put(box,'ul','');ficha.items.forEach(x=>put(ul,'li',x));}else ficha.items.forEach(x=>put(box,'p',x));
 get('previewLabel').textContent='DOCUMENT DE RÉFÉRENCE';

 get('compareline').textContent=show?'Compare cet exemple avec ta fiche dans Word.':'Ceci est un aperçu. Fais les changements dans ton fichier Word.';
}
function checklist(parent){
 const ul=put(parent,'ul','','tasklist');
 ['Le titre est en Georgia et en gras.','Il y a un espace après le premier paragraphe.','Les trois éléments du matériel sont en liste à puces.'].forEach(x=>put(ul,'li',x));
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
   checklist(pr);
   action('Revoir les consignes',()=>start(mode));
   action('Comparer avec l’exemple',parcoursEleve.compareAction);
   parcoursEleve.finishControls(get('actions'),'atelier');
 }else if(mode==='solo'){
   get('stepTag').textContent=modes[mode];
   get('taskTitle').textContent='Voici le résultat à obtenir';
   put(pr,'p','Dans Word, fais ces trois changements. Garde le texte tel quel.','instruction');
   checklist(pr);
   action('Un indice',()=>{if(get('tip').hidden)tip(true,'Dans Accueil, la police et le gras sont dans Police. L’espacement et les puces sont dans Paragraphe.');else tip(false);});
   action('Vérifier mon fichier',finish,true);
 }else{
   get('stepTag').textContent=modes[mode]+' · Étape '+(n+1)+' sur 3';
   get('taskTitle').textContent=d.name;
   if(mode==='guided'){
     put(pr,'p',d.guide[g],'instruction');
     afficherCheminWord(pr,d.route);
     if(n===0&&g===0){const pic=parcoursEleve.illustration();if(pic)pr.append(pic);}
     if(g>0)action('Action précédente',()=>{g--;draw();});
     action(g+1<d.guide.length?'Action suivante':n===2?'Vérifier mon fichier':'Étape suivante',()=>{
       if(g+1<d.guide.length){g++;draw();}else next();
     },true);
   }else{
     put(pr,'p',d.command,'instruction');
     action(n===2?'Vérifier mon fichier':'Étape suivante',next,true);
   }
   if(n>0)action('Étape précédente',()=>{n--;g=0;show=false;draw();});
 }
 if(!fin)parcoursEleve.controls({actions:get('actions'),prompt:pr,mode,hint:()=>{if(get('tip').hidden)tip(true,d.help,d.route);else tip(false);}});
 parcoursEleve.resultVisibility(mode,fin);sheet();
 parcoursEleve.save('atelier',mode,n,g);
 if(focus)get('taskTitle').focus();
}
function next(){if(n===2)finish();else{n++;g=0;show=false;draw();}}
function finish(){fin=true;show=false;draw();}
function start(m){mode=m;n=0;g=0;show=false;fin=false;draw();}
btns.forEach(b=>b.addEventListener('click',()=>start(b.dataset.mode)));


function enterWordLesson(){
 const c=parcoursEleve.checkpoint('atelier',steps.length);
 parcoursEleve.lessonPosition('atelier');mode=c?.mode??'guided';n=c?.step??0;g=Math.min(c?.sub??0,steps[n].guide.length-1);draw(false);
}
document.addEventListener('DOMContentLoaded',enterWordLesson);
