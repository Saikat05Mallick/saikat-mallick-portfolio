const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('saikat-theme');
if (savedTheme === 'dark') root.setAttribute('data-theme','dark');
themeButton?.addEventListener('click', () => {
  const dark = root.getAttribute('data-theme') !== 'dark';
  if (dark) root.setAttribute('data-theme','dark'); else root.removeAttribute('data-theme');
  localStorage.setItem('saikat-theme', dark ? 'dark' : 'light');
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const toast = document.querySelector('.toast');
document.querySelector('.copy-email')?.addEventListener('click', async () => {
  const email = 'saikatmallick790@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = 'Email address copied';
  } catch {
    toast.textContent = email;
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});

// Formspree contact form: sends enquiries without opening an email application.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('.contact-submit');
  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  formStatus.className = 'form-status';
  formStatus.textContent = 'Sending your message securely…';
  try {
    const response = await fetch(contactForm.action, {method:'POST', body:new FormData(contactForm), headers:{'Accept':'application/json'}});
    if (response.ok) {
      contactForm.reset();
      formStatus.className = 'form-status success';
      formStatus.textContent = 'Thank you! Your message has been sent successfully. I’ll get back to you soon.';
    } else {
      let detail = 'Please try again in a moment.';
      try { const result = await response.json(); if (result.errors?.length) detail = result.errors.map(error=>error.message).join(' '); } catch {}
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Your message could not be sent. ' + detail;
    }
  } catch {
    formStatus.className = 'form-status error';
    formStatus.textContent = 'A connection problem occurred. Please check your internet and try again.';
  } finally { submitButton.disabled = false; submitButton.textContent = originalButtonText; }
});
