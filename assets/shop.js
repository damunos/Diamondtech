(() => {
  const catalog = document.querySelector('#catalog');
  const products = new Map([...catalog.querySelectorAll('.product')].map(row => [row.dataset.model, {
    row, name: row.querySelector('h4').textContent, brand: row.dataset.brand
  }]));
  const storageKey = 'diamond-equipment-quote-v1';
  const list = new Map();
  const search = document.querySelector('#catalog-search');
  const category = document.querySelector('#catalog-category');
  const selected = document.querySelector('#selected-products');
  const request = document.querySelector('#request-quote');
  const quickLink = document.querySelector('.mobile-quote');
  const update = document.querySelector('#shop-update');

  function validQuantity(value) {
    return Number.isInteger(value) && value >= 1 && value <= 999;
  }
  function loadList() {
    let pairs = [];
    try { pairs = JSON.parse(sessionStorage.getItem(storageKey) || '[]'); } catch {}
    const query = new URLSearchParams(location.search);
    if (query.has('item')) {
      pairs = query.getAll('item').map(entry => {
        const [model, quantity] = entry.split(':');
        return [model, Number(quantity)];
      });
    }
    if (!Array.isArray(pairs)) return;
    for (const pair of pairs) {
      if (Array.isArray(pair) && products.has(pair[0]) && validQuantity(pair[1])) list.set(pair[0], pair[1]);
    }
  }
  function saveList() {
    try { sessionStorage.setItem(storageKey, JSON.stringify([...list])); } catch {}
    const query = new URLSearchParams({ topic: 'Equipment quote' });
    let total = 0;
    for (const [model, quantity] of list) {
      query.append('item', model + ':' + quantity);
      total += quantity;
    }
    request.href = '/contact/?' + query;
    request.hidden = !list.size;
    document.querySelector('#empty-quote').hidden = Boolean(list.size);
    quickLink.textContent = 'Your quote (' + total + ')';
    quickLink.classList.toggle('has-items', total > 0);
    if (new URLSearchParams(location.search).has('item')) {
      history.replaceState(null, '', location.pathname + (list.size ? '?' + query : '') + location.hash);
    }
    for (const [model, product] of products) {
      const button = product.row.querySelector('.add-product');
      const quantity = list.get(model) || 0;
      button.textContent = quantity ? 'Add another (' + quantity + ')' : 'Add to quote';
      button.setAttribute('aria-label', 'Add ' + product.name + ' to quote' + (quantity ? ', ' + quantity + ' selected' : ''));
    }
  }
  function drawList() {
    selected.replaceChildren();
    for (const [model, quantity] of list) {
      const item = document.createElement('li');
      const name = document.createElement('strong');
      name.textContent = products.get(model).name;
      const code = document.createElement('code');
      code.textContent = model;
      const controls = document.createElement('div');
      controls.className = 'line-controls';
      const label = document.createElement('label');
      label.textContent = 'Qty ';
      const input = document.createElement('input');
      Object.assign(input, { type: 'number', min: '1', max: '999', step: '1', value: String(quantity) });
      input.setAttribute('aria-label', 'Quantity for ' + name.textContent);
      input.addEventListener('input', () => {
        const next = Number(input.value);
        if (validQuantity(next)) { list.set(model, next); saveList(); }
      });
      input.addEventListener('change', () => {
        const next = Number(input.value);
        if (!validQuantity(next)) {
          input.value = String(list.get(model));
          update.textContent = 'Choose a whole quantity from 1 to 999.';
          return;
        }
        list.set(model, next);
        saveList();
      });
      label.append(input);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'simple-link';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + name.textContent);
      remove.addEventListener('click', () => {
        list.delete(model);
        drawList();
        saveList();
        update.textContent = name.textContent + ' removed.';
        (selected.querySelector('button') || search).focus();
      });
      controls.append(label, remove);
      item.append(name, code, controls);
      selected.append(item);
    }
  }
  function filter() {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of catalog.querySelectorAll('.catalog-group')) {
      let visible = 0;
      for (const row of group.querySelectorAll('.product')) {
        const haystack = (row.firstElementChild.textContent + ' ' + group.dataset.group).toLowerCase();
        row.hidden = Boolean(category.value && group.dataset.group !== category.value) || !words.every(word => haystack.includes(word));
        if (!row.hidden) visible++;
      }
      group.hidden = !visible;
      count += visible;
    }
    document.querySelector('#catalog-count').textContent = count + (count === 1 ? ' product' : ' products');
    catalog.querySelector('.no-results').hidden = Boolean(count);
  }

  loadList();
  for (const [model, product] of products) {
    const button = product.row.querySelector('button');
    button.hidden = false;
    button.addEventListener('click', () => {
      const quantity = list.get(model) || 0;
      if (quantity >= 999) { update.textContent = 'The maximum quantity per model is 999.'; return; }
      list.set(model, quantity + 1);
      drawList();
      saveList();
      update.textContent = product.name + ' added. Quantity ' + (quantity + 1) + '.';
    });
  }
  document.querySelector('.catalog-controls').hidden = false;
  quickLink.hidden = false;
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  document.querySelector('#reset-search').addEventListener('click', () => { search.value = ''; category.value = ''; filter(); search.focus(); });
  drawList();
  saveList();
})();