'use strict';
const controls = document.querySelector('#play-controls');
const slot = document.querySelector('#stamp-slot');
const status = document.querySelector('#status');
const placeholder = slot.cloneNode(true);
const stamps = { coffee: 'Coffee', flower: 'Flower', treat: 'Treat' };
controls.hidden = false;
controls.addEventListener('change', (event) => {
  if (event.target.name === 'stamp') status.textContent = `${stamps[event.target.value]} selected. Activate Place stamp to add it.`;
});
document.querySelector('#place').addEventListener('click', () => {
  const choice = document.querySelector('input[name="stamp"]:checked').value;
  const stamp = document.createElement('div');
  stamp.className = 'placed-stamp';
  const art = document.createElement('img');
  art.src = `assets/${choice}.svg`;
  art.alt = '';
  const label = document.createElement('small');
  label.textContent = stamps[choice];
  stamp.append(art, label);
  slot.replaceChildren(stamp);
  status.textContent = `${stamps[choice]} stamp placed in your journal.`;
});
document.querySelector('#reset').addEventListener('click', () => {
  slot.replaceChildren(...Array.from(placeholder.childNodes, node => node.cloneNode(true)));
  document.querySelector('input[value="coffee"]').checked = true;
  status.textContent = 'Journal reset. Coffee selected. Your stamp slot is empty.';
});
