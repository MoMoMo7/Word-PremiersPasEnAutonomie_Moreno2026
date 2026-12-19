'use strict';
document.querySelectorAll('[data-copy-code]').forEach(button=>{
 button.addEventListener('click',async()=>{
  const input=document.getElementById(button.dataset.copyCode);
  const status=button.parentElement.querySelector('[role="status"]');
  if(!input||!status)return;
  try{
   await navigator.clipboard.writeText(input.value);
   status.textContent=button.dataset.copyCode==='message-collegue'?'Message copié. Colle-le dans un courrier envoyé à l’adresse du collègue.':'Code copié. Conserve-le dans un endroit sûr.';
  }catch{
   input.focus();input.select();
   status.textContent=button.dataset.copyCode==='message-collegue'?'Message sélectionné. Utilise Ctrl + C pour le copier.':'Code sélectionné. Utilise Ctrl + C, ou copie-le avec ton téléphone.';
  }
 });
});
