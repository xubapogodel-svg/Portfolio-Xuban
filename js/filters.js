(() => {
  'use strict';
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project')];
  const grid = document.querySelector('.projects');
  const status = document.querySelector('#filter-status');
  const count = document.querySelector('.visible-count');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    const all = button.dataset.filter === 'Todos';
    let visible = 0;
    cards.forEach(el => {
      el.hidden = !all && el.dataset.cat !== button.dataset.filter;
      if (!el.hidden) { visible++; el.classList.remove('entered'); }
    });
    grid?.classList.toggle('filtered', !all);
    if (status) status.textContent = `${visible} proyectos visibles`;
    if (count) count.textContent = `${String(visible).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
  }));
  const progress = document.querySelector('.reading-progress');
  let frame = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0})`;
    frame = false;
  };
  const request = () => { if (!frame) {frame = true; requestAnimationFrame(update);} };
  window.addEventListener('scroll', request, {passive:true});
  window.addEventListener('resize', request, {passive:true});
  update();
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.1});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
})();
