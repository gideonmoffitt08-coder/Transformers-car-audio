(function () {
  const nav = document.querySelector('.primary-nav');
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');

  if (toggle && nav && navList) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    navList.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

function handleQuoteSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const note = document.getElementById('form-note');
  const name = (form.name.value || '').trim();
  if (!name) return false;

  note.style.color = '#7bd88f';
  note.textContent =
    "Thanks, " + name.split(' ')[0] + "! We got your request and will reach out shortly.";
  form.reset();
  return false;
}
