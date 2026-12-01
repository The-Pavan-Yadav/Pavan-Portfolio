import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import Lenis from 'lenis';

interface ContactViewProps {
  onBackToPortfolio: (hash?: string) => void;
}

const EMAIL = 'jpavan2244@gmail.com';
const EMAILJS_SERVICE_ID = 'service_txyvszo';
const EMAILJS_TEMPLATE_ID = 'template_lyjr3xa';
const EMAILJS_PUBLIC_KEY = 'wJNXJpu7hAeXNargo';
const DEFAULT_HELPER_TEXT = 'Your message will be delivered directly to my inbox.';
const SUCCESS_MESSAGE = "Message sent successfully. I'll get back to you soon.";
const HOME = { name: 'Amaravati, India', lat: 16.51, lon: 80.52 };

export function ContactView({ onBackToPortfolio }: ContactViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeWrapRef = useRef<HTMLDivElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const isSubmittingRef = useRef(false);
  const isMountedRef = useRef(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [badFields, setBadFields] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [statusText, setStatusText] = useState(DEFAULT_HELPER_TEXT);
  const [statusTone, setStatusTone] = useState<'idle' | 'ok' | 'err'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let lenisRaf = 0;
    let lenis: Lenis | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const raf = (t: number) => {
        if (disposed) return;
        lenis?.raf(t);
        lenisRaf = requestAnimationFrame(raf);
      };
      lenisRaf = requestAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to('.c-wipe', { scaleY: 0, duration: 0.9, ease: 'power4.inOut' })
          .from('.c-top', { y: -30, opacity: 0, duration: 0.8 }, '-=0.3')
          .from('.c-mail', { y: 20, opacity: 0, duration: 0.8 }, '<')
          .from('.c-line > span', { yPercent: 110, rotate: 3, duration: 1.1, stagger: 0.08 }, '<0.1')
          .from('.c-lede', { y: 20, opacity: 0, duration: 0.8 }, '<0.4')
          .from('.c-field', { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, '<0.1')
          .from('.c-actions, .c-socials', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '<0.2')
          .from('.c-gtitle, .c-gtext', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6)
          .from('.c-globe', { scale: 0.8, opacity: 0, rotate: -12, duration: 1.6 }, 0.7)
          .from('.c-legend li', { y: 12, opacity: 0, duration: 0.6, stagger: 0.06 }, 1.3);
      } else {
        const w = root.querySelector('.c-wipe');
        w?.remove();
      }
    }, root);

    /* ---------- dotted globe (2D canvas, orthographic projection) ---------- */
    const canvas = canvasRef.current;
    const wrap = globeWrapRef.current;
    let globeRaf = 0;
    let globeIO: IntersectionObserver | null = null;
    const cleanupListeners: Array<() => void> = [];

    if (canvas && wrap) {
      const ctx2d = canvas.getContext('2d');
      if (ctx2d) {
        const rad = (d: number) => (d * Math.PI) / 180;
        let land: Array<[number, number]> = [];
        let rotLon = -84;
        const tilt = rad(10);
        let size = 0;
        let dpr = 1;

        const resize = () => {
          const r = canvas.getBoundingClientRect();
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          size = r.width;
          canvas.width = Math.round(r.width * dpr);
          canvas.height = Math.round(r.height * dpr);
        };

        const project = (lat: number, lon: number, R: number, cx: number, cy: number) => {
          const la = rad(lat);
          const lo = rad(lon + rotLon);
          const x = Math.cos(la) * Math.sin(lo);
          const y = Math.sin(la);
          const z = Math.cos(la) * Math.cos(lo);
          const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
          const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
          return { x: cx + x * R, y: cy - y2 * R, z: z2 };
        };

        const t0 = performance.now();

        const draw = (now: number) => {
          const W = canvas.width;
          const H = canvas.height;
          if (!W || !H) return;
          const R = (Math.min(W, H) / 2) * 0.86;
          const cx = W / 2;
          const cy = H / 2;
          const time = (now - t0) / 1000;
          ctx2d.clearRect(0, 0, W, H);

          const g = ctx2d.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
          g.addColorStop(0, '#3a2620');
          g.addColorStop(0.6, '#1c1412');
          g.addColorStop(1, '#0e0b0a');
          ctx2d.fillStyle = g;
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, R, 0, Math.PI * 2);
          ctx2d.fill();

          ctx2d.strokeStyle = 'rgba(206,179,166,0.25)';
          ctx2d.lineWidth = 1.2 * dpr;
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, R, 0, Math.PI * 2);
          ctx2d.stroke();

          const dotR = Math.max(0.9, R / 260) * 1.0;
          for (const [lat, lon] of land) {
            const p = project(lat, lon, R, cx, cy);
            if (p.z <= 0) continue;
            ctx2d.globalAlpha = 0.25 + p.z * 0.75;
            ctx2d.fillStyle = '#ceb3a6';
            ctx2d.fillRect(p.x - dotR, p.y - dotR, dotR * 2, dotR * 2);
          }
          ctx2d.globalAlpha = 1;

          const p = project(HOME.lat, HOME.lon, R, cx, cy);
          if (p.z > 0) {
            const vis = Math.min(1, p.z * 2.2);
            const base = 4.6 * dpr;

            // Subtle warm ambient halo around Amaravati
            const halo = ctx2d.createRadialGradient(p.x, p.y, base * 0.5, p.x, p.y, base * 5.2);
            halo.addColorStop(0, `rgba(232,168,124,${0.32 * vis})`);
            halo.addColorStop(1, 'rgba(232,168,124,0)');
            ctx2d.fillStyle = halo;
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, base * 5.2, 0, Math.PI * 2);
            ctx2d.fill();

            // Dual staggered subtle pulse rings
            [0, 0.5].forEach((offset, idx) => {
              const t = ((time * 0.42 + offset) % 1);
              const ease = 1 - Math.pow(1 - t, 2);
              const alpha = Math.pow(1 - t, 1.8) * (idx === 0 ? 0.85 : 0.55) * vis;
              ctx2d.strokeStyle =
                idx === 0 ? `rgba(236,232,221,${alpha})` : `rgba(232,168,124,${alpha})`;
              ctx2d.lineWidth = 1.2 * dpr;
              ctx2d.beginPath();
              ctx2d.arc(p.x, p.y, base + ease * 18 * dpr, 0, Math.PI * 2);
              ctx2d.stroke();
            });

            // Marker ring & luminous core
            ctx2d.fillStyle = `rgba(232,168,124,${0.9 * vis})`;
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, base + 1.4 * dpr, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.fillStyle = `rgba(236,232,221,${vis})`;
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, base * 0.78, 0, Math.PI * 2);
            ctx2d.fill();

            if (size > 240) {
              const alignRight = p.x > cx + R * 0.25;
              ctx2d.font = `${11 * dpr}px "Geist Mono", monospace`;
              ctx2d.fillStyle = `rgba(236,232,221,${0.9 * vis})`;
              ctx2d.textAlign = alignRight ? 'right' : 'left';
              ctx2d.fillText(
                HOME.name.toUpperCase(),
                p.x + (alignRight ? -13 : 13) * dpr,
                p.y - 10 * dpr,
              );
            }
          }
        };

        let dragging = false;
        let lastX = 0;
        let vel = 0;
        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          wrap.setPointerCapture(e.pointerId);
        };
        const onMove = (e: PointerEvent) => {
          if (!dragging) return;
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          vel = dx * 0.25;
          rotLon += vel;
        };
        const onStop = () => {
          dragging = false;
        };
        wrap.addEventListener('pointerdown', onDown);
        wrap.addEventListener('pointermove', onMove);
        wrap.addEventListener('pointerup', onStop);
        wrap.addEventListener('pointercancel', onStop);
        cleanupListeners.push(() => {
          wrap.removeEventListener('pointerdown', onDown);
          wrap.removeEventListener('pointermove', onMove);
          wrap.removeEventListener('pointerup', onStop);
          wrap.removeEventListener('pointercancel', onStop);
        });

        let visible = true;
        globeIO = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
        });
        globeIO.observe(canvas);

        const loop = (now: number) => {
          if (disposed) return;
          if (visible) {
            if (!dragging && !reduced) {
              vel *= 0.94;
              rotLon += vel + 0.06;
            }
            draw(now);
          }
          globeRaf = requestAnimationFrame(loop);
        };

        resize();
        const onResize = () => {
          resize();
          if (reduced) draw(performance.now());
        };
        window.addEventListener('resize', onResize);
        cleanupListeners.push(() => window.removeEventListener('resize', onResize));

        fetch('/assets/data/globe-land.json')
          .then((r) => r.json())
          .then((d: Array<[number, number]>) => {
            if (disposed) return;
            land = d;
            if (reduced) draw(performance.now());
            else globeRaf = requestAnimationFrame(loop);
          })
          .catch(() => {
            if (!disposed) draw(performance.now());
          });
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(lenisRaf);
      cancelAnimationFrame(globeRaf);
      lenis?.destroy();
      ctx.revert();
      globeIO?.disconnect();
      cleanupListeners.forEach((fn) => fn());
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    const nextBad = {
      name: !trimmedName,
      email: !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail),
      message: !trimmedMsg,
    };
    setBadFields(nextBad);

    if (nextBad.name || nextBad.email || nextBad.message) {
      setStatusTone('err');
      setStatusText('Please fill in your name, a valid email address, and a message.');
      const firstId = nextBad.name ? 'f-name' : nextBad.email ? 'f-email' : 'f-msg';
      document.getElementById(firstId)?.focus();
      return;
    }

    sendBtnRef.current?.classList.remove('is-sent');
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setStatusTone('idle');
    setStatusText('Delivering your message…');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        },
      );

      if (!isMountedRef.current) return;

      setName('');
      setEmail('');
      setMessage('');
      setBadFields({});
      setStatusTone('ok');
      setStatusText(SUCCESS_MESSAGE);

      window.requestAnimationFrame(() => {
        const btn = sendBtnRef.current;
        if (btn) {
          btn.classList.remove('is-sent');
          void btn.offsetWidth;
          btn.classList.add('is-sent');
        }
      });
    } catch {
      if (!isMountedRef.current) return;
      setStatusTone('err');
      setStatusText('Unable to send your message right now. Please try again in a moment.');
    } finally {
      isSubmittingRef.current = false;
      if (isMountedRef.current) {
        setIsSubmitting(false);
      }
    }
  };

  const navLink = (hash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBackToPortfolio(hash);
  };

  return (
    <div ref={rootRef}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <div className="c-wipe" aria-hidden="true" />

      <header className="c-top">
        <a
          href="/"
          onClick={navLink()}
          className="c-top__mark"
          aria-label="Pavan Yadav, back to portfolio"
        >
          <img className="c-top__logo" src="/assets/logo/logo.svg" alt="" width={38} height={38} />
          Pavan Yadav
        </a>
        <nav aria-label="Main">
          <ul className="c-top__nav">
            <li>
              <a href="/#work" onClick={navLink('#work')}>
                Work
              </a>
            </li>
            <li>
              <a href="/#hackathons" onClick={navLink('#hackathons')}>
                Hackathons
              </a>
            </li>
            <li>
              <a href="/#about" onClick={navLink('#about')}>
                About
              </a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => e.preventDefault()} aria-current="page">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main" className="c-main">
        <section className="c-left" aria-labelledby="c-title">
          <a className="c-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <h1 id="c-title" className="c-title">
            <span className="c-line">
              <span>Got an AI idea</span>
            </span>
            <span className="c-line">
              <span>worth building?</span>
            </span>
            <span className="c-line">
              <span>Let’s talk it through</span>
            </span>
            <span className="c-line">
              <span className="c-accent">and ship it.</span>
            </span>
          </h1>
          <p className="c-lede">
            I’m open to AI engineering roles, internships, research collaborations and hackathon teams. Drop me a line
            and I’ll get back to you soon.
          </p>

          <form className="c-form" id="contactForm" noValidate onSubmit={handleSubmit}>
            <div className={`c-field${badFields.name ? ' is-bad' : ''}`}>
              <label htmlFor="f-name">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                </svg>
                Your name
              </label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                required
                value={name}
                aria-invalid={badFields.name ? 'true' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (badFields.name) setBadFields((prev) => ({ ...prev, name: false }));
                  if (statusTone !== 'idle') {
                    setStatusTone('idle');
                    setStatusText(DEFAULT_HELPER_TEXT);
                  }
                }}
              />
              <span className="c-line-fx" aria-hidden="true" />
            </div>

            <div className={`c-field${badFields.email ? ' is-bad' : ''}`}>
              <label htmlFor="f-email">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 6 8.5 7 8.5-7" />
                </svg>
                Your email
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                aria-invalid={badFields.email ? 'true' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (badFields.email) setBadFields((prev) => ({ ...prev, email: false }));
                  if (statusTone !== 'idle') {
                    setStatusTone('idle');
                    setStatusText(DEFAULT_HELPER_TEXT);
                  }
                }}
              />
              <span className="c-line-fx" aria-hidden="true" />
            </div>

            <div className={`c-field c-field--wide${badFields.message ? ' is-bad' : ''}`}>
              <label htmlFor="f-msg">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 5h16v11H8l-4 4V5Z" />
                  <path d="M8 9h8M8 12h5" />
                </svg>
                Your message
              </label>
              <textarea
                id="f-msg"
                name="message"
                rows={5}
                placeholder="Write your message here…"
                required
                value={message}
                aria-invalid={badFields.message ? 'true' : undefined}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (badFields.message) setBadFields((prev) => ({ ...prev, message: false }));
                  if (statusTone !== 'idle') {
                    setStatusTone('idle');
                    setStatusText(DEFAULT_HELPER_TEXT);
                  }
                }}
              />
              <span className="c-line-fx" aria-hidden="true" />
            </div>

            <div className="c-actions">
              <button
                type="submit"
                className={`c-send${isSubmitting ? ' is-loading' : ''}`}
                ref={sendBtnRef}
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <svg className="c-spin" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" opacity="0.25" />
                    <path d="M12 3a9 9 0 0 1 9 9" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12 20 4l-5 16-3-7-8-1Z" />
                    <path d="m12 13 8-9" />
                  </svg>
                )}
                <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
              </button>
              <p
                className={`c-status${statusTone === 'ok' ? ' is-ok' : statusTone === 'err' ? ' is-err' : ''}`}
                role="status"
                aria-live="polite"
              >
                {statusText}
              </p>
            </div>
          </form>

          <ul className="c-socials">
            <li>
              <a
                href="https://www.linkedin.com/in/pavan-jala/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/assets/tech/linkedin.svg" alt="" width={18} height={18} />
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://github.com/The-Pavan-Yadav" target="_blank" rel="noopener noreferrer">
                <img src="/assets/tech/github.svg" alt="" width={18} height={18} className="c-invert" />
                GitHub
              </a>
            </li>
            <li>
              <a href="/assets/resume/Pavan_Yadav_CV.pdf" download="Pavan_Yadav_CV.pdf">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </section>

        <section className="c-right" aria-labelledby="g-title">
          <h2 id="g-title" className="c-gtitle">
            Building from Amaravati.
          </h2>
          <p className="c-gtext">
            Based in Amaravati, Andhra Pradesh, and studying Computer Science at VIT-AP University. I build digital
            experiences at the intersection of technology, creativity and real-world problem-solving. Rooted locally,
            building without boundaries.
          </p>
          <div className="c-globe" ref={globeWrapRef}>
            <canvas
              id="globe"
              ref={canvasRef}
              role="img"
              aria-label="A rotating dotted globe centered on India, marking Amaravati, India"
            />
            <p className="c-hint" aria-hidden="true">
              drag to spin
            </p>
          </div>
          <ul className="c-legend">
            <li>
              <span className="dot dot--home" aria-hidden="true" />
              Amaravati, India · Based here
            </li>
          </ul>
        </section>
      </main>

      <footer className="c-foot">
        <a href="/" onClick={navLink()} className="c-back">
          ← Back to portfolio
        </a>
        <p>© 2026 Pavan Yadav</p>
      </footer>
    </div>
  );
}
