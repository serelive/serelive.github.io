const interests = document.querySelector('.interests');
const closeMenu = () => { interests.open = false; };

// Keep the original homepage fragment useful for bookmarked links.
function showInterests() {
  if (location.hash === '#interests') interests.open = true;
}
showInterests();
window.addEventListener('hashchange', showInterests);

document.addEventListener('click', event => {
  if (!interests.contains(event.target)) closeMenu();
});
interests.addEventListener('focusout', event => {
  if (event.relatedTarget && !interests.contains(event.relatedTarget)) closeMenu();
});
interests.addEventListener('keydown', event => {
  if (event.key === 'Escape' && interests.open) {
    closeMenu();
    interests.querySelector('summary').focus();
  }
});

const theme = document.querySelector('.theme');
function setDarkMode(enabled) {
  document.documentElement.classList.toggle('dark', enabled);
  theme.setAttribute('aria-pressed', String(enabled));
}

try {
  setDarkMode(localStorage.getItem('theme') === 'dark');
} catch {
  // Browsers may block storage. The switch still works on this page.
}
theme.hidden = false;
theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setDarkMode(dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Use the selection for this visit only.
  }
});

// A small scrolling firing-rate plot. All five populations receive the same
// synthetic drive, with different gains, delays and response times.
function animateMark(brand) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const step = 1 / 30;
  const samplesPerUnit = 4;
  const windowSize = 52 * samplesPerUnit;
  const startTime = 3.3;
  const traces = Array.from(brand.querySelectorAll('path'), path => ({
    path, original: path.getAttribute('d'), rate: 0, history: []
  }));
  // Fill the visible window plus two seconds for the initial rates to settle.
  let time = startTime - windowSize * step - 2;
  let frame;
  let previous = 0;
  let visible = false;

  function advance() {
    time += step;
    traces.forEach((trace, i) => {
      const t = time - .08 * i;
      const drive = Math.cos(1.24 * t + .32 * Math.sin(.91 * t))
        + .21 * Math.cos(2.72 * t + .3) + .16 * Math.sin(.53 * t);
      const target = 1 / (1 + Math.exp(-2.65 * (drive - .33)));
      const tau = .2 + .04 * i;
      trace.rate += (target - trace.rate) * step / tau;

      const baseline = 34.5 - 2.3 * i + 1.15 * Math.sin(1.6 * time + .65 * i);
      trace.history.push(baseline - (32 - 5.85 * i) * trace.rate);
      if (trace.history.length > windowSize + 1) trace.history.shift();
    });
  }

  function draw(now) {
    // Keep the simulation independent of the display refresh rate.
    const interval = step * 1000;
    if (!previous) previous = now;
    const ticks = Math.floor((now - previous) / interval);
    if (ticks > 0) {
      previous += ticks * interval;
      for (let i = 0; i < Math.min(ticks, 4); i++) advance();
      for (const {path, history} of traces) {
        let d = '';
        for (let j = 0; j <= windowSize; j += samplesPerUnit) {
          d += (j ? 'L' : 'M') + (2 + j / samplesPerUnit) + ' ' + history[j].toFixed(2);
        }
        path.setAttribute('d', d);
      }
    }
    frame = requestAnimationFrame(draw);
  }

  function update() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!motion.matches) {
      for (const {path, original} of traces) path.setAttribute('d', original);
    } else if (visible && !document.hidden && !brand.matches(':hover, :focus-visible')) {
      while (time < startTime) advance();
      frame = requestAnimationFrame(draw);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(brand);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  for (const event of ['mouseenter', 'mouseleave', 'focus', 'blur']) {
    brand.addEventListener(event, update);
  }
}

animateMark(document.querySelector('.brand'));
