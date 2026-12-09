document.addEventListener('click', e => {
 const el=e.target.closest('[data-confirm]'); if(el&&!confirm(el.dataset.confirm)) e.preventDefault();
 if(e.target.closest('[data-print]')) window.print();
 if(e.target.closest('[data-menu]')) document.querySelector('aside')?.classList.toggle('open');
});
document.addEventListener('contextmenu',e=>{if(document.body.classList.contains('population')&&e.target.closest('main'))e.preventDefault()});
document.addEventListener('keydown',e=>{if(document.body.classList.contains('population')&&(e.ctrlKey||e.metaKey)&&['p','s'].includes(e.key.toLowerCase()))e.preventDefault()});
