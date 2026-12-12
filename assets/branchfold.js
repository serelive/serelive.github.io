// Keep the checklist intact when a branch is folded, just as in Branchfold.
const example = document.querySelector('.task-example');
const markdown = example.querySelector('code');

function checklist(branch, indent = '') {
  return Array.from(branch.children, row => {
    const level = row.matches('summary') ? indent : indent + '  ';
    if (row.matches('details')) return checklist(row, level);
    const marker = row.querySelector('input:checked') ? '[x]' : '[ ]';
    return `${level}- ${marker} ${row.textContent.trim()}`;
  }).join('\n');
}

function updateExample() {
  markdown.textContent = checklist(example.querySelector('details'));
}

example.addEventListener('change', updateExample);
updateExample();
markdown.closest('section').hidden = false;
document.querySelector('#demo-hint').hidden = false;
