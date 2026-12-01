import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const RING: ReadonlyArray<[string, string]> = [
  ['ollama', 'Ollama'],
  ['openai', 'OpenAI'],
  ['gemini', 'Gemini'],
  ['qwen', 'Qwen'],
  ['python', 'Python'],
  ['fastapi', 'FastAPI'],
  ['react', 'React'],
  ['nextjs', 'Next.js'],
  ['nodejs', 'Node.js'],
  ['postgresql', 'PostgreSQL'],
  ['mongodb', 'MongoDB'],
  ['docker', 'Docker'],
  ['tensorflow', 'TensorFlow'],
  ['mlflow', 'MLflow'],
  ['livekit', 'LiveKit'],
  ['webrtc', 'WebRTC'],
  ['tailwind', 'Tailwind'],
  ['aws', 'AWS'],
  ['spring', 'Spring'],
  ['vite', 'Vite'],
  ['grafana', 'Grafana'],
  ['prometheus', 'Prometheus'],
  ['javascript', 'JavaScript'],
  ['github', 'GitHub'],
];

const PREVIEWS: Record<string, string> = {
  agents: `<div class="pv pv--dark"><span>ChiefOS · SupportIQ</span>
    <svg viewBox="0 0 260 130"><g stroke="#CEB3A6" fill="none"><path d="M30 65h50M110 65l40-35M110 65h40M110 65l40 35M180 30h50M180 65h50M180 100h50"/></g>
    <g fill="#FDFDFD"><circle cx="30" cy="65" r="7"/><circle cx="95" cy="65" r="12" fill="#9C6455"/><circle cx="165" cy="30" r="7"/><circle cx="165" cy="65" r="7"/><circle cx="165" cy="100" r="7"/></g></svg>
    <span>agent → tools → action</span></div>`,
  rag: `<div class="pv pv--sand"><span>Voice-Enabled RAG</span>
    <svg viewBox="0 0 260 130"><g fill="#0A0909">${Array.from({ length: 18 }, (_, i) => {
      const h = 10 + Math.abs(Math.sin(i * 0.9) * 40);
      return `<rect x="${12 + i * 7}" y="${65 - h / 2}" width="3" height="${h}"/>`;
    }).join('')}</g>
    <path d="M145 65h30" stroke="#5E3A30" stroke-width="2"/><g fill="#FDFDFD" stroke="#5E3A30"><rect x="185" y="30" width="60" height="40"/><rect x="192" y="45" width="60" height="40"/><rect x="199" y="60" width="52" height="40"/></g></svg>
    <span>speech → retrieve → answer</span></div>`,
  stack: `<div class="pv pv--clay"><span>Federated Learning · MLOps</span>
    <svg viewBox="0 0 260 130"><g stroke="#CEB3A6" stroke-dasharray="3 4">${[0, 1, 2, 3, 4, 5]
      .map((k) => {
        const a = (k / 6) * Math.PI * 2;
        return `<line x1="130" y1="65" x2="${130 + Math.cos(a) * 80}" y2="${65 + Math.sin(a) * 48}"/>`;
      })
      .join('')}</g>
    <g fill="#FDFDFD">${[0, 1, 2, 3, 4, 5]
      .map((k) => {
        const a = (k / 6) * Math.PI * 2;
        return `<rect x="${124 + Math.cos(a) * 80}" y="${59 + Math.sin(a) * 48}" width="12" height="12"/>`;
      })
      .join('')}</g>
    <circle cx="130" cy="65" r="14" fill="#CEB3A6"/></svg>
    <span>FastAPI · React · MLflow · DVC</span></div>`,
  veda: `<div class="pv pv--sand"><span>KL-VEDA</span><span class="pv__big">35%</span><span>faster REST APIs · 10+ team</span></div>`,
  websico: `<div class="pv pv--clay"><span>Websico</span><span class="pv__big">MERN</span><span>React · Node.js · Express.js</span></div>`,
  ieee: `<div class="pv pv--dark"><span>IEEE CTS</span><span class="pv__big">2026</span><span>Student member</span></div>`,
  klu: `<div class="pv pv--sand"><span>KL University</span><span class="pv__big">8.3</span><span>CGPA · B.Tech AI &amp; DS</span></div>`,
};

export function usePortfolioEngine(
  rootRef: RefObject<HTMLDivElement | null>,
  options: { skipPreloader?: boolean; initialHash?: string | null } = {},
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let disposed = false;
    const cleanups: Array<() => void> = [];
    const rafIds: number[] = [];

    const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = root): T | null =>
      el.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = root): T[] => [
      ...el.querySelectorAll<T>(s),
    ];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- smooth scroll (Lenis + GSAP ticker) ---------- */
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tickLenis = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tickLenis);
        lenis?.destroy();
        lenis = null;
      });
    }

    const scrollToTarget = (target: number | HTMLElement) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4, offset: typeof target === 'number' ? 0 : -10 });
      } else if (typeof target === 'number') {
        window.scrollTo(0, target);
      } else {
        target.scrollIntoView();
      }
    };

    $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const handler = (e: MouseEvent) => {
        const id = a.getAttribute('href');
        if (!id) return;
        const el = id === '#top' ? null : $<HTMLElement>(id);
        if (id !== '#top' && !el) return;
        e.preventDefault();
        scrollToTarget(id === '#top' ? 0 : (el as HTMLElement));
        const focusTarget = el || $<HTMLElement>('#main');
        if (focusTarget) {
          focusTarget.setAttribute('tabindex', '-1');
          focusTarget.focus({ preventScroll: true });
        }
      };
      a.addEventListener('click', handler);
      cleanups.push(() => a.removeEventListener('click', handler));
    });

    /* ---------- text splitting ---------- */
    $$<HTMLElement>('[data-split]').forEach((el) => {
      const raw = el.dataset.origText ?? el.textContent ?? '';
      el.dataset.origText = raw;
      el.innerHTML = [...raw].map((c) => `<span class="ch">${c}</span>`).join('');
    });

    $$<HTMLElement>('.split-reveal').forEach((el) => {
      const raw = el.dataset.origText ?? el.textContent?.trim() ?? '';
      el.dataset.origText = raw;
      el.setAttribute('aria-label', raw);
      el.innerHTML = raw
        .split(/\s+/)
        .map((w) => `<span class="wd" aria-hidden="true"><span>${w}</span></span>`)
        .join(' ');
    });

    const rt = $<HTMLElement>('.reveal-text');
    if (rt) {
      const raw = rt.dataset.origText ?? rt.textContent?.trim() ?? '';
      rt.dataset.origText = raw;
      rt.setAttribute('aria-label', raw);
      rt.innerHTML = raw
        .split(/\s+/)
        .map((w) => `<span class="w" aria-hidden="true">${w}</span>`)
        .join(' ');
    }

    /* ---------- tech stack cylinder tiles ---------- */
    const ring = $<HTMLElement>('.orbit__ring');
    const layoutRing = () => {
      if (!ring) return;
      const small = window.innerWidth <= 860;
      const tile = small ? 64 : 92;
      const n = RING.length;
      const R = Math.round(((tile + (small ? 8 : 18)) / 2) / Math.tan(Math.PI / n));
      ring.innerHTML = RING.map(
        ([k, name], i) =>
          `<div class="orbit__tile" style="transform: rotateY(${(360 / n) * i}deg) translateZ(${R}px)"><img src="/assets/tech/${k}.svg" alt="" width="48" height="48" /><span>${name}</span></div>`,
      ).join('');
    };
    layoutRing();

    /* ---------- logo cards: keyboard focus + screen-reader note ---------- */
    $$<HTMLLIElement>('.logo').forEach((li) => {
      li.tabIndex = 0;
      if (!li.querySelector('.sr-only') && li.dataset.note) {
        const sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = `: ${li.dataset.note}`;
        li.appendChild(sr);
      }
    });

    /* ---------- hover transitions toggle helper ---------- */
    const TX = '.hero__word .ch, .icon3d, .logo';
    const tx = (els: string | Element[]) => () =>
      (Array.isArray(els) ? els : $$(els)).forEach((e) => e.classList.add('tx'));
    if (reduced) tx(TX)();

    /* ---------- GSAP Context for scroll choreography ---------- */
    const ctx = gsap.context(() => {}, root);
    let mm: gsap.MatchMedia | null = null;

    function initScroll() {
      if (disposed) return;

      ctx.add(() => {
        mm = gsap.matchMedia();
        const words = $$<HTMLElement>('.reveal-text .w');
        if (!reduced && words.length) {
          ScrollTrigger.create({
            trigger: '.mission',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (s) => {
              const n = Math.round(s.progress * 1.15 * words.length);
              words.forEach((w, i) => w.classList.toggle('on', i < n));
            },
          });
        }

        if (reduced) return;

        const P = { transformPerspective: 1200 };
        gsap.set(['.icon3d', '.logo'], { transformPerspective: 1200 });

        /* hero scroll-out */
        gsap.to('.hero__title', {
          ...P,
          rotateX: 22,
          y: -70,
          letterSpacing: '-0.02em',
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: '80% top', scrub: true },
        });
        gsap.to('.hero__rule span', {
          scaleX: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: '10% top', end: '70% top', scrub: true },
        });
        gsap.to(['.hero__cols', '.hero__statement'], {
          y: -40,
          opacity: 0,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: '.hero', start: '10% top', end: '60% top', scrub: true },
        });

        /* section headings stand up out of the page */
        $$('.section__head .label:not(#exp-title), .bring__title').forEach((el) =>
          gsap.from(el, {
            ...P,
            rotateX: -75,
            y: 60,
            opacity: 0,
            transformOrigin: '50% 100%',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          }),
        );

        /* blur-up secondary headings & notes */
        $$(
          '.section:not(.experience) .section__note, .eyebrow, .findme__k, .cta .label, .cta__text, .cta__actions .btn-shimmer, .cv-cta, .footer__row > p',
        ).forEach((el) =>
          gsap.from(el, {
            y: 28,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 1,
            ease: 'expo.out',
            clearProps: 'transform,filter',
            scrollTrigger: { trigger: el, start: 'top 94%' },
          }),
        );

        gsap.from('.socials li', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.socials', start: 'top 96%' },
        });
        gsap.from('.hack__index li', {
          x: -18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.hack__index', start: 'top 90%' },
        });

        $$<HTMLElement>('.ghost').forEach((g) =>
          gsap.fromTo(
            g,
            { xPercent: -50, x: 140 },
            {
              x: -140,
              ease: 'none',
              scrollTrigger: {
                trigger: g.parentElement || g,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          ),
        );

        $$('.row, .exp__row').forEach((el) =>
          gsap.from(el, {
            ...P,
            rotateX: -40,
            y: 50,
            opacity: 0,
            transformOrigin: '50% 0%',
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%' },
          }),
        );

        /* about: lede words, 3D video card, beats and link cards */
        gsap.from('.about__lede .wd > span', {
          yPercent: 110,
          rotate: 4,
          duration: 1,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.about__lede', start: 'top 85%' },
        });
        gsap.fromTo(
          '.about__media',
          { ...P, rotateY: -28, rotateX: 10, scale: 0.86 },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.about', start: 'top 85%', end: 'top 20%', scrub: true },
          },
        );
        $$('.beat').forEach((b) =>
          gsap.from(b, {
            ...P,
            rotateX: -60,
            y: 40,
            opacity: 0,
            transformOrigin: '50% 0%',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: b, start: 'top 88%' },
          }),
        );
        gsap.from('.icon3d', {
          ...P,
          rotateY: -90,
          scale: 0.6,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'back.out(1.6)',
          onComplete: tx('.icon3d'),
          scrollTrigger: { trigger: '.findme', start: 'top 88%' },
        });

        /* tech stack: 3D logo cylinder spins as you scroll; desktop pins it */
        if (ring && mm) {
          mm.add('(min-width: 861px)', () => {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: '.orbit',
                start: 'center center',
                end: '+=140%',
                pin: true,
                scrub: 0.6,
              },
            });
            tl.fromTo(ring, { rotateY: 0, rotateX: -12 }, { rotateY: -360, rotateX: -4, ease: 'none' }).fromTo(
              '.orbit__core',
              { scale: 0.8, opacity: 0.4 },
              { scale: 1, opacity: 1, ease: 'none' },
              0,
            );
            return () => tl.kill();
          });
          mm.add('(max-width: 860px)', () => {
            const t = gsap.fromTo(
              ring,
              { rotateY: 40 },
              {
                rotateY: -320,
                ease: 'none',
                scrollTrigger: { trigger: '.orbit', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
              },
            );
            return () => t.kill();
          });
        }

        $$('.family').forEach((f) => {
          gsap.from(f, {
            ...P,
            rotateX: -18,
            y: 70,
            opacity: 0,
            transformOrigin: '50% 0%',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: f, start: 'top 90%' },
          });
          const logosInFam = $$('.logo', f);
          gsap.from(logosInFam, {
            ...P,
            rotateX: -80,
            y: 30,
            opacity: 0,
            transformOrigin: '50% 0%',
            duration: 0.9,
            stagger: 0.05,
            ease: 'expo.out',
            onComplete: tx(logosInFam),
            scrollTrigger: { trigger: f, start: 'top 80%' },
          });
        });

        /* work: stacked cards tip backwards as the next one lands */
        if (mm) {
          mm.add('(min-width: 861px)', () => {
            const cases = $$<HTMLElement>('.case');
            cases.forEach((c, i) => {
              c.style.setProperty('--i', String(i));
              const next = cases[i + 1];
              if (!next) return;
              const card = c.querySelector('.case__card');
              if (!card) return;
              gsap.to(card, {
                ...P,
                scale: 0.93,
                rotateX: 7,
                ease: 'none',
                scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 25%', scrub: true },
              });
            });
          });
        }

        /* hackathon chapters */
        $$('.chapter').forEach((ch) => {
          const textEl = ch.querySelector('.chapter__text');
          if (textEl) {
            gsap.from(textEl.children, {
              y: 36,
              opacity: 0,
              duration: 0.9,
              stagger: 0.06,
              ease: 'expo.out',
              scrollTrigger: { trigger: ch, start: 'top 75%' },
            });
          }
          const asideEl = ch.querySelector('.chapter__editorial-aside');
          if (asideEl) {
            gsap.from(asideEl.children, {
              y: 30,
              opacity: 0,
              duration: 0.95,
              stagger: 0.08,
              ease: 'expo.out',
              scrollTrigger: { trigger: ch, start: 'top 78%' },
            });
          }
          $$('.chapter__rule', ch).forEach((rule) => {
            gsap.from(rule, {
              scaleX: 0,
              duration: 1.1,
              ease: 'expo.out',
              scrollTrigger: { trigger: ch, start: 'top 78%' },
            });
          });
          const bgWord = ch.querySelector('.chapter__bg-word');
          if (bgWord) {
            gsap.fromTo(
              bgWord,
              { xPercent: -50, x: 90 },
              {
                x: -90,
                ease: 'none',
                scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          }
          const numEl = ch.querySelector('.chapter__n');
          if (numEl) {
            gsap.fromTo(
              numEl,
              { yPercent: 12 },
              {
                yPercent: -12,
                ease: 'none',
                scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          }
          $$('.shot', ch).forEach((s, i) => {
            gsap.fromTo(
              s,
              { ...P, rotateX: 24, y: 60, transformOrigin: '50% 100%' },
              {
                rotateX: 0,
                y: 0,
                duration: 1.3,
                ease: 'expo.out',
                delay: (i % 2) * 0.08,
                scrollTrigger: { trigger: s, start: 'top 92%' },
              },
            );
            const btn = s.querySelector('.shot__btn');
            if (btn) {
              gsap.fromTo(
                btn,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  duration: 1.2,
                  ease: 'expo.out',
                  delay: (i % 2) * 0.08,
                  scrollTrigger: { trigger: s, start: 'top 92%' },
                },
              );
            }
            const img = s.querySelector('img');
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.25 },
                {
                  scale: 1,
                  duration: 1.6,
                  ease: 'expo.out',
                  scrollTrigger: { trigger: s, start: 'top 92%' },
                },
              );
            }
          });
        });

        if (mm) {
          mm.add('(min-width: 861px)', () => {
            $$('.chapter__media:not(.chapter__media--single):not(.chapter__media--stack) .shot').forEach(
              (s, i) => {
                const btn = s.querySelector('.shot__btn');
                if (!btn) return;
                gsap.fromTo(
                  btn,
                  { y: i % 2 ? 50 : 0 },
                  {
                    y: i % 2 ? -50 : 0,
                    ease: 'none',
                    scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true },
                  },
                );
              },
            );
          });
        }

        /* footer name rolls faster while scrolling */
        const tracks = $$('.footer__track');
        ScrollTrigger.create({
          trigger: '.footer',
          start: 'top bottom',
          end: 'bottom bottom',
          onUpdate: (s) =>
            tracks.forEach((t) =>
              t
                .getAnimations()
                .forEach((a) => (a.playbackRate = 1 + Math.min(4, Math.abs(s.getVelocity()) / 400))),
            ),
        });

        $$<HTMLElement>('.cta__line').forEach((l) =>
          gsap.fromTo(
            l,
            { ...P, xPercent: 22 * Number(l.dataset.dir), rotateY: -20 * Number(l.dataset.dir) },
            {
              xPercent: 0,
              rotateY: 0,
              ease: 'none',
              scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'center center', scrub: true },
            },
          ),
        );

        gsap.from('.footer__mark', {
          ...P,
          yPercent: 30,
          rotateX: -40,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
        });

        $$<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
          if (!img.complete) {
            const onImgLoad = () => ScrollTrigger.refresh();
            img.addEventListener('load', onImgLoad, { once: true });
            cleanups.push(() => img.removeEventListener('load', onImgLoad));
          }
        });

        ScrollTrigger.refresh();
      });

      if (options.initialHash) {
        const targetEl = $<HTMLElement>(options.initialHash);
        if (targetEl) {
          requestAnimationFrame(() => scrollToTarget(targetEl));
        }
      }
    }

    /* ---------- preloader ---------- */
    const loader = $<HTMLElement>('.loader');
    const loadNum = $<HTMLElement>('#loadNum');

    function reveal() {
      if (disposed) return;
      document.body.classList.remove('is-loading');
      lenis?.start();

      if (reduced || options.skipPreloader) {
        loader?.remove();
        tx(TX)();
        initScroll();
        return;
      }

      ctx.add(() => {
        gsap
          .timeline()
          .to('.loader__logo', { scale: 0.6, rotate: -14, opacity: 0, duration: 0.6, ease: 'power3.in' })
          .to('.loader__name span', { yPercent: -110, stagger: 0.06, duration: 0.6, ease: 'power3.in' }, '<')
          .to('.loader__count', { opacity: 0, duration: 0.3 }, '<')
          .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power4.inOut' })
          .add(() => loader?.remove())
          .from(
            '.hero__word .ch',
            {
              yPercent: 115,
              rotateX: -90,
              transformPerspective: 800,
              transformOrigin: '50% 100%',
              duration: 1.1,
              stagger: 0.035,
              ease: 'expo.out',
              onComplete: tx('.hero__word .ch'),
            },
            '-=0.35',
          )
          .from('.hero__rule span', { scaleX: 0, duration: 1.3, ease: 'expo.inOut' }, '<0.25')
          .from('.hero__cols li', { y: 18, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'expo.out' }, '-=0.6')
          .from('.hero__mark', { opacity: 0, x: -10, duration: 0.6, ease: 'expo.out' }, '<0.2')
          .from('.hero__statement .wd > span', { yPercent: 110, duration: 0.9, stagger: 0.025, ease: 'expo.out' }, '<')
          .from('.topbar, .dock', { opacity: 0, y: -10, duration: 0.6 }, '<0.2')
          .from('.hero__scroll', { opacity: 0, y: 12, duration: 0.8, ease: 'expo.out' }, '<0.2')
          .add(initScroll, '<');
      });
    }

    async function boot() {
      if (options.skipPreloader) {
        reveal();
        return;
      }
      document.body.classList.add('is-loading');
      lenis?.stop();
      if (!reduced) {
        const t0 = performance.now();
        await new Promise<void>((done) => {
          const tick = () => {
            if (disposed) {
              done();
              return;
            }
            const p = Math.min(1, (performance.now() - t0) / 1300);
            const eased = 1 - Math.pow(1 - p, 3);
            if (loadNum) loadNum.textContent = String(Math.round(eased * 100)).padStart(3, '0');
            if (p < 1) {
              rafIds.push(requestAnimationFrame(tick));
            } else {
              done();
            }
          };
          rafIds.push(requestAnimationFrame(tick));
        });
      }
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      if (!disposed) reveal();
    }

    /* ---------- Marquee: duplicate track for seamless loop ---------- */
    $$('.marquee').forEach((m) => {
      if (m.querySelectorAll('.marquee__track').length < 2) {
        const orig = m.querySelector('.marquee__track');
        if (orig) {
          const clone = orig.cloneNode(true) as HTMLElement;
          clone.setAttribute('aria-hidden', 'true');
          m.appendChild(clone);
          cleanups.push(() => clone.remove());
        }
      }
    });

    /* ---------- NumberTicker ---------- */
    const fmtNum = (n: number, el: HTMLElement) => {
      const d = Number(el.dataset.decimals || 0);
      const v = el.dataset.format === 'in' ? Math.round(n).toLocaleString('en-IN') : n.toFixed(d);
      return (el.dataset.prefix || '') + v + (el.dataset.suffix || '');
    };

    const runTicker = (el: HTMLElement) => {
      const to = Number(el.dataset.to);
      if (reduced) {
        el.textContent = fmtNum(to, el);
        return;
      }
      const t0 = performance.now();
      const step = (t: number) => {
        if (disposed) return;
        const p = Math.min(1, (t - t0) / 1800);
        el.textContent = fmtNum(p === 1 ? to : to * (1 - Math.pow(2, -10 * p)), el);
        if (p < 1) rafIds.push(requestAnimationFrame(step));
      };
      rafIds.push(requestAnimationFrame(step));
    };

    $$<HTMLElement>('.ticker').forEach((el) => (el.textContent = fmtNum(0, el)));
    const tickIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          runTicker(e.target as HTMLElement);
          tickIO.unobserve(e.target);
        });
      },
      { threshold: 0.4 },
    );
    $$<HTMLElement>('.ticker').forEach((el) => tickIO.observe(el));
    cleanups.push(() => tickIO.disconnect());

    /* ---------- BlurFade + case "in" states ---------- */
    const fadeIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            fadeIO.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    $$<HTMLElement>('.fade, .case').forEach((el, i) => {
      if (el.classList.contains('fade')) el.style.transitionDelay = `${(i % 3) * 0.1}s`;
      fadeIO.observe(el);
    });
    cleanups.push(() => fadeIO.disconnect());

    /* ---------- Dock: magnification + active section ---------- */
    const dockItems = $$<HTMLElement>('.dock__item');
    if (fine && !reduced) {
      const BASE = 44;
      const MAG = 64;
      const DIST = 140;
      const list = $<HTMLElement>('.dock__list');
      let mouseX = Infinity;
      const sizes = dockItems.map(() => BASE);
      if (list) {
        const onMove = (e: PointerEvent) => (mouseX = e.clientX);
        const onLeave = () => (mouseX = Infinity);
        list.addEventListener('pointermove', onMove);
        list.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          list.removeEventListener('pointermove', onMove);
          list.removeEventListener('pointerleave', onLeave);
        });

        let dockRaf = 0;
        const loopDock = () => {
          if (disposed) return;
          dockItems.forEach((it, i) => {
            const r = it.getBoundingClientRect();
            const d = Math.abs(mouseX - (r.left + r.width / 2));
            const target = d > DIST ? BASE : BASE + (MAG - BASE) * (1 - d / DIST);
            sizes[i] += (target - sizes[i]) * 0.2;
            it.style.width = it.style.height = sizes[i].toFixed(1) + 'px';
          });
          dockRaf = requestAnimationFrame(loopDock);
        };
        dockRaf = requestAnimationFrame(loopDock);
        cleanups.push(() => cancelAnimationFrame(dockRaf));
      }
    }

    const secIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          dockItems.forEach((it) => {
            const on = it.getAttribute('href') === '#' + e.target.id;
            it.classList.toggle('is-active', on);
            if (on) it.setAttribute('aria-current', 'true');
            else it.removeAttribute('aria-current');
          });
          $$('.topbar__nav a').forEach((a) =>
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id),
          );
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', 'service', 'about', 'stack', 'work', 'hackathons', 'experience', 'contact'].forEach((id) => {
      const el = root.querySelector(`#${id}`);
      if (el) secIO.observe(el);
    });
    cleanups.push(() => secIO.disconnect());

    /* ---------- hackathon chapter tracker (HUD + index) ---------- */
    const chapters = $$<HTMLElement>('.chapter');
    const hudN = $<HTMLElement>('.hack__hud-n');
    const hudName = $<HTMLElement>('.hack__hud-name');
    const hudBar = $<HTMLElement>('.hack__hud-bar i');
    const indexLinks = $$<HTMLAnchorElement>('.hack__index a');
    const chIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const target = e.target as HTMLElement;
          const i = chapters.indexOf(target);
          if (hudN) hudN.textContent = String(i + 1).padStart(2, '0');
          if (hudName) hudName.textContent = target.dataset.name || '';
          if (hudBar) hudBar.style.transform = `scaleX(${(i + 1) / chapters.length})`;
          indexLinks.forEach((a, k) => a.classList.toggle('is-active', k === i));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    chapters.forEach((c) => chIO.observe(c));
    cleanups.push(() => chIO.disconnect());

    /* ---------- experience timeline: immediate 12% reveal + exact scroll-synced progress rail ---------- */
    const expHead = $<HTMLElement>('.experience .section__head');
    const tlStages = $$<HTMLElement>('.tl__stage');
    const tlRail = $<HTMLElement>('.tl__rail');
    const tlFill = $<HTMLElement>('.tl__fill');

    if (tlStages.length) {
      if (reduced) {
        expHead?.classList.add('is-visible');
        tlStages.forEach((st) => st.classList.add('is-visible', 'is-on'));
        if (tlFill) tlFill.style.transform = 'scaleY(1)';
      } else {
        const revealTarget = (el: Element) => {
          el.classList.add('is-visible');
          tlRevealIO.unobserve(el);
        };

        const tlRevealIO = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                revealTarget(entry.target);
              }
            });
          },
          { threshold: 0.12 },
        );

        if (expHead) tlRevealIO.observe(expHead);
        tlStages.forEach((st) => tlRevealIO.observe(st));
        cleanups.push(() => tlRevealIO.disconnect());

        const tlNodes = tlStages
          .map((st) => st.querySelector<HTMLElement>('.tl__node'))
          .filter((n): n is HTMLElement => Boolean(n));

        let tlRaf = 0;
        const syncTimeline = () => {
          tlRaf = 0;
          if (disposed || !tlRail || !tlFill) return;

          const vh = window.innerHeight;

          // Guarantee header & any stage with >= 12% visible (or already above viewport) reveals immediately
          if (expHead && !expHead.classList.contains('is-visible')) {
            const hr = expHead.getBoundingClientRect();
            if (hr.top <= vh * 0.9) revealTarget(expHead);
          }

          const railRect = tlRail.getBoundingClientRect();
          const firstNodeRect = tlNodes[0]?.getBoundingClientRect();
          const lastNodeRect = tlNodes[tlNodes.length - 1]?.getBoundingClientRect();

          const startY = firstNodeRect ? firstNodeRect.top + firstNodeRect.height / 2 : railRect.top;
          const endY = lastNodeRect ? lastNodeRect.top + lastNodeRect.height / 2 : railRect.bottom;
          const span = Math.max(1, endY - startY);
          const pivotY = vh * 0.68;

          const nodeProgress = Math.max(0, Math.min(1, (pivotY - startY) / span));
          const targetTipY = startY + nodeProgress * span;
          const railProgress =
            railRect.height > 0
              ? nodeProgress === 0
                ? 0
                : nodeProgress === 1
                  ? 1
                  : Math.max(0, Math.min(1, (targetTipY - railRect.top) / railRect.height))
              : 0;

          tlFill.style.transform = `scaleY(${railProgress.toFixed(4)})`;

          tlStages.forEach((st) => {
            if (!st.classList.contains('is-visible')) {
              const r = st.getBoundingClientRect();
              const visiblePx = Math.min(vh, r.bottom) - Math.max(0, r.top);
              const ratio = r.height > 0 ? visiblePx / r.height : 0;
              if (ratio >= 0.12 || r.top < 0) {
                revealTarget(st);
              }
            }

            const node = st.querySelector<HTMLElement>('.tl__node');
            if (!node) return;
            const nodeRect = node.getBoundingClientRect();
            const nodeCenterY = nodeRect.top + nodeRect.height / 2;
            const active = nodeProgress > 0 && targetTipY >= nodeCenterY - 2;
            st.classList.toggle('is-on', active);
          });
        };

        const scheduleTimelineSync = () => {
          if (!tlRaf) tlRaf = requestAnimationFrame(syncTimeline);
        };

        window.addEventListener('scroll', scheduleTimelineSync, { passive: true });
        window.addEventListener('resize', scheduleTimelineSync, { passive: true });
        if (lenis) lenis.on('scroll', scheduleTimelineSync);
        scheduleTimelineSync();

        cleanups.push(() => {
          window.removeEventListener('scroll', scheduleTimelineSync);
          window.removeEventListener('resize', scheduleTimelineSync);
          if (lenis) lenis.off('scroll', scheduleTimelineSync);
          if (tlRaf) cancelAnimationFrame(tlRaf);
        });
      }
    }

    /* ---------- photo lightbox ---------- */
    const box = $<HTMLDialogElement>('.lightbox');
    const boxImg = $<HTMLImageElement>('.lightbox__img');
    const boxCap = $<HTMLElement>('.lightbox__cap');
    const shots = $$<HTMLElement>('.shot');
    let shotIndex = 0;
    let opener: HTMLElement | null = null;

    const largest = (img: HTMLImageElement) => {
      const set = (img.getAttribute('srcset') || '')
        .split(',')
        .map((s) => s.trim().split(/\s+/)[0])
        .filter(Boolean);
      return set[set.length - 1] || img.src;
    };

    const showShot = (i: number) => {
      shotIndex = (i + shots.length) % shots.length;
      const fig = shots[shotIndex];
      const img = fig.querySelector('img');
      if (img && boxImg) {
        boxImg.src = largest(img);
        boxImg.alt = img.alt;
      }
      const chapter = fig.closest<HTMLElement>('.chapter');
      const cap = fig.querySelector('figcaption');
      if (boxCap) {
        boxCap.textContent = `${chapter ? chapter.dataset.name + ' · ' : ''}${cap?.textContent || ''}`;
      }
    };

    if (box) {
      shots.forEach((fig, i) => {
        const btn = fig.querySelector<HTMLButtonElement>('.shot__btn');
        if (!btn) return;
        const onClick = (e: MouseEvent) => {
          opener = e.currentTarget as HTMLElement;
          showShot(i);
          if (box.showModal) box.showModal();
          else box.setAttribute('open', '');
          lenis?.stop();
        };
        btn.addEventListener('click', onClick);
        cleanups.push(() => btn.removeEventListener('click', onClick));
      });

      const closeBox = () => {
        if (box.open) box.close();
      };
      const onClose = () => {
        lenis?.start();
        opener?.focus();
      };
      const onPrev = () => showShot(shotIndex - 1);
      const onNext = () => showShot(shotIndex + 1);
      const onBackdrop = (e: MouseEvent) => {
        if (e.target === box) closeBox();
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft') showShot(shotIndex - 1);
        if (e.key === 'ArrowRight') showShot(shotIndex + 1);
      };

      box.addEventListener('close', onClose);
      const closeBtn = $<HTMLButtonElement>('.lightbox__close');
      const prevBtn = $<HTMLButtonElement>('.lightbox__nav--prev');
      const nextBtn = $<HTMLButtonElement>('.lightbox__nav--next');
      closeBtn?.addEventListener('click', closeBox);
      prevBtn?.addEventListener('click', onPrev);
      nextBtn?.addEventListener('click', onNext);
      box.addEventListener('click', onBackdrop);
      box.addEventListener('keydown', onKey);
      cleanups.push(() => {
        box.removeEventListener('close', onClose);
        closeBtn?.removeEventListener('click', closeBox);
        prevBtn?.removeEventListener('click', onPrev);
        nextBtn?.removeEventListener('click', onNext);
        box.removeEventListener('click', onBackdrop);
        box.removeEventListener('keydown', onKey);
      });
    }

    /* ---------- pointer-driven 3D: hero tilt + spotlight, about card tilt ---------- */
    if (fine && !reduced) {
      const hero = $<HTMLElement>('.hero__stage');
      const lines = $$<HTMLElement>('.hero__title .line');
      if (hero && lines.length) {
        gsap.set(lines, { transformPerspective: 1200 });
        const rx = gsap.quickTo(lines, 'rotationX', { duration: 0.8, ease: 'power3' });
        const ry = gsap.quickTo(lines, 'rotationY', { duration: 0.8, ease: 'power3' });
        const onHeroMove = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          ry(nx * 10);
          rx(-ny * 8);
          hero.style.setProperty('--sx', `${(nx + 0.5) * 100}%`);
          hero.style.setProperty('--sy', `${(ny + 0.5) * 100}%`);
        };
        const onHeroLeave = () => {
          rx(0);
          ry(0);
        };
        hero.addEventListener('pointermove', onHeroMove);
        hero.addEventListener('pointerleave', onHeroLeave);
        cleanups.push(() => {
          hero.removeEventListener('pointermove', onHeroMove);
          hero.removeEventListener('pointerleave', onHeroLeave);
        });
      }

      const card = $<HTMLElement>('[data-tilt]');
      if (card) {
        const crx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
        const cry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
        const onCardMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          cry(nx * 14);
          crx(-ny * 12);
          card.style.setProperty('--glare', `${nx * 140}%`);
        };
        const onCardLeave = () => {
          crx(0);
          cry(0);
          card.style.setProperty('--glare', '-60%');
        };
        card.addEventListener('pointermove', onCardMove);
        card.addEventListener('pointerleave', onCardLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onCardMove);
          card.removeEventListener('pointerleave', onCardLeave);
        });
      }
    }

    /* ---------- custom cursor + hover preview card + magnetic buttons ---------- */
    if (fine && !reduced) {
      document.documentElement.classList.add('has-cursor');
      cleanups.push(() => document.documentElement.classList.remove('has-cursor'));

      const cursor = $<HTMLElement>('.cursor');
      const preview = $<HTMLElement>('.preview');
      const pvInner = $<HTMLElement>('.preview__inner');
      if (cursor && preview && pvInner) {
        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let cx = mx;
        let cy = my;
        let px = mx;
        let py = my;
        let lastX = mx;

        const onMove = (e: PointerEvent) => {
          mx = e.clientX;
          my = e.clientY;
          const t = e.target as HTMLElement | null;
          if (!t) return;
          const onShot = !!t.closest('.shot__btn');
          cursor.classList.toggle('is-link', !onShot && !!t.closest('a, button, .logo'));
          cursor.classList.toggle('on-dark', !!t.closest('.panel, .stats, .loader, .lightbox'));
          if (!t.closest('[data-preview]')) cursor.classList.toggle('is-view', onShot);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        cleanups.push(() => window.removeEventListener('pointermove', onMove));

        $$<HTMLElement>('[data-preview]').forEach((row) => {
          const onEnter = () => {
            pvInner.innerHTML = PREVIEWS[row.dataset.preview || ''] || '';
            preview.classList.add('is-on');
            cursor.classList.add('is-view');
          };
          const onLeave = () => {
            preview.classList.remove('is-on');
            cursor.classList.remove('is-view');
          };
          row.addEventListener('pointerenter', onEnter);
          row.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            row.removeEventListener('pointerenter', onEnter);
            row.removeEventListener('pointerleave', onLeave);
          });
        });

        let cursorRaf = 0;
        const loopCursor = () => {
          if (disposed) return;
          cx += (mx - cx) * 0.35;
          cy += (my - cy) * 0.35;
          px += (mx - px) * 0.15;
          py += (my - py) * 0.15;
          const vel = Math.max(-10, Math.min(10, (px - lastX) * 0.6));
          lastX = px;
          cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
          preview.style.transform = `translate3d(${px + 40}px, ${py - 120}px, 0)`;
          pvInner.style.setProperty('--tilt', vel.toFixed(2) + 'deg');
          cursorRaf = requestAnimationFrame(loopCursor);
        };
        cursorRaf = requestAnimationFrame(loopCursor);
        cleanups.push(() => cancelAnimationFrame(cursorRaf));
      }

      $$<HTMLElement>('[data-magnetic]').forEach((b) => {
        const onMove = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.18;
          const dy = (e.clientY - r.top - r.height / 2) * 0.3;
          b.style.transform = `translate(${Math.max(-8, Math.min(8, dx))}px, ${Math.max(-8, Math.min(8, dy))}px)`;
        };
        const onLeave = () => {
          b.style.transform = '';
        };
        b.addEventListener('pointermove', onMove);
        b.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          b.removeEventListener('pointermove', onMove);
          b.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    /* ---------- About video: play only while visible ---------- */
    const vid = $<HTMLVideoElement>('#loop');
    const toggle = $<HTMLButtonElement>('.about__toggle');
    if (vid && toggle) {
      let userPaused = reduced;
      const syncBtn = () => {
        toggle.textContent = vid.paused ? 'Play' : 'Pause';
        toggle.setAttribute('aria-pressed', String(vid.paused));
        toggle.setAttribute('aria-label', vid.paused ? 'Play video' : 'Pause video');
      };
      const vidIO = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !userPaused) {
            vid.preload = 'auto';
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        },
        { rootMargin: '200px' },
      );
      vidIO.observe(vid);
      const onToggle = () => {
        if (vid.paused) {
          userPaused = false;
          vid.play().catch(() => {});
        } else {
          userPaused = true;
          vid.pause();
        }
      };
      vid.addEventListener('play', syncBtn);
      vid.addEventListener('pause', syncBtn);
      toggle.addEventListener('click', onToggle);
      syncBtn();
      cleanups.push(() => {
        vidIO.disconnect();
        vid.removeEventListener('play', syncBtn);
        vid.removeEventListener('pause', syncBtn);
        toggle.removeEventListener('click', onToggle);
      });
    }

    /* ---------- copy email + toast ---------- */
    const toast = $<HTMLElement>('.toast');
    let toastTimer: number | undefined;
    const say = (msg: string) => {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('on');
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('on'), 1800);
    };
    const copyBtn = $<HTMLButtonElement>('#copyEmail');
    if (copyBtn) {
      const EMAIL_ADDRESS = 'jpavan2244@gmail.com';
      const onCopy = async () => {
        try {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
          say('Email copied');
        } catch {
          try {
            const ta = document.createElement('textarea');
            ta.value = EMAIL_ADDRESS;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            say(ok ? 'Email copied' : EMAIL_ADDRESS);
          } catch {
            say(EMAIL_ADDRESS);
          }
        }
      };
      copyBtn.addEventListener('click', onCopy);
      cleanups.push(() => {
        copyBtn.removeEventListener('click', onCopy);
        if (toastTimer) window.clearTimeout(toastTimer);
      });
    }

    /* ---------- IST clock + scroll progress + topbar state ---------- */
    const clock = $<HTMLElement>('#clock');
    const fmt = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    });
    const tickClock = () => {
      if (clock) clock.textContent = fmt.format(new Date());
    };
    tickClock();
    const clockInterval = window.setInterval(tickClock, 30000);
    cleanups.push(() => window.clearInterval(clockInterval));

    const bar = $<HTMLElement>('.progress span');
    const topbar = $<HTMLElement>('.topbar');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      topbar?.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    /* ---------- resize handling ---------- */
    let rz: number | undefined;
    let lastW = window.innerWidth;
    const onResize = () => {
      if (rz) window.clearTimeout(rz);
      rz = window.setTimeout(() => {
        if ((lastW <= 860) !== (window.innerWidth <= 860)) layoutRing();
        lastW = window.innerWidth;
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener('resize', onResize);
    cleanups.push(() => {
      window.removeEventListener('resize', onResize);
      if (rz) window.clearTimeout(rz);
    });

    boot();

    return () => {
      disposed = true;
      document.body.classList.remove('is-loading');
      rafIds.forEach((id) => cancelAnimationFrame(id));
      mm?.revert();
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      cleanups.forEach((fn) => fn());
    };
  }, [rootRef, options.skipPreloader, options.initialHash]);
}
