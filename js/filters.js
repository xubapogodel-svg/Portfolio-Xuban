(() => {
  'use strict';
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project')];
  const grid = document.querySelector('.projects');
  const status = document.querySelector('#filter-status');
  const count = document.querySelector('.visible-count');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  const revealCard = el => {
    el.classList.add('entered');
    el.classList.remove('card-pending');
    observer?.unobserve(el);
  };
  const observeReveal = el => {
    if (!observer || el.hidden || el.classList.contains('entered')) return;
    if (el.classList.contains('project')) {
      el.classList.add('card-reveal-ready');
      if (el.getBoundingClientRect().top < window.innerHeight || el.contains(document.activeElement)) {
        revealCard(el);
        return;
      }
      el.classList.add('card-pending');
    }
    observer.observe(el);
  };
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    const all = button.dataset.filter === 'Todos';
    let visible = 0;
    cards.forEach(el => {
      el.hidden = !all && el.dataset.cat !== button.dataset.filter;
      if (el.hidden) observer?.unobserve(el);
      if (!el.hidden) {
        visible++;
      }
    });
    grid?.classList.toggle('filtered', !all);
    cards.filter(el => !el.hidden).forEach(observeReveal);
    if (status) status.textContent = `${visible} ${{es:'proyectos visibles',eu:'proiektu ikusgai',en:'projects visible'}[document.documentElement.lang]||'proyectos visibles'}`;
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
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.hidden) revealCard(entry.target);
      });
    }, {threshold:0.1});
    document.querySelectorAll('.reveal').forEach(observeReveal);
    cards.forEach(el => el.addEventListener('focusin', () => revealCard(el)));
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
