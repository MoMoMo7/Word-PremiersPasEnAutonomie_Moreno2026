'use strict';
const wordLocal=(()=>{
 // Separate from the school Site, and from other projects hosted on the same
 // github.io origin. All pages of this export are at the same directory level.
 const scope=new URL('.',location.href).pathname;
 const key='word-debutants-libre:v1:'+scope;
 const checkpointKey=key+':etape';
 const prepNames={'preparation-depart':'Test de départ · Mes premiers pas','preparation-final':'Test final · Mes premiers pas'};
 const activity=libreCatalogue.activities,groups=libreCatalogue.groups,prep=libreCatalogue.prep;
 const has=(obj,id)=>Object.hasOwn(obj,id);
 const empty=()=>({version:1,completed:[],prepared:[],scores:{},checkpoint:null});
 const response=(data,status=200)=>({ok:status>=200&&status<300,status,json:async()=>JSON.parse(JSON.stringify(data))});
 const error=(message,status=400)=>response({error:message},status);
 function read(){
  const raw=localStorage.getItem(key);if(raw===null)return empty();
  const d=JSON.parse(raw);
  if(d?.version!==1||!Array.isArray(d.completed)||!Array.isArray(d.prepared)||!d.scores||typeof d.scores!=='object')throw Error('Données locales invalides.');
  return d;
 }
 function write(d){localStorage.setItem(key,JSON.stringify(d));}
 function groupState(d){
  const completed=[...new Set(d.completed)].filter(id=>has(activity,id));
  const groupRows=groups.map(g=>{
   const done=g.activities.filter(id=>completed.includes(id)).length,score=d.scores[g.id]?.best??null;
   return {id:g.id,title:g.title,total:g.activities.length,done,unlocked:done===g.activities.length,score,attempts:d.scores[g.id]?.attempts??0,mastered:done===g.activities.length&&score!==null&&score>=20};
  });
  const prepRows=prep.map(m=>{
   const doneSteps=Array.from({length:m.steps},(_,i)=>i).filter(i=>d.prepared.includes(m.id+':'+i));
   return {id:m.id,title:m.title,desc:m.desc,total:m.steps,done:doneSteps.length,doneSteps,next:doneSteps.length===m.steps?0:Array.from({length:m.steps},(_,i)=>i).find(i=>!doneSteps.includes(i))};
  });
  const test=id=>{const score=d.scores[id]?.best??null;return {score,attempts:d.scores[id]?.attempts??0,passed:score!==null&&score>=20};};
  const diagnostic=test('preparation-depart'),final=test('preparation-final');
  const done=prepRows.reduce((n,m)=>n+m.done,0),total=prepRows.reduce((n,m)=>n+m.total,0);
  return {preview:false,completed,groups:groupRows,checkpoint:validCheckpoint(d.checkpoint)?d.checkpoint:null,verified:[],preparation:{modules:prepRows,total,done,modulesDone:prepRows.filter(m=>m.done===m.total).length,diagnostic,final,finalUnlocked:done===total,ready:diagnostic.passed||final.passed},totalScore:groupRows.reduce((n,g)=>n+(g.score??0),0)};
 }
 function validCheckpoint(c){return !!c&&has(activity,c.id)&&['guided','practice','solo'].includes(c.mode)&&Number.isInteger(c.step)&&c.step>=0&&c.step<activity[c.id].max&&Number.isInteger(c.sub)&&c.sub>=0&&c.sub<=50;}
 function validAnswers(questions,answers){return Array.isArray(answers)&&answers.length===questions.length&&answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<questions[i].o.length);}
 function result(id,answers,entry){
  const details=libreQuestions[id].map((q,i)=>({question:q.q,selected:q.o[answers[i]],correct:q.o[q.a],ok:answers[i]===q.a,explanation:q.e}));
  const score=details.filter(x=>x.ok).length*5;
  return {preview:false,score,best:entry.best,attempts:entry.attempts,mastered:entry.best>=20,details};
 }
 async function request(path,options={}){
  // No network request; the former API interface now reads/writes local data.
  try{
   const url=new URL(path,'https://word-local.invalid'),method=options.method??'GET',form=new URLSearchParams(options.body||''),d=read();
   switch(url.pathname){
    case '/api/progression':return method==='GET'?response(groupState(d)):error('Méthode inconnue.',405);
    case '/api/preparation/terminer':{
     if(method!=='POST')return error('Méthode inconnue.',405);
     const m=prep.find(x=>x.id===form.get('module')),raw=form.get('step'),n=Number(raw);
     if(!m||raw===null||!/^\d+$/.test(raw)||!Number.isInteger(n)||n<0||n>=m.steps)return error('Étape inconnue.');
     const id=m.id+':'+n;if(!d.prepared.includes(id))d.prepared.push(id);write(d);
     return response({preview:false,preparation:groupState(d).preparation});
    }
    case '/api/progression/etape':{
     if(method!=='POST')return error('Méthode inconnue.',405);
     const c={id:form.get('activity'),mode:form.get('mode'),step:Number(form.get('step')),sub:Number(form.get('sub')),help:0};
     if(form.get('step')===null||form.get('sub')===null||!validCheckpoint(c))return error('Étape inconnue.');
     d.checkpoint=c;write(d);return response({ok:true,preview:false});
    }
    case '/api/progression/terminer':{
     if(method!=='POST')return error('Méthode inconnue.',405);
     const id=form.get('activity');if(!has(activity,id))return error('Activité inconnue.');
     if(!d.completed.includes(id))d.completed.push(id);write(d);return response(groupState(d));
    }
    case '/api/test':{
     if(!['GET','POST'].includes(method))return error('Méthode inconnue.',405);
     const id=method==='GET'?url.searchParams.get('group'):form.get('group');
     if(!has(libreQuestions,id))return error('Test introuvable.',404);
     const state=groupState(d),isPrep=has(prepNames,id),g=isPrep?{id,title:prepNames[id],unlocked:id==='preparation-depart'||state.preparation.finalUnlocked}:state.groups.find(x=>x.id===id);
     if(!g?.unlocked)return error(isPrep?'Termine d’abord les six modules.':'Termine d’abord les activités de ce groupe.',409);
     const questions=libreQuestions[id],old=d.scores[id];
     if(method==='GET')return response({preview:false,group:g,questions:questions.map(q=>({question:q.q,options:q.o,visuals:q.v||null})),lastResult:old&&validAnswers(questions,old.answers)?result(id,old.answers,old):null});
     let answers;try{answers=JSON.parse(form.get('answers'));}catch{}
     if(!validAnswers(questions,answers))return error('Réponds aux cinq questions.');
     const score=questions.filter((q,i)=>q.a===answers[i]).length*5;
     const entry={best:Math.max(old?.best??0,score),attempts:(old?.attempts??0)+1,answers};
     d.scores[id]=entry;write(d);return response(result(id,answers,entry));
    }
    default:return error('Action non disponible dans le parcours libre.',404);
   }
  }catch{return error('Le navigateur ne peut pas enregistrer ta progression. Vérifie que le stockage local est autorisé, puis réessaie.',503);}
 }
 function checkpoint(){try{const d=read(),c=d.checkpoint;return validCheckpoint(c)&&!d.completed.includes(c.id)?c:null;}catch{return null;}}
 function reset(){localStorage.removeItem(key);try{sessionStorage.removeItem(checkpointKey);}catch{}}
 return {request,checkpointKey,checkpoint,reset};
})();
