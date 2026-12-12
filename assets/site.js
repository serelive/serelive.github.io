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
