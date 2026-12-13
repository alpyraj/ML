/**
 * Site-wide motion for the "Garden City" design. Every effect is decorative:
 * content is fully visible and usable without JavaScript, and nothing runs
 * when the visitor has asked their system for reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const small = () => window.matchMedia('(max-width: 760px)').matches;

function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.09, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('site:top', () => lenis.scrollTo(0, { duration: 1.6 }));
  window.addEventListener('site:goto', (e) => {
    const el = target((e as CustomEvent<string>).detail);
    if (el) lenis.scrollTo(el, { duration: 1.6, onComplete: () => ScrollTrigger.update() });
  });
  window.addEventListener('menu:open', () => lenis.stop());
  window.addEventListener('menu:close', () => lenis.start());
  return lenis;
}

/** Capitals rise in line by line from behind a mask. */
function revealLines() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'hidden',
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          delay: 0.15,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });
}

/** Handwritten words write themselves in, left to right. */
function writeScripts() {
  document.querySelectorAll<HTMLElement>('[data-script]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(-30% 100% -30% -10%)' },
      {
        clipPath: 'inset(-30% -10% -30% -10%)',
        duration: 1.8,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });
}

function revealBlocks() {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });
}

/** Home hero: the round window grows until the room fills the screen. */
function hero() {
  const heroEl = document.querySelector<HTMLElement>('[data-hero]');
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const media = document.querySelector<HTMLElement>('[data-hero-media]');
  if (!heroEl || !stage || !media) return;

  const geometry = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const gutter = Math.min(Math.max(16, w * 0.04), 40);
    const r0 = small() ? w / 2 - gutter : Math.min(h / 2 - 80, w * 0.25, 320);
    const cy0 = h / 2 + (small() ? 20 : 40);
    return { w, h, r0, cy0, r1: Math.hypot(w / 2, h / 2) + 2 };
  };
  const header = document.querySelector<HTMLElement>('[data-header]');
  const logo = header?.querySelector<HTMLElement>('[data-logo]');
  const state = { p: 0 };
  const heroState = (released: boolean) => {
    if (!header) return;
    header.dataset.heroReleased = String(released);
    window.dispatchEvent(new Event('site:hero'));
  };
  if (header) header.dataset.heroReleased = 'false';
  // The logo switches to its light version while the photo sits behind it.
  const checkLogo = (r: number, cy: number, w: number) => {
    if (!header || !logo) return;
    const box = logo.getBoundingClientRect();
    const stageTop = stage.getBoundingClientRect().top;
    const lx = box.left + box.width / 2 - w / 2;
    const ly = box.top + box.height / 2 - (stageTop + cy);
    const covered = Math.hypot(lx, ly) < r - box.height / 2;
    const heroBottom = heroEl.getBoundingClientRect().bottom;
    header.classList.toggle('on-photo', covered && heroBottom > box.bottom);
  };
  const draw = () => {
    const { w, h, r0, cy0, r1 } = geometry();
    const p = state.p;
    const r = r0 + (r1 - r0) * p;
    const cy = cy0 + (h / 2 - cy0) * p;
    media.style.clipPath = `circle(${r}px at ${w / 2}px ${cy}px)`;
    checkLogo(r, cy, w);

  };
  draw();
  window.addEventListener('resize', draw);
  window.addEventListener('scroll', draw, { passive: true });

  // Entrance: the circle rises, the capitals lift and the script writes in.
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(media, { yPercent: 12, autoAlpha: 0, duration: 1.6 }, 0)
    .from('[data-hero-img]', { scale: 1.35, duration: 2.6 }, 0)
    .from('[data-hero-rise]', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.35)
    .fromTo('[data-hero-script]', { clipPath: 'inset(-30% 100% -30% -10%)' }, { clipPath: 'inset(-30% -10% -30% -10%)', duration: 1.8, ease: 'power2.inOut' }, 0.7)
    .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.1);

  gsap.timeline({
    scrollTrigger: {
      trigger: heroEl, start: 'top top', end: '+=100%', pin: stage, scrub: 0.5, anticipatePin: 1,
      // Tell the header when the open photo starts to scroll away (and when it comes back),
      // so its background can follow.
      onLeave: () => heroState(true),
      onEnterBack: () => heroState(false),
    },
  })
    // The circle opens from the first bit of scroll and reveals the whole photo,
    // then holds full screen for a moment before the page moves on.
    .to(state, { p: 1, ease: 'power2.out', duration: 0.7, onUpdate: draw }, 0)
    .fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, ease: 'power2.out', duration: 0.7, immediateRender: false }, 0)
    .to('[data-hero-copy]', { scale: small() ? 1.08 : 1.25, ease: 'power2.out', duration: 0.7 }, 0)
    .to('.bd-left', { xPercent: -12, yPercent: -4, ease: 'none', duration: 0.7 }, 0)
    .to('.bd-right', { xPercent: 12, yPercent: 4, ease: 'none', duration: 0.7 }, 0)
    .fromTo('.badge', { autoAlpha: 1 }, { autoAlpha: 0, ease: 'none', duration: 0.15, immediateRender: false }, 0)
    .to({}, { duration: 0.3 });
}

/** Inner pages: the round photo grows to fill its frame as it scrolls into view. */
function expand() {
  document.querySelectorAll<HTMLElement>('[data-expand]').forEach((wrap) => {
    const media = wrap.querySelector<HTMLElement>('figure');
    if (!media) return;
    const state = { p: 0 };
    const draw = () => {
      const w = media.clientWidth;
      const h = media.clientHeight;
      const r0 = Math.min(h, w * 0.9) / 2;
      const r1 = Math.hypot(w / 2, h / 2) + 2;
      media.style.clipPath = `circle(${r0 + (r1 - r0) * state.p}px at 50% 50%)`;
    };
    draw();
    window.addEventListener('resize', draw);
    gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: draw,
      scrollTrigger: { trigger: wrap, start: 'top 75%', end: 'center 45%', scrub: 0.6 },
    });
    const img = wrap.querySelector('[data-expand-img]');
    if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** Collage photos drift at different speeds, so the page feels layered. */
function parallax() {
  gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
    const speed = parseFloat(el.dataset.speed || '1');
    const range = (1 - speed) * (small() ? 160 : 420);
    gsap.fromTo(el, { y: -range / 2 }, {
      y: range / 2,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/** Photos are uncovered from the bottom up, like a blind being raised. */
function unveil() {
  gsap.utils.toArray<HTMLElement>('[data-unveil]').forEach((frame) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 88%', once: true } });
    tl.from(frame, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
      .from(frame.querySelector('img'), { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.2);
  });
}

/** Printed photos sway gently as they pass, as if pinned loosely. */
function prints() {
  gsap.utils.toArray<HTMLElement>('[data-print]').forEach((el, i) => {
    const dir = i % 2 ? 1 : -1;
    gsap.fromTo(el, { rotation: -5 * dir, y: 50 }, {
      rotation: 5 * dir,
      y: -50,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/** The giant marquee moves only while the visitor scrolls (so nothing moves on
 *  its own for long), and changes direction with the scroll. */
function marquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
    const track = el.querySelector<HTMLElement>('.marquee-track');
    if (!track) return;
    gsap.fromTo(track, { xPercent: 0 }, {
      xPercent: -22,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    });
  });
}

/** Decorative spinners and leaf shadows turn with scrolling rather than on a loop. */
function scrollTurns() {
  const badge = document.querySelector('.badge svg');
  if (badge) gsap.to(badge, { rotation: 300, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.utils.toArray<HTMLElement>('[data-leaves]').forEach((leaf) => {
    gsap.fromTo(leaf, { rotation: -3 }, { rotation: 4, ease: 'none', scrollTrigger: { trigger: leaf.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** Numbers count up when they come into view. */
function counters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const text = el.textContent || '';
    const match = text.match(/^(\d+(?:\.\d+)?)/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
    const rest = text.slice(match[1].length);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = obj.v.toFixed(decimals) + rest; },
    });
  });
}

/** The postmark turns slowly as the page scrolls. */
function stamps() {
  document.querySelectorAll<SVGElement>('[data-stamp]').forEach((el) => {
    gsap.fromTo(el, { rotation: -40 }, {
      rotation: 40,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/** The element a #hash points at, if it is on this page. */
function target(hash?: string | null) {
  if (!hash || hash.length < 2) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

/**
 * Home is always laid out from the top, because the pinned hero is measured
 * there. A link that arrived with a #section is followed only afterwards.
 */
function arrive(go: (el: HTMLElement) => void) {
  const hash = (window as { __mlHash?: string }).__mlHash;
  if (!hash) return;
  delete (window as { __mlHash?: string }).__mlHash;
  const run = () => {
    history.replaceState(history.state, '', location.pathname + location.search + hash);
    const el = target(hash);
    if (el) requestAnimationFrame(() => go(el));
  };
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
}

function init() {
  if (reduced.matches) {
    window.addEventListener('site:top', () => window.scrollTo(0, 0));
    window.addEventListener('site:goto', (e) => target((e as CustomEvent<string>).detail)?.scrollIntoView());
    arrive((el) => el.scrollIntoView());
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const lenis = smoothScroll();
  hero();
  expand();
  revealLines();
  writeScripts();
  revealBlocks();
  parallax();
  unveil();
  prints();
  marquee();
  scrollTurns();
  counters();
  stamps();
  // Recalculate pin and trigger positions once every image has its final size.
  const settle = () => ScrollTrigger.refresh();
  if (document.readyState === 'complete') settle();
  else window.addEventListener('load', settle, { once: true });
  arrive((el) => {
    lenis.scrollTo(el, { immediate: true, force: true });
    ScrollTrigger.update();
  });
}

if (document.fonts?.ready) {
  document.fonts.ready.then(init);
} else {
  init();
}

reduced.addEventListener('change', () => window.location.reload());
