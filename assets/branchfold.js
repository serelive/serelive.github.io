const example = document.querySelector('.task-example');
const tree = example.querySelector('.task-tree');
const markdown = example.querySelector('code');
const day = example.querySelector('select');
const rehearsal = example.querySelector('#rehearsal');

// The checklist includes folded tasks and leaves out optional date metadata.
function checklist(branch, indent = '') {
  return Array.from(branch.children, row => {
    const level = row.matches('summary') ? indent : indent + '  ';
    if (row.matches('details')) return checklist(row, level);
    const marker = row.querySelector('input:checked') ? '[x]' : '[ ]';
    return `${level}- ${marker} ${row.firstElementChild.textContent.trim()}`;
  }).join('\n');
}

function updateExample() {
  rehearsal.style.setProperty('--start', day.value);
  rehearsal.setAttribute('aria-label', day.selectedOptions[0].textContent);
  markdown.textContent = checklist(tree);
}

example.addEventListener('change', event => {
  if (event.target === day) tree.open = true;
  updateExample();
});
window.addEventListener('pageshow', updateExample);
updateExample();
markdown.closest('details').hidden = false;
day.closest('label').hidden = false;
document.querySelector('#demo-hint').hidden = false;
