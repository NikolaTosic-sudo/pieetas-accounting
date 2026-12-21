// Add the real practice details here before publishing publicly.
const practice = {
  email: '', // Example: 'contact@your-domain.com'
  phone: '',
  location: ''
};

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
const select = document.getElementById('service');
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => { select.value = link.dataset.service; });
});

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const draftPanel = document.getElementById('draft-panel');
const draft = document.getElementById('draft');
const details = document.getElementById('contact-details');
if (practice.email || practice.phone || practice.location) {
  details.hidden = false;
  [practice.email, practice.phone, practice.location].filter(Boolean).forEach(value => {
    const line = document.createElement('p');
    line.textContent = value;
    details.append(line);
  });
}
if (practice.email) {
  document.getElementById('submit-button').textContent = 'Open email draft';
  status.textContent = 'Your email application will open so you can review and send your inquiry.';
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  const subject = 'Consultation inquiry — ' + values.service;
  const body = ['Hello Pieetas Tax & Accounting,', '', 'I would like to request a consultation.', '', 'Name: ' + values.name, 'Email: ' + values.email, 'Service: ' + values.service, '', values.message || '', '', 'Thank you!'].join('\n');
  draft.value = 'Subject: ' + subject + '\n\n' + body;
  draftPanel.hidden = false;
  if (practice.email) {
    status.textContent = 'Email draft prepared. Please review it and send it from your email application. Nothing has been sent automatically.';
    window.location.href = 'mailto:' + practice.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  } else {
    status.textContent = 'Your inquiry is ready to copy. No message has been sent; the practice email has not been configured.';
  }
});
document.getElementById('copy-draft').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    status.textContent = 'Inquiry copied. No message has been sent automatically.';
  } catch {
    draft.focus();
    draft.select();
    status.textContent = 'Select and copy your inquiry using your browser or keyboard.';
  }
});
