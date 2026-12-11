/* Progressive image viewer. Existing image links remain usable without JavaScript. */
(() => {
 'use strict';
 if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
 const links = Array.from(document.querySelectorAll('a[data-image-viewer]'));
 if (!links.length) return;
 const dialog = document.createElement('dialog');
 dialog.className = 'image-viewer';
 dialog.setAttribute('aria-label','Visor de imágenes del proyecto');
 dialog.innerHTML = '<div class="viewer-toolbar"><span class="viewer-count"></span><button type="button" class="viewer-close" aria-label="Cerrar visor" autofocus>Cerrar ×</button></div><div class="viewer-stage"><button type="button" class="viewer-prev" aria-label="Imagen anterior">←</button><img alt=""><button type="button" class="viewer-next" aria-label="Imagen siguiente">→</button></div><div class="viewer-footer"><p class="viewer-caption" aria-live="polite" aria-atomic="true"></p><a class="viewer-original" target="_blank" rel="noopener noreferrer">Abrir original ↗</a></div>';
 // The original-image link must have a valid destination even before the viewer opens.
 dialog.querySelector('.viewer-original').href=links[0].href;
 const lang=document.documentElement.lang;const labels=({eu:['Proiektuaren irudi-ikuslea','Itxi ikuslea','Itxi ×','Aurreko irudia','Hurrengo irudia','Ireki jatorrizkoa ↗'],en:['Project image viewer','Close viewer','Close ×','Previous image','Next image','Open original ↗']})[lang];if(labels){dialog.setAttribute('aria-label',labels[0]);const c=dialog.querySelector('.viewer-close');c.setAttribute('aria-label',labels[1]);c.textContent=labels[2];dialog.querySelector('.viewer-prev').setAttribute('aria-label',labels[3]);dialog.querySelector('.viewer-next').setAttribute('aria-label',labels[4]);dialog.querySelector('.viewer-original').textContent=labels[5];}
 document.body.append(dialog);
 const img=dialog.querySelector('img'), prev=dialog.querySelector('.viewer-prev'), next=dialog.querySelector('.viewer-next'), close=dialog.querySelector('.viewer-close');
 let index=0, opener=null, previousOverflow='';
 const render=()=>{
  const link=links[index], source=link.querySelector('img');
  img.src=link.href;
  img.alt=source.alt;
  dialog.querySelector('.viewer-caption').textContent=link.closest('figure')?.querySelector('figcaption')?.textContent || source.alt;
  dialog.querySelector('.viewer-count').textContent=(index+1)+' / '+links.length;
  dialog.querySelector('.viewer-original').href=link.href;
  const focused=document.activeElement;
  prev.disabled=index===0;
  next.disabled=index===links.length-1;
  if ((focused===prev && prev.disabled) || (focused===next && next.disabled)) close.focus();
 };
 const move=direction=>{const target=index+direction;if(target>=0 && target<links.length){index=target;render();}};
 links.forEach((link,i)=>link.addEventListener('click',event=>{
  if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0) return;
  event.preventDefault();
  index=i; opener=link; previousOverflow=document.documentElement.style.overflow;
  render();
  try{dialog.showModal();document.documentElement.style.overflow='hidden';close.focus();}catch{location.href=link.href;}
 }));
 prev.addEventListener('click',()=>move(-1));
 next.addEventListener('click',()=>move(1));
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}
 });
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{document.documentElement.style.overflow=previousOverflow;img.removeAttribute('src');opener?.focus({preventScroll:true});});
})();
