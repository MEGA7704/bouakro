document.addEventListener('click',e=>{
 const el=e.target.closest('[data-confirm]');if(el&&!confirm(el.dataset.confirm)){e.preventDefault();return}
 if(e.target.closest('[data-print]'))window.print();
 const toggle=e.target.closest('[data-menu]');
 if(toggle){
  const shell=document.querySelector('.shell'),side=shell?.querySelector('aside');
  if(!shell||!side)return;
  if(window.matchMedia('(max-width:780px)').matches){shell.classList.remove('menu-hidden');side.classList.toggle('open');toggle.setAttribute('aria-expanded',side.classList.contains('open'))}
  else{side.classList.remove('open');shell.classList.toggle('menu-hidden');toggle.setAttribute('aria-expanded',!shell.classList.contains('menu-hidden'))}
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){document.querySelector('aside')?.classList.remove('open')}
 if(document.body.classList.contains('population')&&(e.ctrlKey||e.metaKey)&&['p','s'].includes(e.key.toLowerCase()))e.preventDefault();
});
document.addEventListener('contextmenu',e=>{if(document.body.classList.contains('population')&&e.target.closest('main'))e.preventDefault()});
document.addEventListener('click',e=>{
 const toggle=e.target.closest('[data-password-toggle]');
 if(!toggle)return;
 const input=document.getElementById(toggle.dataset.passwordToggle);
 if(!input)return;
 const visible=input.type==='password';
 input.type=visible?'text':'password';
 toggle.textContent=visible?'Masquer':'Afficher';
 toggle.setAttribute('aria-pressed',String(visible));
});
let familyZoom=1;
document.addEventListener('click',e=>{
 const zoom=e.target.closest('[data-tree-zoom]');
 if(zoom){familyZoom=Math.max(.6,Math.min(1.6,familyZoom+Number(zoom.dataset.treeZoom)));document.querySelectorAll('[data-tree]').forEach(el=>el.firstElementChild.style.fontSize=(familyZoom*100)+'%')}
 if(e.target.closest('[data-tree-expand]'))document.querySelectorAll('[data-tree] details').forEach(el=>el.open=true);
});

// Announce the selected documents without exposing file contents to any service.
document.addEventListener('change',e=>{
 const input=e.target.closest('[data-record-files]');
 if(!input)return;
 const status=input.closest('.record-upload')?.querySelector('[data-file-selection]');
 if(!status)return;
 const files=Array.from(input.files||[]),bytes=files.reduce((n,f)=>n+f.size,0);
 status.textContent=files.length?files.length+' fichier(s) · '+(bytes/1024/1024).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Mo — '+files.map(f=>f.name).join(', '):'Aucun fichier sélectionné.';
 const invalid=files.length>10||bytes>10*1024*1024;
 input.setCustomValidity(invalid?'Sélectionnez au maximum 10 fichiers et 10 Mo au total.':'');
 if(invalid)status.textContent+=' — Limite dépassée.';
});

// Filter the member and relation lists locally, without changing stored IDs.
for(const form of document.querySelectorAll('.member-relation-form')){
 const category=form.elements.category,kind=form.querySelector('[data-relation-type]'),search=form.querySelector('[data-member-filter]'),member=form.querySelector('[data-member-select]');
 const groups=Array.from(kind.querySelectorAll('optgroup')).map(el=>el.cloneNode(true));
 const options=Array.from(member.options).slice(1).map(el=>el.cloneNode(true));
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 category.addEventListener('change',()=>{
  const prior=kind.value;kind.replaceChildren(new Option('Choisir un lien',''),...groups.filter(g=>!category.value||g.dataset.category===category.value).map(g=>g.cloneNode(true)));
  if(Array.from(kind.options).some(o=>o.value===prior))kind.value=prior;
 });
 search.addEventListener('input',()=>{
  const prior=member.value,q=normalize(search.value.trim());
  member.replaceChildren(new Option('Sélectionner un membre',''),...options.filter(o=>normalize(o.textContent).includes(q)).map(o=>o.cloneNode(true)));
  if(Array.from(member.options).some(o=>o.value===prior))member.value=prior;
 });
}

document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-census-decision]');if(!btn)return;
 btn.closest('form')?.querySelectorAll('select[name^="decision_"]').forEach(s=>{s.value=btn.dataset.censusDecision});
});

// Dynamic public census controls; the server independently checks all conditions.
for(const f of document.querySelectorAll('.census-form form')){
 const conditional=()=>{
  for(const box of f.querySelectorAll('[data-census-condition]')){
   const actual=f.elements[box.dataset.censusCondition]?.value||'',expected=box.dataset.censusValue;
   const show=expected.startsWith('!')?!!actual&&actual!==expected.slice(1):actual===expected;
   box.hidden=!show;
   for(const control of box.querySelectorAll('input,select,textarea')){control.disabled=!show;if(!show&&control.type==='file')control.value='';}
  }
 };
 const fileStatus=()=>{
  const inputs=[...f.querySelectorAll('[data-census-file]')],files=inputs.filter(x=>!x.disabled).flatMap(x=>[...(x.files||[])]);
  const status=f.querySelector('[data-census-file-status]'),tooMany=files.length>10;
  for(const input of inputs){const oversize=[...(input.files||[])].some(x=>x.size>5*1024*1024);input.setCustomValidity(input.disabled?'':oversize?'Maximum 5 Mo par fichier.':tooMany&&input.files?.length?'Maximum 10 fichiers au total.':'');}
  if(status)status.textContent=files.length+' / 10 fichiers sélectionnés · 5 Mo maximum par fichier.'+(tooMany?' Limite dépassée.':'');
 };
 f.addEventListener('change',()=>{conditional();fileStatus();});conditional();fileStatus();
 f.addEventListener('click',e=>{
  const add=e.target.closest('[data-census-add]'),remove=e.target.closest('[data-census-remove]');
  if(add){const group=add.closest('[data-census-relations]'),rows=group.querySelector('[data-census-rows]');if(rows.children.length>=100)return;rows.append(group.querySelector('template').content.cloneNode(true));rows.lastElementChild.querySelector('input').focus();}
  if(remove){const row=remove.closest('[data-census-relation-row]'),rows=row.parentElement;if(rows.children.length>1)row.remove();else row.querySelectorAll('input').forEach(x=>x.value='');}
 });
}

// Mise en forme de l'article historique : le serveur convertit ces balises
// textuelles en HTML sûr, sans exécuter de code saisi dans l'éditeur.
for(const toolbar of document.querySelectorAll('.history-editor-toolbar')){
 const body=toolbar.parentElement.querySelector('textarea');
 toolbar.addEventListener('click',e=>{
  const button=e.target.closest('[data-history-format]');if(!button)return;
  const start=body.selectionStart,end=body.selectionEnd,selected=body.value.slice(start,end);
  let insert=selected;
  if(button.dataset.historyFormat==='bold')insert='**'+(selected||'Texte en gras')+'**';
  if(button.dataset.historyFormat==='heading')insert=(start&&body.value[start-1]!=='\n'?'\n':'')+'### '+(selected||'Sous-titre')+'\n';
  if(button.dataset.historyFormat==='list')insert=(start&&body.value[start-1]!=='\n'?'\n':'')+(selected||'Élément de liste').split('\n').map(x=>'- '+x).join('\n')+'\n';
  body.setRangeText(insert,start,end,'select');body.focus();
 });
}
for(const editor of document.querySelectorAll('.history-editor form')){
 editor.addEventListener('invalid',e=>{const section=e.target.closest('.history-editor-section');if(section)section.open=true;},true);
}

// Modifier une permission personnelle désactive l'héritage des règles générales.
for(const inherit of document.querySelectorAll('input[name="inherit"]')){
 const f=inherit.closest('form');if(!f)continue;
 f.addEventListener('change',e=>{if(e.target.name==='permission')inherit.checked=false;});
}

// V1.4.2 : dialogue de connexion natif. Les liens restent utilisables sans JS.
{
 const dialog=document.getElementById('login-dialog');
 if(dialog){
  let opener=null;
  const tabs=[...dialog.querySelectorAll('[data-login-tab]')];
  const activate=(mode,focus=false)=>{
   for(const tab of tabs){
    const selected=tab.dataset.loginTab===mode;
    tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected;
    if(selected&&focus)tab.focus();
   }
  };
  const open=()=>{
   if(dialog.open)return;
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
   document.body.classList.add('login-modal-open');
   (tabs.find(t=>t.getAttribute('aria-selected')==='true')||tabs[0])?.focus();
  };
  const finish=()=>{
   for(const toggle of dialog.querySelectorAll('[data-password-toggle]')){const input=document.getElementById(toggle.dataset.passwordToggle);if(input){input.type='password';input.value='';toggle.textContent='Afficher';toggle.setAttribute('aria-pressed','false');}}
   const otp=dialog.querySelector('[name=otp]');if(otp)otp.value='';
   document.body.classList.remove('login-modal-open');
   const url=new URL(location.href);
   if(url.searchParams.has('connexion')||url.searchParams.has('retour')){
    url.searchParams.delete('connexion');url.searchParams.delete('retour');
    history.replaceState(null,'',url.pathname+url.search+url.hash);
   }
   (opener||document.querySelector('[data-login-open]'))?.focus();
  };
  const close=()=>{
   if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');finish();}
  };
  for(const trigger of document.querySelectorAll('[data-login-open]'))trigger.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();opener=trigger;activate('population');open();
  });
  for(const tab of tabs)tab.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();activate(tab.dataset.loginTab,true);
  });
  dialog.querySelector('[data-login-close]').addEventListener('click',e=>{e.preventDefault();close();});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
  dialog.addEventListener('keydown',e=>{
   const tab=e.target.closest('[data-login-tab]');
   if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault();let index=tabs.indexOf(tab);index=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;activate(tabs[index].dataset.loginTab,true);
   }
   if(e.key==='Escape'&&typeof dialog.close!=='function')close();
  });
  dialog.addEventListener('close',finish);
  if(dialog.hasAttribute('data-login-auto')){dialog.removeAttribute('open');open();}
 }
}
