document.querySelectorAll('.request').forEach((card) => {
  const form = card.querySelector('form');
  const select = form.elements.status;
  const badge = card.querySelector('.badge');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    badge.textContent = select.selectedOptions[0].textContent;
    card.dataset.status = select.value;
    card.dispatchEvent(new CustomEvent('cabinet:status-change', { bubbles: true }));
  });
});
