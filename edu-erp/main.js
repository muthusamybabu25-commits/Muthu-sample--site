const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 15), { passive: true });
menuToggle?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#demo-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = new FormData(form).get('name').toString().trim().split(' ')[0];
  form.querySelector('.form-message').textContent = `Thanks, ${name}. This prototype saved your request in this browser.`;
  localStorage.setItem('eduflow-demo-request', JSON.stringify(Object.fromEntries(new FormData(form))));
  form.reset();
});
