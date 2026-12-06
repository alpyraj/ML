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

/** Home hero: the arched window opens out until the room fills the screen. */
function hero() {
  const heroEl = document.querySelector<HTMLElement>('[data-hero]');
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const media = document.querySelector<HTMLElement>('[data-hero-media]');
  if (!heroEl || !stage || !media) return;

  const geometry = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const gutter = Math.min(Math.max(16, w * 0.04), 40);
    const arch = small() ? w - 2 * gutter : Math.min(w * 0.36, 500);
    const top = small() ? 80 : Math.min(Math.max(88, h * 0.1), 112);
    return { side: (w - arch) / 2, top, radius: arch / 2 };
  };
  const state = { p: 0 };
  const draw = () => {
    const { side, top, radius } = geometry();
    const q = 1 - state.p;
    media.style.clipPath = `inset(${top * q}px ${side * q}px 0px ${side * q}px round ${radius * q}px ${radius * q}px 0px 0px)`;
  };
  draw();
  window.addEventListener('resize', draw);

  // Entrance: the arch rises, the capitals lift and the script writes in.
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from(media, { yPercent: 12, autoAlpha: 0, duration: 1.6 }, 0)
    .from('[data-hero-img]', { scale: 1.35, duration: 2.6 }, 0)
    .from('[data-hero-rise]', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.35)
    .fromTo('[data-hero-script]', { clipPath: 'inset(-30% 100% -30% -10%)' }, { clipPath: 'inset(-30% -10% -30% -10%)', duration: 1.8, ease: 'power2.inOut' }, 0.7)
    .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.1);

  gsap.timeline({
    scrollTrigger: { trigger: heroEl, start: 'top top', end: '+=90%', pin: stage, scrub: 0.6, anticipatePin: 1 },
  })
    .to(state, { p: 1, ease: 'power1.inOut', onUpdate: draw }, 0)
    .fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, ease: 'none', immediateRender: false }, 0)
    .to('[data-hero-copy]', { scale: small() ? 1.08 : 1.3, y: () => -window.innerHeight * 0.12, ease: 'power1.inOut' }, 0)
    .to('.badge', { autoAlpha: 0, ease: 'none', duration: 0.3 }, 0);
}

/** Inner pages: the arched photo opens out to full width as it scrolls into view. */
function expand() {
  document.querySelectorAll<HTMLElement>('[data-expand]').forEach((wrap) => {
    const media = wrap.querySelector<HTMLElement>('figure');
    if (!media) return;
    const state = { p: 0 };
    const draw = () => {
      const side = (window.matchMedia('(max-width: 960px)').matches ? 8 : 26) * (1 - state.p);
      const r = media.clientWidth * (0.5 - side / 100) * (1 - state.p);
      media.style.clipPath = `inset(0 ${side}% 0 ${side}% round ${r}px ${r}px 0 0)`;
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

/** The giant marquee drifts on its own and speeds up (or reverses) with scrolling. */
function marquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
    const track = el.querySelector<HTMLElement>('.marquee-track');
    if (!track) return;
    const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        dir = self.direction;
        const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
        gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' });
      },
    });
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

function init() {
  if (reduced.matches) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  smoothScroll();
  hero();
  expand();
  revealLines();
  writeScripts();
  revealBlocks();
  parallax();
  unveil();
  prints();
  marquee();
  counters();
  stamps();
}

if (document.fonts?.ready) {
  document.fonts.ready.then(init);
} else {
  init();
}

reduced.addEventListener('change', () => window.location.reload());
