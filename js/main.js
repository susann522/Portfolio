
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
}
const form = document.querySelector('#contactForm');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const recipient = 'votre.adresse@email.com';
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(`Nom : ${data.get('name')}\nE-mail : ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
