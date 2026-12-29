// Scroll expansion and section entrances for the chambers identity.
export function initChambersMotion(root) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return () => {};

  const hero = root.querySelector('.chambers-hero');
  const stage = hero?.querySelector('.chambers-hero-stage');
  const slot = hero?.querySelector('.chambers-hero-image-slot');
  const copy = hero?.querySelector('.chambers-hero-copy');
  const desktop = window.matchMedia('(min-width: 1024px)');
  let frame = 0;
  let entranceTimer = 0;
  let geometry = null;
  let disposed = false;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const smooth = (n) => n * n * (3 - 2 * n);

  function update() {
    frame = 0;
    if (!geometry || !hero || !slot) return;
    const p = clamp((window.scrollY - geometry.start) / geometry.distance);
    const eased = smooth(p);
    const { x, y, width, height, stageWidth, stageHeight } = geometry;
    hero.style.setProperty('--hero-left', `${-x * eased}px`);
    hero.style.setProperty('--hero-top', `${-y * eased}px`);
    hero.style.setProperty('--hero-width', `${width + (stageWidth - width) * eased}px`);
    hero.style.setProperty('--hero-height', `${height + (stageHeight - height) * eased}px`);
    hero.style.setProperty('--hero-copy-opacity', String(1 - smooth(clamp((p - .08) / .48))));
    const expanded = p > .56;
    hero.classList.toggle('hero-expanded', expanded);
    if (copy) {
      if (expanded && copy.contains(document.activeElement)) {
        hero.tabIndex = -1;
        hero.focus({ preventScroll: true });
      }
      copy.inert = expanded;
    }
    if (p > .02) hero.classList.remove('hero-entering');
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  function measure() {
    if (disposed || !hero || !stage || !slot) return;
    if (!desktop.matches || preference.matches) {
      geometry = null;
      hero.classList.remove('hero-motion-ready', 'hero-expanded');
      hero.removeAttribute('style');
      if (copy) copy.inert = false;
      return;
    }
    hero.classList.add('hero-motion-ready');
    const s = stage.getBoundingClientRect();
    const r = slot.getBoundingClientRect();
    const h = hero.getBoundingClientRect();
    const headerHeight = document.getElementById('site-header')?.offsetHeight || 76;
    geometry = {
      x: r.left - s.left, y: r.top - s.top,
      width: r.width, height: r.height,
      stageWidth: s.width, stageHeight: s.height,
      start: h.top + window.scrollY - headerHeight,
      distance: Math.max(1, h.height - s.height)
    };
    update();
  }

  if (hero) {
    hero.classList.add('hero-entering');
    entranceTimer = window.setTimeout(() => hero.classList.remove('hero-entering'), 1200);
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    desktop.addEventListener('change', measure);
    preference.addEventListener('change', measure);
    document.fonts?.ready.then(measure);
  }

  const sections = [...root.querySelectorAll('#firm-intro, #practice-areas, .credentials-band')];
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('is-in-view');
      observer.unobserve(target);
    });
  }, { threshold: .05, rootMargin: '0px 0px -6% 0px' }) : null;

  if (observer) sections.forEach((section) => {
    section.classList.add('motion-section');
    section.querySelectorAll('h2').forEach((heading) => heading.classList.add('motion-heading'));
    section.querySelectorAll('.accordion-row, .cred-plinth, .insight-lead-card, .insight-dispatch-row').forEach((row, index) => {
      row.classList.add('motion-row');
      row.style.setProperty('--row-delay', `${Math.min(index, 4) * 70}ms`);
    });
    observer.observe(section);
  });

  return () => {
    disposed = true;
    observer?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    desktop.removeEventListener('change', measure);
    preference.removeEventListener('change', measure);
    window.clearTimeout(entranceTimer);
    if (frame) window.cancelAnimationFrame(frame);
    if (hero) {
      hero.classList.remove('hero-motion-ready', 'hero-expanded', 'hero-entering');
      hero.removeAttribute('style');
      if (copy) copy.inert = false;
    }
    sections.forEach((section) => {
      section.classList.remove('motion-section', 'is-in-view');
      section.querySelectorAll('.motion-heading').forEach((el) => el.classList.remove('motion-heading'));
      section.querySelectorAll('.motion-row').forEach((el) => {
        el.classList.remove('motion-row');
        el.style.removeProperty('--row-delay');
      });
    });
  };
}
