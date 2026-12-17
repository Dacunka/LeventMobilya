const years = document.querySelector('#years');
const total = Number(years.textContent);
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const start = performance.now();
  function tick(now) {
    const fraction = Math.min(1, Math.max(0, (now - start) / 900));
    years.textContent = Math.round(total * fraction);
    if (fraction < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});
observer.observe(years);
