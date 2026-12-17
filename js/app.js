// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Toast helper
let toastTimer;
window.showToast = function (message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
};

// Copy buttons
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied: ' + text);
    } catch {
      showToast('Copy failed — please copy manually.');
    }
  });
});

// Back to top
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// BMW All Modals interactive simulator
document.querySelectorAll('[data-bmw-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-bmw-tab');
    document.querySelectorAll('[data-bmw-tab]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.bmw-screen').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    const screen = document.getElementById('bmw-' + target);
    if (screen) screen.classList.add('active');
  });
});

// Contact form -> mailto
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = contactForm.elements.firstName.value.trim();
    const lastName = contactForm.elements.lastName.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();

    if (!firstName || !lastName || !email || !message) {
      showToast('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Enquiry from ${firstName} ${lastName}`);
    const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:ajaymuthusamy2006@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email app...');
    contactForm.reset();
  });
}