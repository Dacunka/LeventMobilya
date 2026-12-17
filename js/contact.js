const form = document.querySelector('form');
const message = form.elements.message;
message.oninput = () => message.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  if (!message.value.trim()) {
    message.setCustomValidity('Lütfen mesajınızı yazın.');
    message.reportValidity();
    return;
  }
  const {customer, topic} = form.elements;
  const draft = new URL(form.action);
  draft.searchParams.set('text', [
    'Merhaba, ben ' + customer.value.trim() + '.',
    'Konu: ' + topic.value,
    message.value.trim()
  ].join('\n'));
  location.assign(draft);
};
form.hidden = false;
