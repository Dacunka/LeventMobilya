const showcase = document.querySelector('.showcase');
const slides = showcase.querySelectorAll('.slide');
const controls = showcase.querySelector('.controls');
const [previous, next] = controls.querySelectorAll('button');
const position = showcase.querySelector('.position');
let index = 0;

function move(step) {
  slides[index].hidden = true;
  index = (index + step + slides.length) % slides.length;
  slides[index].hidden = false;
  position.querySelector('output').value = String(index + 1).padStart(2, '0');
}

previous.onclick = () => move(-1);
next.onclick = () => move(1);
showcase.onkeydown = event => {
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
};
let start;
showcase.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
showcase.addEventListener('touchend', event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
  start = null;
}, {passive: true});
controls.hidden = position.hidden = false;
