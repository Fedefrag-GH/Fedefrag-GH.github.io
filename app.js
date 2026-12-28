document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.category;
  document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===button);x.setAttribute('aria-pressed',x===button?'true':'false')});
  document.querySelectorAll('.project-card').forEach(x=>x.hidden=category!=='all'&&!x.dataset.filter.split(' ').includes(category));
}));
const dialog=document.querySelector('.lightbox');
if(dialog){
  const buttons=Array.from(document.querySelectorAll('.gallery-image'));
  let current=0, opener;
  const image=dialog.querySelector('img'), counter=dialog.querySelector('.lightbox-counter');
  function show(i){current=(i+buttons.length)%buttons.length;image.src=buttons[current].dataset.full;image.alt=buttons[current].querySelector('img').alt;counter.textContent=(current+1)+' / '+buttons.length}
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{opener=b;show(i);dialog.showModal()}));
  dialog.querySelector('.close-lightbox').addEventListener('click',()=>dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click',()=>show(current-1));
  dialog.querySelector('.lightbox-next').addEventListener('click',()=>show(current+1));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)});
  dialog.addEventListener('close',()=>opener?.focus());
}
document.querySelectorAll('.play-video').forEach(b=>b.addEventListener('click',()=>{
  const parent=b.closest('.video-player'),id=parent.dataset.youtube;
  const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1';iframe.title='Project video';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;parent.replaceChildren(iframe);
}));
