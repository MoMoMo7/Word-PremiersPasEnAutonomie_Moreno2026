'use strict';
(()=>{
 const {words,el,btn,wordCard}=autonomie;const search=document.getElementById('wordSearch'),list=document.getElementById('wordList'),card=document.getElementById('definition');
 const norm=t=>t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
 function draw(){list.replaceChildren();const q=norm(search.value.trim());let n=0;for(const w of words){if(!norm(w[0]+' '+w[1]).includes(q))continue;n++;btn(list,w[2]+'  '+w[0],()=>{card.hidden=false;wordCard(card,w);card.scrollIntoView({block:'nearest'});});}if(!n)el(list,'p','Aucun mot trouvé. Essaie un autre mot.');}
 search.addEventListener('input',draw);draw();
})();
