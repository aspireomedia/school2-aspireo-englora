// FAQ accordion: only one <details> open at a time
(function () {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach((other) => { if (other !== item) other.open = false; });
      }
    });
  });
})();

// Scroll-triggered section reveal
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => observer.observe(el));

  const groups = document.querySelectorAll('.metrics__grid, .why-grid, .program-grid, .how-grid, .teacher-grid, .price-grid');
  groups.forEach((group) => {
    const items2 = group.querySelectorAll('.reveal-item');
    items2.forEach((item, i) => {
      item.style.transitionDelay = (i * 80) + 'ms';
    });
  });
})();
