'use strict';
const stages=[
 {label:"NIVEAU 1 · JE DÉCOUVRE", title:"Premier jour à l’atelier", place:"Dans Word : partie 1.", instructions:["Sélectionne le titre « Mon premier jour à l’atelier ».", "Clique sur Gras."], texts:[["Mon premier jour à l’atelier","À 8 h, Nora me présente l’équipe. Elle me montre où poser mon sac."]]},
 {label:"NIVEAU 2 · JE M’ENTRAÎNE", title:"La pause du matin", place:"Dans Word : partie 2.", instructions:["Sélectionne le titre « La pause du matin ».", "Mets le titre en gras."], texts:[["La pause du matin","À 10 h, je retrouve l’équipe dans la salle de pause. Après la pause, je retourne à l’atelier."]]},
 {label:"NIVEAU 3 · JE ME DÉBROUILLE SEUL", title:"Préparer son poste", place:"Dans Word : partie 3.", instructions:["Fais ressortir les deux titres. Laisse les phrases comme elles sont."], texts:[["Avant de commencer","Je pose mon sac et je prépare le matériel."],["Avant de partir","Je range les outils et je nettoie la table."]]}
];
const $=id=>document.getElementById(id);
const levels=[...document.querySelectorAll('[data-level]')];
let level=0, step=0, result=false, feedback="";
const selectHelp="Dans Word, place la souris au début du titre. Garde le clic enfoncé et glisse jusqu’à la fin du titre.";
const boldHelp="Dans l’onglet Accueil de Word, clique sur G (Gras). Si ton ruban est en anglais, le bouton affiche B.";
function btn(parent,label,action,primary=false){const b=document.createElement('button');b.type='button';b.className=primary?'solid':'soft';b.textContent=label;b.addEventListener('click',action);parent.appendChild(b);return b;}
function note(el,content){el.textContent=content;el.hidden=!content;}
function drawSheet(){
 const c=$('sample');c.replaceChildren();
 stages[level].texts.forEach(([title,body])=>{
   const h=document.createElement('p');h.className='sample-title'+(result?' result':level===0&&step===1?' selected':'');
   const s=document.createElement('span');s.textContent=title;h.appendChild(s);
   const p=document.createElement('p');p.className='sample-body';p.textContent=body;c.append(h,p);
 });
 const t=$('toggle');t.textContent=result?'Revoir le départ':'Voir le résultat';t.setAttribute('aria-pressed',String(result));
 $('compare').hidden=!result;
}
function draw(){
 const d=stages[level], acts=$('actions'), helps=$('helps');
 $('activity').hidden=false;
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===level)));
 $('level-title').textContent=d.label;$('task-title').textContent=d.title;$('location').textContent=d.place;
 $('instruction').textContent=d.instructions[step];
 note($('hint'),level===0?(step===0?selectHelp:boldHelp):"");
 note($('feedback'),feedback);acts.replaceChildren();helps.replaceChildren();drawSheet();
 if(level===1){
   btn(helps,'Sélectionner le titre',()=>note($('hint'),selectHelp));
   btn(helps,'Trouver Gras',()=>note($('hint'),boldHelp));
 }
 if(level===2)btn(helps,'Un indice',()=>note($('hint'),'Commence par « Avant de commencer ». Sélectionne ce titre, puis utilise Gras dans l’onglet Accueil. Recommence avec « Avant de partir ».'));
 if(step+1<d.instructions.length){
   btn(acts,'Étape suivante',()=>{step++;feedback="";draw();$('task-title').focus();},true);
   return;
 }
 if(step>0)btn(helps,'Étape précédente',()=>{step=0;result=false;feedback='';draw();$('task-title').focus();});
 btn(acts,'J’ai réussi seul',()=>{
   feedback=level===2?'Tu as refait le geste sur une autre fiche. Pour cette activité, tu peux t’arrêter ici.':'Essaie le niveau suivant sur un autre titre.';
   draw();$('feedback').setAttribute('tabindex','-1');$('feedback').focus();
 },true);
 btn(acts,'J’ai réussi avec de l’aide',()=>{
   feedback='Réessaie sur un autre titre. Laisse l’indice fermé au départ et ouvre-le seulement si tu bloques.';
   draw();$('feedback').setAttribute('tabindex','-1');$('feedback').focus();
 });
 btn(acts,'J’ai besoin d’aide',()=>{
   feedback='À quel moment bloques-tu ? Choisis l’aide qui correspond.';
   note($('feedback'),feedback);
   const choices=[['Je ne trouve pas le titre',selectHelp],['Je ne trouve pas Gras',boldHelp]];
   helps.replaceChildren();
   choices.forEach(([label,h])=>btn(helps,label,()=>note($('hint'),h)));
   helps.firstElementChild.focus();
 });
 if(feedback.startsWith('Essaie le niveau suivant'))btn(acts,'Essayer le niveau suivant',()=>openLevel(level+1),true);
}
function openLevel(i){level=i;step=0;result=false;feedback="";draw();$('task-title').focus();}
levels.forEach((b,i)=>b.addEventListener('click',()=>openLevel(i)));
$('toggle').addEventListener('click',()=>{result=!result;drawSheet();});
