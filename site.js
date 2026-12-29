const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
function setOpen(open) {
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
}
toggle.onclick = () => setOpen(!menu.classList.contains('open'));
menu.onclick = () => setOpen(false);
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && menu.classList.contains('open')) { setOpen(false); toggle.focus(); }
});
function highlight(){
  const links = [...menu.querySelectorAll('a')];
  const current = links.find(a=>a.hash && a.hash===location.hash) || links.find(a=>!a.hash && a.pathname===location.pathname);
  if(current) links.forEach(a=> a===current ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
}
highlight();
window.addEventListener('hashchange',highlight);
const filters=document.querySelectorAll('.filters button');
filters.forEach(btn=>btn.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===btn));
  document.querySelectorAll('article').forEach(a=>a.hidden=btn.textContent!=='All' && a.id!==btn.textContent);
});
const dialog=document.querySelector('dialog');
if(dialog){
  dialog.querySelector('button').onclick=()=>dialog.close();
  document.querySelectorAll('.print').forEach(btn=>btn.onclick=()=>{
    const photo = btn.querySelector('img');
    const preview = dialog.querySelector('img');
    preview.src = photo.src;
    preview.alt = photo.alt;
    dialog.querySelector('#preview-title').textContent = btn.querySelector('span').textContent;
    dialog.showModal();
  });
}
