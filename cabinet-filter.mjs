const filter = document.querySelector('.filter');
const list = document.querySelector('#requests');
const count = document.querySelector('#shown-count');
const empty = document.querySelector('.filter-empty');

if (filter && list && count && empty) {
  const cards = [...list.querySelectorAll('.request[data-status]')];
  const buttons = [...filter.querySelectorAll('button[data-filter]')];
  let selected = 'all';
  const refresh = () => {
    let shown = 0;
    for (const card of cards) {
      card.hidden = selected !== 'all' && card.dataset.status !== selected;
      if (!card.hidden) shown++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
    }
    count.textContent = `показано: ${shown}`;
    empty.hidden = selected === 'all' || shown !== 0;
  };
  if (cards.length) filter.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    refresh();
  }));
  list.addEventListener('cabinet:status-change', event => {
    const card = event.target.closest('.request');
    const focusedInside = card?.contains(document.activeElement);
    refresh();
    if (focusedInside && card.hidden) {
      buttons.find(button => button.dataset.filter === selected)?.focus();
    }
  });
}
