/* One-shot introductory wordmark. No external assets or tracking. */
(() => {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'xuban-intro-v1';
  if (motion.matches || document.hidden || location.hash || !('HTMLDialogElement' in window) || !HTMLDialogElement.prototype.showModal) return;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch { return; }
  const glyphs = ["M29.59 63 21.72 50.75 13.78 63H4.44L16.81 45.53L5.03 29.19H14.5L21.72 40.25L28.91 29.19H38.44L26.66 45.44L39.12 63Z","M47.22 29.19V48.16Q47.22 57.06 53.22 57.06Q56.41 57.06 58.36 54.33Q60.32 51.59 60.32 47.31V29.19H69.1V55.44Q69.1 59.75 69.35 63H60.97Q60.6 58.5 60.6 56.28H60.44Q58.69 60.12 55.99 61.88Q53.29 63.62 49.57 63.62Q44.19 63.62 41.32 60.33Q38.44 57.03 38.44 50.66V29.19Z","M104.92 45.97Q104.92 54.34 101.56 58.98Q98.2 63.62 91.95 63.62Q88.35 63.62 85.73 62.06Q83.1 60.5 81.7 57.56H81.63Q81.63 58.66 81.49 60.56Q81.35 62.47 81.2 63H72.67Q72.92 60.09 72.92 55.28V16.62H81.7V29.56L81.57 35.06H81.7Q84.67 28.56 92.51 28.56Q98.51 28.56 101.71 33.11Q104.92 37.66 104.92 45.97ZM95.76 45.97Q95.76 40.22 94.07 37.44Q92.38 34.66 88.85 34.66Q85.29 34.66 83.43 37.64Q81.57 40.62 81.57 46.25Q81.57 51.62 83.4 54.62Q85.23 57.62 88.79 57.62Q95.76 57.62 95.76 45.97Z","M114.7 63.62Q109.8 63.62 107.05 60.95Q104.3 58.28 104.3 53.44Q104.3 48.19 107.72 45.44Q111.14 42.69 117.64 42.62L124.92 42.5V40.78Q124.92 37.47 123.76 35.86Q122.61 34.25 119.98 34.25Q117.55 34.25 116.41 35.36Q115.26 36.47 114.98 39.03L105.83 38.59Q106.67 33.66 110.34 31.11Q114.01 28.56 120.36 28.56Q126.76 28.56 130.23 31.72Q133.7 34.88 133.7 40.69V53Q133.7 55.84 134.34 56.92Q134.98 58 136.48 58Q137.48 58 138.42 57.81V62.56Q137.64 62.75 137.01 62.91Q136.39 63.06 135.76 63.16Q135.14 63.25 134.44 63.31Q133.73 63.38 132.8 63.38Q129.48 63.38 127.91 61.75Q126.33 60.12 126.01 56.97H125.83Q122.14 63.62 114.7 63.62ZM124.92 47.34 120.42 47.41Q117.36 47.53 116.08 48.08Q114.8 48.62 114.12 49.75Q113.45 50.88 113.45 52.75Q113.45 55.16 114.56 56.33Q115.67 57.5 117.51 57.5Q119.58 57.5 121.28 56.38Q122.98 55.25 123.95 53.27Q124.92 51.28 124.92 49.06Z","M159.27 63V44.03Q159.27 35.12 153.24 35.12Q150.05 35.12 148.1 37.86Q146.14 40.59 146.14 44.88V63H137.36V36.75Q137.36 34.03 137.29 32.3Q137.21 30.56 137.11 29.19H145.49Q145.58 29.78 145.74 32.36Q145.89 34.94 145.89 35.91H146.02Q147.8 32.03 150.49 30.28Q153.18 28.53 156.89 28.53Q162.27 28.53 165.14 31.84Q168.02 35.16 168.02 41.53V63Z","M171.21 63V53.47H180.24V63Z"];
  const dialog = document.createElement('dialog');
  dialog.className = 'wordmark-intro';
  const lang=document.documentElement.lang;const labels=({eu:['Xubanen portfolioaren aurkezpena','Saltatu sarrera'],en:["Introduction to Xuban's portfolio",'Skip intro']})[lang]||['Presentación del portfolio de Xuban','Saltar intro'];dialog.setAttribute('aria-label',labels[0]);
  const paths = glyphs.map((d,i) => `<path d="${d}" pathLength="1" class="${i===5?'intro-dot':''}" style="--i:${i}"/>`).join('');
  dialog.innerHTML = `<svg class="intro-mark" viewBox="0 6 185 70" role="img" aria-label="xuban."><g class="intro-outline">${paths}</g><g class="intro-solid">${paths}</g></svg><button class="intro-skip" type="button" autofocus>${labels[1]} <span aria-hidden="true">↗</span></button>`;
  const lastFocus = document.activeElement;
  let timeout;
  function close() {
    clearTimeout(timeout);
    motion.removeEventListener('change', onMotion);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', close);
    if (dialog.open) dialog.close();
    dialog.remove();
    document.documentElement.classList.remove('intro-active');
    if(lastFocus && lastFocus !== document.body && lastFocus.isConnected) lastFocus.focus({preventScroll:true});
  }
  function onMotion(e) { if(e.matches) close(); }
  function onVisibility() { if(document.hidden) close(); }
  dialog.querySelector('button').addEventListener('click', close);
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  document.body.append(dialog);
  try { dialog.showModal(); } catch { close(); return; }
  document.documentElement.classList.add('intro-active');
  motion.addEventListener('change', onMotion);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', close);
  timeout = setTimeout(close, 1750);
})();
