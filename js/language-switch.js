/* Accessible language disclosure: hover, click, touch and keyboard. */
document.querySelectorAll('.language-switch').forEach(function(nav){
  const button=nav.querySelector('.language-trigger');
  const panel=nav.querySelector('.language-options');
  if(!button||!panel)return;
  let pinned=false;
  const isOpen=()=>nav.hasAttribute('data-open');
  function open(){panel.inert=false;nav.setAttribute('data-open','');button.setAttribute('aria-expanded','true');}
  function close(restoreFocus=false){pinned=false;if(restoreFocus)button.focus();panel.inert=true;nav.removeAttribute('data-open');button.setAttribute('aria-expanded','false');}
  panel.inert=true;
  button.hidden=false;
  nav.setAttribute('data-enhanced','');
  nav.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover: hover)').matches)open();});
  nav.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pinned&&!panel.contains(document.activeElement))close();});
  button.addEventListener('click',e=>{
    if(pinned||(e.detail===0&&isOpen())){close();return;}
    pinned=true;open();
  });
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){e.preventDefault();close(true);}});
  nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))close();});
  document.addEventListener('pointerdown',e=>{if(isOpen()&&!nav.contains(e.target))close();});
});
