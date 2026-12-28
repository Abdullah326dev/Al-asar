// Lightweight Frame-Rate-Independent Smooth Scroll Engine (Pure Vanilla JS)
// Provides silky desktop wheel inertia, unified programmatic smooth scrolling,
// and exact float scroll positions for 60/120Hz scroll-linked animations.

const listeners = new Set();

let initialized = false;
let currentY = 0;
let targetY = 0;
let lastWrittenY = -1;
let rafId = 0;
let lastTs = 0;
let tweenState = null;

function isReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isFinePointer() {
  return window.matchMedia('(pointer: fine)').matches;
}

function getMaxScroll() {
  const doc = document.documentElement;
  return Math.max(0, doc.scrollHeight - window.innerHeight);
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function notify(y) {
  listeners.forEach((fn) => fn(y));
}

function canScrollInParent(target, deltaY) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      el.scrollHeight > el.clientHeight + 1
    ) {
      const atTop = el.scrollTop <= 0 && deltaY < 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0;
      if (!atTop && !atBottom) return true;
    }
    el = el.parentElement;
  }
  return false;
}

function writeScroll(y) {
  const rounded = Math.round(y * 100) / 100;
  lastWrittenY = rounded;
  window.scrollTo({ top: rounded, left: 0, behavior: 'auto' });
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  lastTs = 0;
  tweenState = null;
}

function step(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
  lastTs = ts;

  const maxScroll = getMaxScroll();

  if (tweenState) {
    tweenState.elapsed += dt;
    const t = clamp(tweenState.elapsed / tweenState.duration, 0, 1);
    // Smooth quintic ease-out for refined, non-bouncy programmatic jumps
    const eased = 1 - Math.pow(1 - t, 4);
    const nextMax = Math.max(maxScroll, tweenState.to);
    currentY = clamp(tweenState.from + (tweenState.to - tweenState.from) * eased, 0, nextMax);
    targetY = currentY;
    writeScroll(currentY);
    notify(currentY);

    if (t >= 1) {
      currentY = clamp(tweenState.to, 0, maxScroll);
      targetY = currentY;
      writeScroll(currentY);
      notify(currentY);
      stopLoop();
      return;
    }
    rafId = requestAnimationFrame(step);
    return;
  }

  targetY = clamp(targetY, 0, maxScroll);

  // Frame-rate-independent exponential smoothing (k = 9.5 feels velvety yet responsive)
  const k = 9.5;
  const alpha = 1 - Math.exp(-k * dt);
  const diff = targetY - currentY;

  if (Math.abs(diff) < 0.35) {
    currentY = targetY;
    writeScroll(currentY);
    notify(currentY);
    stopLoop();
    return;
  }

  currentY += diff * alpha;
  writeScroll(currentY);
  notify(currentY);
  rafId = requestAnimationFrame(step);
}

function ensureLoop() {
  if (!rafId) {
    lastTs = 0;
    rafId = requestAnimationFrame(step);
  }
}

function onWheel(e) {
  if (isReducedMotion() || !isFinePointer()) return;
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.target instanceof Element && e.target.closest('.legal-notes-section')) {
    stopLoop();
    currentY = targetY = lastWrittenY = window.scrollY;
    return;
  }
  if (
    document.body.classList.contains('is-locked') ||
    document.body.classList.contains('is-loading')
  ) {
    return;
  }
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

  let deltaY = e.deltaY;
  if (e.deltaMode === 1) {
    deltaY *= 32;
  } else if (e.deltaMode === 2) {
    deltaY *= window.innerHeight * 0.85;
  }
  if (deltaY === 0) return;

  // Let nested scrollable containers (modals, drawers, textareas) scroll natively
  if (canScrollInParent(e.target, deltaY)) return;

  // Cancel any programmatic jump the instant the user wheels
  if (tweenState) {
    tweenState = null;
    targetY = currentY;
  }

  // Keep native bounce off at top/bottom bounds only when moving inside scroll range
  const maxScroll = getMaxScroll();
  const nextTarget = clamp(targetY + deltaY, 0, maxScroll);
  if (nextTarget === targetY && !rafId) return;

  e.preventDefault();
  targetY = nextTarget;
  ensureLoop();
}

function onNativeScroll() {
  const actual = window.scrollY;
  // Detect user-driven native scroll (scrollbar drag, touch swipe, keyboard navigation)
  if (!rafId || Math.abs(actual - lastWrittenY) > 2.5) {
    if (rafId && Math.abs(actual - lastWrittenY) > 2.5) {
      stopLoop();
    }
    currentY = actual;
    targetY = actual;
    lastWrittenY = actual;
    notify(actual);
  }
}

function onResize() {
  const maxScroll = getMaxScroll();
  targetY = clamp(targetY, 0, maxScroll);
  currentY = clamp(window.scrollY, 0, maxScroll);
  lastWrittenY = currentY;
  notify(currentY);
}

export function initSmoothScroll() {
  if (initialized) return;
  initialized = true;
  currentY = window.scrollY;
  targetY = window.scrollY;
  lastWrittenY = window.scrollY;

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onNativeScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
}

export function onSmoothScroll(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getSmoothScrollY() {
  return rafId ? currentY : window.scrollY;
}

export function instantScrollTo(y = 0) {
  stopLoop();
  const clamped = clamp(y, 0, getMaxScroll());
  currentY = clamped;
  targetY = clamped;
  writeScroll(clamped);
  notify(clamped);
}

export function smoothScrollTo(target, { offset = 0 } = {}) {
  let destY = 0;
  if (typeof target === 'number') {
    destY = target;
  } else if (target instanceof Element) {
    destY = window.scrollY + target.getBoundingClientRect().top + offset;
  } else {
    return;
  }

  const maxScroll = getMaxScroll();
  const clamped = clamp(destY, 0, maxScroll);

  if (isReducedMotion()) {
    instantScrollTo(clamped);
    return;
  }

  const from = getSmoothScrollY();
  const distance = Math.abs(clamped - from);
  if (distance < 2) {
    instantScrollTo(clamped);
    return;
  }

  currentY = from;
  targetY = clamped;
  tweenState = {
    from,
    to: clamped,
    elapsed: 0,
    // Refined duration scaling: crisp short jumps (~0.45s), silky long jumps (max ~0.95s)
    duration: clamp(0.42 + Math.sqrt(distance) * 0.011, 0.42, 0.95),
  };
  ensureLoop();
}
