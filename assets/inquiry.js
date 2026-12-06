---
layout: null
---
(() => {
  const form = document.querySelector('#inquiry-form');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const topic = form.querySelector('#inquiry-topic');
  const message = form.querySelector('#inquiry-message');
  const equipment = {{ site.data.equipment | jsonify }};
  const models = new Map(equipment.map(item => [item.model, item]));
  const requested = new Map();
  const edit = new URLSearchParams();
  for (const entry of params.getAll('item')) {
    const [model, rawQuantity] = entry.split(':');
    const quantity = Number(rawQuantity);
    if (models.has(model) && Number.isInteger(quantity) && quantity >= 1 && quantity <= 999) requested.set(model, quantity);
  }
  form.querySelector('#topic-field').hidden = false;
  const initialTopic = params.get('topic');
  if ([...topic.options].some(option => option.value === initialTopic)) topic.value = initialTopic;
  const lines = [];
  if (requested.size) {
    topic.value = 'Equipment quote';
    topic.disabled = true;
    for (const [model, quantity] of requested) {
      const product = models.get(model);
      const line = quantity + ' × ' + product.brand + ' ' + product.name + ' (' + model + ')';
      lines.push(line);
      const li = document.createElement('li');
      li.textContent = line;
      form.querySelector('#quote-lines').append(li);
      edit.append('item', model + ':' + quantity);
    }
    const summary = form.querySelector('#quote-summary');
    summary.hidden = false;
    summary.querySelector('a').href = '/shop/?' + edit + '#quote';
    form.querySelector('#message-label').textContent = 'Project notes (optional)';
    form.querySelector('[type="submit"]').textContent = 'Send quote request';
    message.required = false;
  }
  form.addEventListener('formdata', event => {
    const sections = ['Topic: ' + topic.value];
    if (lines.length) sections.push('Requested equipment:\n' + lines.join('\n'));
    if (message.value.trim()) sections.push(message.value.trim());
    event.formData.set('Description', sections.join('\n\n'));
  });
})();