// Ролик играет, только пока он на экране, и слушается системной настройки «Уменьшение движения».
for (const box of document.querySelectorAll('.phone[data-clip]')) {
  const video = box.querySelector('video'), button = box.querySelector('button');
  let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sync = () => { button.textContent = wanted ? button.dataset.pause : button.dataset.play; };
  button.hidden = false;
  sync();
  button.addEventListener('click', () => { wanted = !wanted; sync(); wanted ? video.play() : video.pause(); });
  new IntersectionObserver(([e]) => { e.isIntersecting && wanted ? video.play().catch(() => {}) : video.pause(); }, { threshold: 0.3 }).observe(video);
}
