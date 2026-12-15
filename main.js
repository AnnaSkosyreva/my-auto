/* =========================================================
   Автосервис — логика сайта
   ========================================================= */

/* ---------- Модальное окно записи ---------- */

const modal = document.getElementById('booking-modal');
const dialog = modal.querySelector('.modal__dialog');
const bookingFrame = dialog.querySelector('iframe');
const FORM_URL = 'https://forms.yandex.ru/u/6aff1d8395add57859bb2aac?iframe=1';

let lastFocused = null;

function openModal() {
  // При открытии index.html с диска (file://) браузеры блокируют встраивание формы.
  if (location.protocol === 'file:') {
    window.open(FORM_URL, '_blank', 'noopener,noreferrer');
    return;
  }

  lastFocused = document.activeElement;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => bookingFrame.focus());
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

document.querySelectorAll('[data-book]').forEach((btn) => {
  btn.addEventListener('click', openModal);
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (!modal.classList.contains('is-open')) return;

  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  if (event.key === 'Tab') {
    const focusables = [...dialog.querySelectorAll('button, a[href], iframe')]
      .filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* ---------- Мобильное меню ---------- */

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('click', (event) => {
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

function closeMenu() {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
}

/* ---------- Шапка при скролле, полоса прогресса ---------- */

const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
let ticking = false;

function onScroll() {
  header.classList.toggle('is-stuck', window.scrollY > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();

/* ---------- Появление блоков ---------- */

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((el, index) => {
    el.style.transitionDelay = (index % 4) * 70 + 'ms';
    observer.observe(el);
  });
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Прочее ---------- */

document.getElementById('year').textContent = new Date().getFullYear();
