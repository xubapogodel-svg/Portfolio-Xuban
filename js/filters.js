(() => {
  'use strict';
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project')];
  const grid = document.querySelector('.projects');
  const status = document.querySelector('#filter-status');
  const count = document.querySelector('.visible-count');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    const all = button.dataset.filter === 'Todos';
    let visible = 0;
    cards.forEach(el => {
      const wasHidden = el.hidden;
      el.hidden = !all && el.dataset.cat !== button.dataset.filter;
      if (el.hidden) observer?.unobserve(el);
      if (!el.hidden) {
        visible++;
        if (wasHidden) { el.classList.remove('entered'); observer?.observe(el); }
      }
    });
    grid?.classList.toggle('filtered', !all);
    if (status) status.textContent = `${visible} proyectos visibles`;
    if (count) count.textContent = `${String(visible).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
  }));
  const progress = document.querySelector('.reading-progress');
  let frame = false;
  const update = () => {
    if (!progress || reduced.matches) { frame = false; return; }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0})`;
    frame = false;
  };
  const request = () => { if (progress && !reduced.matches && !frame) {frame = true; requestAnimationFrame(update);} };
  if (progress) {
    window.addEventListener('scroll', request, {passive:true});
    window.addEventListener('resize', request, {passive:true});
    reduced.addEventListener?.('change', request);
    update();
  }
  if (!reduced.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      let cardIndex = 0;
      entries.sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top || a.boundingClientRect.left-b.boundingClientRect.left).forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.hidden) return;
          if (entry.target.classList.contains('project')) entry.target.style.setProperty('--card-delay', Math.min(cardIndex++ * 55, 165) + 'ms');
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.1});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  const hero = document.querySelector('.hero-copy');
  if (hero && !reduced.matches && !location.hash) {
    const start = () => {
      if (!document.documentElement.classList.contains('intro-active')) {
        hero.classList.add('motion-ready');
        watch.disconnect();
      }
    };
    const watch = new MutationObserver(start);
    watch.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
    requestAnimationFrame(start);
  }
})();
