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

// No button or hint until the kitten is ready to respond.
const study = document.querySelector('.study');
if (study) {
  const button = study.querySelector('button');
  const note = button.querySelector('span');
  const status = study.querySelector('[role="status"]');
  const sounds = ['purr…', 'mrrp!', 'meow!', '♡'];
  let count = 0;
  let timer;
  button.hidden = false;
  button.addEventListener('click', () => {
    clearTimeout(timer);
    study.classList.add('petted');
    note.textContent = sounds[count++ % sounds.length];
    status.textContent = 'The kitten smiles. ' + note.textContent;
    timer = setTimeout(() => {
      study.classList.remove('petted');
      note.textContent = 'pet me!';
      status.textContent = '';
    }, 2200);
  });
}
