const hero = document.querySelector('.hero');
const slides = hero.querySelectorAll('.slide');
const controls = hero.querySelector('.controls');
const [previous, next, pause] = controls.querySelectorAll('button');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let timer;
let paused = motion.matches;
let hovering = false;
let touching = false;

function schedule() {
  clearTimeout(timer);
  if (!paused && !hovering && !touching && !document.hidden && !hero.querySelector(':focus-visible')) {
    timer = setTimeout(() => move(1), 5000);
  }
}

function move(step) {
  slides[index].hidden = true;
  index = (index + step + slides.length) % slides.length;
  slides[index].hidden = false;
  controls.querySelector('output').value = String(index + 1).padStart(2, '0');
  controls.querySelector('progress').value = index + 1;
  schedule();
}

function setPaused(value) {
  paused = value;
  pause.classList.toggle('paused', paused);
  pause.setAttribute('aria-label', paused ? 'Oynat' : 'Duraklat');
  schedule();
}

previous.onclick = () => move(-1);
next.onclick = () => move(1);
pause.onclick = () => setPaused(!paused);
motion.onchange = () => setPaused(motion.matches);
hero.onpointerenter = event => { hovering = event.pointerType === 'mouse'; schedule(); };
hero.onpointerleave = () => { hovering = false; schedule(); };
hero.ontouchstart = () => { touching = true; schedule(); };
hero.ontouchend = hero.ontouchcancel = () => { touching = false; schedule(); };
hero.addEventListener('focusin', schedule);
hero.addEventListener('focusout', () => setTimeout(schedule));
document.addEventListener('visibilitychange', schedule);
controls.hidden = false;
setPaused(paused);
