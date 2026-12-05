/* Growstack AI — contact page: validates the form and opens a pre-filled email (no backend needed). */
(() => {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const TO = 'meghana@growstack.ai';
  const note = form.querySelector('[data-form-note]');
  const defaultNote = note.textContent;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener('input', (e) => {
    e.target.closest('.field')?.classList.remove('is-invalid');
    e.target.removeAttribute('aria-invalid');
    note.classList.remove('is-error');
    note.textContent = defaultNote;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const value = (k) => String(data.get(k) || '').trim();
    const name = value('name');
    const company = value('company');
    const email = value('email');
    const message = value('message');
    const topic = value('topic') || 'General';

    const invalid = [];
    if (!name) invalid.push(form.elements.name);
    if (!emailPattern.test(email)) invalid.push(form.elements.email);
    if (!message) invalid.push(form.elements.message);

    invalid.forEach((el) => {
      el.closest('.field').classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
    });

    if (invalid.length) {
      note.textContent = 'Please add your name, a valid work email and a short message.';
      note.classList.add('is-error');
      invalid[0].focus();
      return;
    }

    const subject = `${topic} — ${name}${company ? `, ${company}` : ''}`;
    const body = `${message}\n\n—\n${name}${company ? `\n${company}` : ''}\n${email}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app…';
  });
})();
