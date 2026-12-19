'use strict';
(()=>{
 const feature=document.getElementById('wordFeature'),button=document.getElementById('toggleWordMotion');
 if(!feature||!button)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const sync=()=>{
  button.hidden=reduced.matches;
  button.textContent=feature.dataset.paused==='true'?'Reprendre l’animation':'Mettre l’animation en pause';
 };
 button.addEventListener('click',()=>{feature.dataset.paused=String(feature.dataset.paused!=='true');sync();});
 reduced.addEventListener('change',sync);
 sync();
})();
