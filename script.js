// ============ SCROLL REVEAL ============
document.addEventListener('DOMContentLoaded', () => {
  // Add .reveal class to animatable elements
  const selectors = [
    '#features .card',
    '#how-it-works .group',
    '#demos .mockup-window',
    '#pricing .card',
    '#faq .collapse',
    '.stats-grid > div',
  ];
  document.querySelectorAll(selectors.join(',')).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i % 6 * 0.08}s`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // ============ NAVBAR SCROLL EFFECT ============
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.style.boxShadow = '0 1px 20px rgba(0,0,0,0.3)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // ============ SMOOTH SCROLL FOR NAV LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        const dropdown = document.querySelector('.dropdown [tabindex]');
        if (dropdown) dropdown.blur();

        // Highlight disclaimer when navigated to
        if (targetId === '#disclaimer') {
          target.classList.add('highlight');
          setTimeout(() => target.classList.remove('highlight'), 2000);
        }
      }
    });
  });
});
