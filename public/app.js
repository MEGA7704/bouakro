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
