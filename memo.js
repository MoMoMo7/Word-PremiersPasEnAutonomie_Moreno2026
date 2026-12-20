'use strict';
(()=>{
 const params=new URLSearchParams(location.search),id=params.get('fiche'),data=Object.hasOwn(memoData,id)?memoData[id]:null;
 const title=document.getElementById('memoTitle'),desc=document.getElementById('memoDesc'),group=document.getElementById('memoGroup'),content=document.getElementById('memoContent'),back=document.getElementById('memoReturn');
 const names=Object.fromEntries([...groups.map(g=>[g[0],g[1]]),['remise','Remettre mon travail']]);
 const add=(p,tag,txt='',cls='')=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;p.append(e);return e;};
 function pdfLink(p,key,txt='Télécharger le PDF A4'){const a=add(p,'a',txt,'memo-download');a.href='memo-'+key+'.pdf';a.download='Memo_'+key+'.pdf';return a;}
 function memoLink(p,key,txt){const a=add(p,'a',txt,'memo-open');a.href='memo.html?fiche='+encodeURIComponent(key);return a;}
 function strokes(p,n=4){for(let i=0;i<n;i++)add(p,'span','','memo-stroke');}
 function diagram(step){
  const fig=document.createElement('figure');fig.className='memo-visual memo-visual-'+step.visual;fig.setAttribute('aria-hidden','true');
  const art=add(fig,'div','','memo-art'),k=step.visual,ex=step.example;
  if(['pages','orientation','files'].includes(k)){
   for(const label of ex.slice(0,2)){const item=add(art,'div','','memo-mini-item'),paper=add(item,'div','','memo-mini-paper');if(k==='files')add(paper,'span',label,'memo-file-type '+(label==='PDF'?'memo-file-pdf':''));else strokes(paper,3);if(k!=='files')add(item,'span',label,'memo-mini-label');}
  }else if(['paper','margins','letter','header','footer','footnote','cv','columns','toc'].includes(k)){
   const paper=add(art,'div','','memo-mini-paper memo-portrait');
   if(k==='margins'){add(paper,'div',ex[0],'memo-margin');}
   else if(k==='letter'){add(paper,'span','','memo-letter-date');add(paper,'span','','memo-letter-from');add(paper,'span','','memo-letter-to');add(paper,'span','','memo-letter-subject');strokes(paper,3);add(paper,'span','','memo-letter-signature');}
   else if(k==='columns'){add(paper,'span',ex[0],'memo-mini-heading');const cols=add(paper,'div','','memo-mini-cols');strokes(add(cols,'div'),4);strokes(add(cols,'div'),4);}
   else if(['header','footer','footnote'].includes(k)){if(k==='header')add(paper,'span','En-tête','memo-mini-heading');strokes(paper,4);if(k!=='header')add(paper,'span',k==='footnote'?'1. Note':'Pied de page','memo-mini-heading');}
   else if(k==='toc'||k==='cv'){for(const label of ex){add(paper,'span',label,'memo-mini-heading');strokes(paper,1);}}
   else{add(paper,'span',ex[0],'memo-mini-heading');strokes(paper,4);}
  }else if(['grid','grid-color','merge'].includes(k)){
   const table=add(art,'div','','memo-mini-grid');for(let i=0;i<(k==='merge'?7:9);i++)add(table,'span','',i===0&&k==='merge'?'memo-merged':k==='grid-color'&&i<3?'memo-filled':'');
  }else if(['image','crop','wrap'].includes(k)){
   const pic=add(art,'div','','memo-mini-photo');add(pic,'span','','memo-mini-sun');add(pic,'span','','memo-mini-mountain');if(k==='wrap'){const copy=add(art,'div','','memo-illustration-text');strokes(copy,5);}
  }else if(['align','spacing','paragraph'].includes(k)){
   const block=add(art,'div','','memo-line-example');strokes(block,4);if(k==='paragraph')block.children[1].className+=' memo-separate';if(k==='spacing')block.className+=' memo-spaced';if(k==='align'){if(ex.includes('Centré'))block.className+=' memo-centered';if(ex.includes('Justifié'))block.className+=' memo-justified';}
  }else if(k==='chart'){
   for(const [i,a] of ex.entries()){const bar=add(art,'div','','memo-bar');const b=add(bar,'span','','memo-bar-body');b.style.setProperty('--bar',[32,62,45][i]+'px');add(bar,'small',a);}
  }else{
   for(const [i,a] of ex.entries())add(art,'span',(k==='bullets'?'• ':k==='number'?(i+1)+'. ':'')+a,'memo-example-line');
   if(k==='email')strokes(art,2);
  }
  if(!['pages','files','orientation','paper','margins','cv','toc','columns','type','tabs','email','attach','options','price','text','selection','bullets','number','chart'].includes(k))add(fig,'figcaption',ex.join(' · '));
  return fig;
 }
 if(!data){
  for(const [key,name] of Object.entries(names)){
   const section=add(content,'section','','memo-library-section');add(section,'h2',name);const grid=add(section,'div','','memo-library-grid');
   for(const [keyId,m] of Object.entries(memoData).filter(([,m])=>m.group===key)){
    const card=add(grid,'article','','memo-library-card');add(card,'h3',m.title);add(card,'p',m.desc);const actions=add(card,'div','','memo-card-actions');memoLink(actions,keyId,'Voir la fiche');pdfLink(actions,keyId,'PDF A4');
   }
  }
  return;
 }
 title.textContent=data.title;desc.textContent=data.desc;group.textContent=names[data.group];document.title=data.title+' · Éducation numérique_Moreno 2026';
 const actions=add(content,'div','','memo-toolbar');pdfLink(actions,id);const all=add(actions,'a','Tous les mémos visuels','memo-all');all.href='memo.html';
 const sheet=add(content,'section','','memo-sheet');sheet.setAttribute('aria-label',data.title);
 data.steps.forEach((step,i)=>{const card=add(sheet,'article','','memo-step');card.append(diagram(step));const text=add(card,'div','','memo-step-text');const heading=add(text,'h2');add(heading,'span',String(i+1),'memo-step-number');heading.append(step.label);add(text,'p',step.path,'memo-path');add(text,'p',step.text);});
 const tip=add(content,'div','','memo-tip');add(tip,'strong','À retenir');add(tip,'p',data.tip);
 if(data.source){const source=add(content,'a','Aide officielle Microsoft','memo-source');source.href=data.source;source.target='_blank';source.rel='noopener noreferrer';}
 if(params.get('origine')==='remise'&&data.group==='remise'){
  const q=new URLSearchParams(params);q.delete('fiche');q.delete('origine');back.href='remettre.html'+(q.size?'?'+q.toString():'')+'#'+id;back.textContent='Revenir à l’aide de remise';
 }else{
  const activity=modules.find(m=>m.id===params.get('activite'));
  if(activity){
   const route=activity.href||'activite.html?id='+encodeURIComponent(activity.id),dest=route+(route.includes('?')?'&':'?')+'reprendre=1';
   back.href=dest;back.textContent='Revenir à l’activité en cours';
   back.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button>0)return;e.preventDefault();try{window.close();}catch{}
    setTimeout(()=>{const mode=params.get('mode'),step=params.get('etape'),sub=params.get('sousEtape');if(['guided','practice','solo'].includes(mode)&&/^\d{1,3}$/.test(step??'')&&/^\d{1,3}$/.test(sub??''))parcoursEleve.save(activity.id,mode,Number(step),Number(sub));location.assign(dest);},150);
   });
  }else if(id.startsWith('bilan-')){back.href='index.html#homeProgress';back.textContent='Revenir à ma progression';}
 }
})();
