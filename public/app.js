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

// One source of age: the date of birth whenever supplied.
for(const f of document.querySelectorAll('.census-form form')){
 const birth=f.querySelector('[name="birth"]'), estimate=f.querySelector('[data-census-age]'), label=f.querySelector('[data-census-age-label]');
 if(!birth||!estimate||!label)continue;
 const updateAge=()=>{
  if(birth.value){
   const b=new Date(birth.value+'T00:00:00Z'),now=new Date();
   let years=now.getUTCFullYear()-b.getUTCFullYear();
   if(now.toISOString().slice(5,10)<birth.value.slice(5,10))years--;
   estimate.disabled=true;estimate.value=years>=0&&Number.isFinite(years)?String(years):'';
   label.textContent='Âge calculé automatiquement à partir de la date de naissance.';
  }else{
   if(estimate.disabled)estimate.value='';
   estimate.disabled=false;
   label.textContent='Indiquez l’âge estimé si la date de naissance est inconnue.';
  }
 };
 birth.addEventListener('input',updateAge);updateAge();
}
