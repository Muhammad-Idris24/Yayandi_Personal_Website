(() => {
  const area = document.querySelector('[data-article-filter]');
  if (!area) return;
  const buttons = Array.from(area.querySelectorAll('button[data-filter]'));
  const search = area.querySelector('input');
  const cards = Array.from(document.querySelectorAll('[data-article]'));
  const status = document.querySelector('[data-result-count]');
  let active = 'All';
  function update() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      const visible = (active === 'All' || card.dataset.category === active) &&
        (card.textContent.toLowerCase().includes(query));
      card.hidden = !visible;
      if (visible) count += 1;
    }
    status.textContent = count === 0 ? 'No matching articles. Try another search.' : count + (count === 1 ? ' article' : ' articles');
  }
  buttons.forEach(btn => btn.addEventListener('click', () => {
    active = btn.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    update();
  }));
  search.addEventListener('input', update);
  area.hidden = false;
  status.hidden = false;
  update();
})();
