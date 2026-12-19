'use strict';
(()=>{
 const header=document.querySelector('.top .bar');if(!header)return;
 const root=document.documentElement;
 // Reading mode is temporary: clear the old saved preference and start in Times New Roman.
 try{localStorage.removeItem('word-lecture-police-v1')}catch{}
 let dys=false;
 const button=document.createElement('button');button.type='button';button.className='reading-toggle';
 const icon=document.createElement('span');icon.className='reading-symbol';icon.textContent='Aa';icon.setAttribute('aria-hidden','true');
 const copy=document.createElement('span');copy.className='reading-copy';
 const name=document.createElement('strong');name.className='reading-name';name.textContent='Police dyslexie';
 const state=document.createElement('span');state.className='reading-state';
 copy.append(name,state);button.append(icon,copy);
 button.setAttribute('aria-label','Police adaptée à la dyslexie (OpenDyslexic)');
 const apply=()=>{
  root.dataset.reading=dys?'dyslexic':'classic';
  const label=dys?'Revenir à Times New Roman':'Activer la police OpenDyslexic';
  button.title=label;state.textContent=dys?'Activée · Désactiver':'Activer la lecture adaptée';button.setAttribute('aria-pressed',String(dys));
 };
 apply();
 button.addEventListener('click',()=>{dys=!dys;apply()});
 window.addEventListener('pageshow',event=>{if(event.persisted){dys=false;apply();}});
 header.append(button);
})();
