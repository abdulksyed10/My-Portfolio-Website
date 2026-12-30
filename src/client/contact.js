const $ = (id) => document.getElementById(id);
const checks = [
  ['fn', (value) => value, 'Add your name.'],
  ['fe', (value) => /^\S+@\S+\.\S+$/.test(value), 'Add an email address like you@example.com.'],
  ['fm', (value) => value, 'Write a message.'],
];
let sending = false;

$('form').onsubmit = async (event) => {
  event.preventDefault();
  if (sending) return;
  let first;
  for (const [id, valid, text] of checks) {
    const ok = Boolean(valid($(id).value.trim()));
    $(`${id}e`).textContent = ok ? '' : text;
    $(id).setAttribute('aria-invalid', String(!ok));
    if (!ok) first ??= $(id);
  }
  $('sent').textContent = '';
  if (first) return first.focus();

  sending = true;
  $('sent').textContent = 'Sending your message.';
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData($('form')))),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Contact form returned ${response.status}`);
    $('form').reset();
    $('sent').textContent = "Message sent. Thanks, I'll reply by email.";
    $('flag').classList.remove('wave');
    requestAnimationFrame(() => $('flag').classList.add('wave'));
  } catch {
    $('sent').textContent =
      "Your message didn't send. It's still in the form, so you can try again or email me at abdulksyed10@gmail.com.";
  } finally {
    sending = false;
  }
};
