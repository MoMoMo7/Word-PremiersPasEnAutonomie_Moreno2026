'use strict';
const imageWeb=(()=>{
 const keywords={
  recette:['ratatouille dish'],
  plat:['traditional food dish'],
  region:['Fribourg vieille ville','Château de Gruyères','Moléson','fondue suisse'],
  image:['smartphone white background'],
  magazine:['smartphone communication'],
  illustrer:['Isole di Brissago','St. Petersinsel Bielersee','Ufenau St. Martin chapel'],
  amitie:['friends group discussion','friends sharing meal','friends walking together']
 };
 const guidance={
  recette:'Choisis une photo de ratatouille. Elle peut être différente de la photo proposée.',
  plat:'Remplace les mots-clés par le nom de ton plat.',
  region:'Remplace les mots-clés par le nom de ton pays, de ta région ou de ta ville. Cherche quatre sujets différents.',
  image:'Choisis une photo avec un sujet bien visible sur un fond simple, pour pouvoir le détourer.',
  magazine:'Choisis une image en rapport avec la communication ou le partage d’informations.',
  illustrer:'Vérifie que chaque photo représente bien l’île demandée, et que la troisième montre la chapelle Saint-Martin sur l’île d’Ufenau.',
  amitie:'Choisis des images qui illustrent tes propres chapitres.'
 };
 const el=(parent,tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;};
 function addSearch(parent,id,index,fallback){
  const query=keywords[id]?.[index]||fallback;
  if(!parent||!query)return;
  const a=el(parent,'a','Choisir une image sur Internet','image-web-link');
  a.href='https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search='+encodeURIComponent(query);
  a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label','Choisir une image sur Internet — '+query+' (nouvelle fenêtre)');
  a.addEventListener('click',event=>{
   // Desktop: keep the activity and search side by side. The ordinary
   // target=_blank link remains available for small screens and blocked pop-ups.
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return;
   const screen=window.screen;if(!screen||screen.availWidth<900)return;
   const width=Math.floor(screen.availWidth/2)-20,height=Math.max(320,screen.availHeight-90);
   let popup;
   try{
    popup=window.open('about:blank','_blank',['popup=yes','width='+width,'height='+height,'left='+((screen.availLeft||0)+screen.availWidth-width-10),'top='+((screen.availTop||0)+25),'resizable=yes','scrollbars=yes'].join(','));
    if(!popup)return;popup.opener=null;popup.location.replace(a.href);event.preventDefault();
   }catch{try{popup?.close();}catch{}}
  });
  return a;
 }
 function showGuide(id){
  const box=document.getElementById('imageWebGuide');if(!box)return;
  box.hidden=false;box.className='image-web-guide';box.replaceChildren();
  el(box,'p',guidance[id]||'Choisis une image en rapport avec ton activité.','image-web-context');
  el(box,'p','La recherche s’ouvre dans Wikimedia Commons. Vérifie les droits d’utilisation et indique la source de ton image.','image-web-context');
  const details=el(box,'details','','image-web-help');
  el(details,'summary','Comment trouver et insérer une image ?');
  const cards=el(details,'ol','','image-web-steps');
  for(const [symbol,title,body] of [
   ['🔎','Cherche','Clique sur « Choisir une image sur Internet ». Modifie les mots-clés si nécessaire.'],
   ['📷','Choisis','Ouvre une photo. Vérifie la licence sur sa page. Choisis une image réutilisable.'],
   ['📁','Enregistre','Télécharge la photo ou utilise le clic droit sur l’image originale, puis Enregistrer l’image sous. Repère le dossier où elle est enregistrée.'],
   ['🖼️','Insère dans Word','Dans Word, clique sur Insertion › Images › Cet appareil. Sélectionne ton fichier, puis Insérer.'],
   ['📝','Indique la source','Sous l’image, note l’auteur, le site, la licence et l’adresse de la page d’origine. Si la licence l’exige, indique aussi tes modifications.']
  ]){
   const card=el(cards,'li','','image-web-step');
   const ico=el(card,'span',symbol,'image-web-icon');ico.setAttribute('aria-hidden','true');
   const copy=el(card,'div');el(copy,'strong',title);el(copy,'p',body);
  }
  const w=el(details,'div','','image-web-credit-example');
  el(w,'strong','Exemple de crédit : ');
  el(w,'span','Nom de l’auteur · Wikimedia Commons · CC BY 4.0 · adresse de la page de la photo.');
  el(details,'p','Tu peux aussi utiliser une photo personnelle si tu as l’autorisation des personnes reconnaissables.','muted');
 }
 // The recipe has its own activity page and its photo is already in the HTML.
 if(document.body.dataset.expected==='recette'){
  addSearch(document.getElementById('photo-web-recette'),'recette',0);
  showGuide('recette');
 }
 return {addSearch,showGuide};
})();
