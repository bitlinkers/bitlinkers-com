// Configure data-endpoint only with an approved public HTTPS handler.
// POST JSON: name, email, service, message. Require 2xx JSON { accepted: true }.
// Never place tokens, signed workflow URLs or mailbox credentials in this site.
const form = document.querySelector('#request');
const fields = [...form.querySelectorAll('input,select,textarea')];
const button = form.querySelector('button');
const panel = form.querySelector('fieldset');
const result = document.querySelector('#result');
const notice = document.querySelector('#notice');
const service = form.elements.service;
const topic = new URLSearchParams(location.search).get('service');
if ([...service.options].some(o => o.value === topic)) service.value = topic;
const endpoint = form.dataset.endpoint.trim();
const ready = /^https:\/\//i.test(endpoint);
const prompts = {
  name: 'Enter your name.',
  email: 'Enter a valid email address, such as name@example.com.',
  service: 'Choose a service or select Other / not sure.',
  message: 'Tell us what you need help with.'
};
function validate(field) {
  const valid = Boolean(field.value.trim()) && field.validity.valid;
  document.getElementById(field.id + '-error').textContent = valid ? '' : prompts[field.id];
  field.setAttribute('aria-invalid', String(!valid));
  return valid;
}
for (const field of fields) {
  field.addEventListener('blur', () => validate(field));
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  });
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!ready || panel.disabled) return;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const data = Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
  panel.disabled = true;
  button.textContent = 'Sending…';
  result.classList.remove('error');
  result.textContent = '';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
      signal: controller.signal, body: JSON.stringify(data)
    });
    if (!response.ok || (await response.json()).accepted !== true) throw Error();
    form.reset();
    panel.hidden = true;
    result.textContent = 'Thanks, we received your message. We’ll reply by email.';
  } catch {
    panel.disabled = false;
    button.textContent = 'Send message';
    result.classList.add('error');
    result.textContent = 'We couldn’t confirm delivery. Your message is still here. Please try again or email info@bitlinkers.com.';
  } finally {
    clearTimeout(timer);
    result.focus();
  }
});
if (ready) {
  notice.textContent = '';
  panel.disabled = false;
}
