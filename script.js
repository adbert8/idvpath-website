const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const image = lightbox.querySelector('.lightbox-image');
  const close = lightbox.querySelector('.lightbox-close');
  const prev = lightbox.querySelector('.prev');
  const next = lightbox.querySelector('.next');
  let trigger = null, slides = [], position = 0;

  const show = index => {
    position = (index + slides.length) % slides.length;
    image.src = slides[position].src;
    image.alt = slides[position].alt;
    prev.hidden = next.hidden = slides.length < 2;
  };
  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
    image.alt = '';
    trigger?.focus();
  };
  document.querySelectorAll('.lightbox-trigger').forEach(button => button.addEventListener('click', () => {
    const first = button.querySelector('img');
    trigger = button;
    slides = [{src: first.src, alt: first.alt}];
    if (button.dataset.more) slides.push({src: button.dataset.more, alt: button.dataset.moreAlt || ''});
    show(0);
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    close.focus();
  }));
  close.addEventListener('click', closeLightbox);
  prev.addEventListener('click', () => show(position - 1));
  next.addEventListener('click', () => show(position + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') show(position - 1);
    if (event.key === 'ArrowRight') show(position + 1);
  });
}
