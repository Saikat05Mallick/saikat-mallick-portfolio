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
