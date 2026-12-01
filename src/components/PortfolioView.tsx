import React, { useRef } from 'react';
import { usePortfolioEngine } from '../hooks/usePortfolioEngine';
import { WorkSection } from './WorkSection';
import { HackathonsSection } from './HackathonsSection';

interface PortfolioViewProps {
  onOpenContact: () => void;
  skipPreloader?: boolean;
  initialHash?: string | null;
}

export function PortfolioView({
  onOpenContact,
  skipPreloader = false,
  initialHash = null,
}: PortfolioViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  usePortfolioEngine(rootRef, { skipPreloader, initialHash });

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenContact();
  };

  return (
    <div ref={rootRef}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <div className="progress" aria-hidden="true">
        <span />
      </div>

      {!skipPreloader && (
        <div className="loader" role="status" aria-live="polite">
          <svg className="loader__logo" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="ll-fold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6E4236" />
                <stop offset="1" stopColor="#C79A86" />
              </linearGradient>
            </defs>
            <path className="ll-l" d="M16 52 V12 H25 V52 Z" fill="#ECE8DD" />
            <path
              className="ll-r"
              d="M25 12 H37 C46.5 12 52 17.5 52 25 C52 32.5 46.5 38 37 38 H25 V30 H36.5 C41.2 30 43.5 28 43.5 25 C43.5 22 41.2 20 36.5 20 H25 Z"
              fill="url(#ll-fold)"
            />
            <path
              className="ll-s"
              d="M33.5 20 C33.95 23.3 34.7 24.05 38 24.5 C34.7 24.95 33.95 25.7 33.5 29 C33.05 25.7 32.3 24.95 29 24.5 C32.3 24.05 33.05 23.3 33.5 20 Z"
              fill="#F3CDB0"
            />
          </svg>
          <div className="loader__name" aria-hidden="true">
            <span>Pavan</span>
            <span>Yadav</span>
          </div>
          <p className="loader__count">
            <span id="loadNum">000</span>
            <i>%</i>
          </p>
          <p className="sr-only">Loading portfolio</p>
        </div>
      )}

      <div className="cursor" aria-hidden="true">
        <span className="cursor__dot" />
        <span className="cursor__label">View</span>
      </div>
      <div className="preview" aria-hidden="true">
        <div className="preview__inner" />
      </div>

      {/* Magic UI Dock */}
      <nav className="dock" aria-label="Sections">
        <ul className="dock__list">
          <li>
            <a href="#top" className="dock__item" aria-label="Home" data-label="Home">
              <svg viewBox="0 0 24 24">
                <path d="M3 11.5 12 4l9 7.5" />
                <path d="M5.5 10v9.5h13V10" />
              </svg>
            </a>
          </li>
          <li className="dock__hide-sm">
            <a href="#service" className="dock__item" aria-label="Services" data-label="Service">
              <svg viewBox="0 0 24 24">
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 13 9 5 9-5" />
              </svg>
            </a>
          </li>
          <li>
            <a href="#about" className="dock__item" aria-label="About" data-label="About">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
            </a>
          </li>
          <li className="dock__hide-sm">
            <a href="#stack" className="dock__item" aria-label="Tech stack" data-label="Stack">
              <svg viewBox="0 0 24 24">
                <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" />
                <path d="m4 7.4 8 4.6 8-4.6M12 12v9.2" />
              </svg>
            </a>
          </li>
          <li>
            <a href="#work" className="dock__item" aria-label="Work" data-label="Work">
              <svg viewBox="0 0 24 24">
                <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
              </svg>
            </a>
          </li>
          <li>
            <a href="#hackathons" className="dock__item" aria-label="Hackathons" data-label="Hackathons">
              <svg viewBox="0 0 24 24">
                <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                <path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
                <path d="M12 14v3M8.5 20h7" />
              </svg>
            </a>
          </li>
          <li className="dock__hide-sm">
            <a href="#experience" className="dock__item" aria-label="Experience" data-label="Experience">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5h6v2" />
                <path d="M3 12h18" />
              </svg>
            </a>
          </li>
          <li className="dock__sep" aria-hidden="true" />
          <li>
            <a href="#contact" className="dock__item dock__item--accent" aria-label="Contact" data-label="Contact">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3.5 6 8.5 7 8.5-7" />
              </svg>
            </a>
          </li>
        </ul>
      </nav>

      <header className="topbar">
        <a href="#top" className="topbar__mark" aria-label="Pavan Yadav, home">
          <img className="topbar__logo" src="/assets/logo/logo.svg" alt="" width={38} height={38} />
          Pavan Yadav
        </a>
        <nav className="topbar__nav" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#hackathons">Hackathons</a>
          <a href="#stack">Stack</a>
        </nav>
        <a className="topbar__cta" href="/contact" onClick={handleContactClick}>
          Let’s connect <span aria-hidden="true">→</span>
        </a>
      </header>

      <main id="main">
        {/* 01 HERO */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__stage">
            <div className="hero__spot" aria-hidden="true" />
            <h1 id="hero-title" className="hero__title" aria-label="Pavan Yadav">
              <span className="line" aria-hidden="true">
                <span className="hero__word" data-split="">
                  Pavan
                </span>
                <span className="hero__gap"> </span>
                <span className="hero__word hero__word--accent" data-split="">
                  Yadav
                </span>
              </span>
            </h1>
            <div className="hero__rule" aria-hidden="true">
              <span />
            </div>
            <ul className="hero__cols">
              <li>
                <b>Full-Stack Developer</b>
                <span>Web · AI · Digital Products</span>
              </li>
              <li>
                <b>Cybersecurity &amp; AI Student</b>
                <span>VIT-AP University · CSE</span>
              </li>
              <li>
                <b>Hackathon Winner</b>
                <span>1st Place · SustainX</span>
              </li>
            </ul>
            <p className="hero__statement">
              <span className="hero__mark" aria-hidden="true">
                /
              </span>
              <span className="split-reveal">
                I build intelligent, secure and impactful digital products — where full-stack development meets
                artificial intelligence and cybersecurity.
              </span>
            </p>
            <p className="hero__scroll mono" aria-hidden="true">
              <span />
              Scroll
            </p>
          </div>
        </section>

        {/* 02 STATS STRIP */}
        <section className="stats" aria-label="Key numbers">
          <div className="marquee" style={{ ['--duration' as string]: '46s' }}>
            <ul className="marquee__track">
              <li>
                <b>1st</b>
                <span>SUSTAINX HACKATHON WINNER</span>
              </li>
              <li>
                <b className="ticker" data-to="12000" data-prefix="₹" data-format="in">
                  0
                </b>
                <span>TEAM PRIZE MONEY WON</span>
              </li>
              <li>
                <b>NASA</b>
                <span>HACKATHON PARTICIPANT</span>
              </li>
              <li>
                <b>ISRO</b>
                <span>CERTIFICATIONS</span>
              </li>
              <li>
                <b>AI</b>
                <span>POWERED PROJECTS</span>
              </li>
              <li>
                <b>VIT</b>
                <span>CSE CYBERSECURITY</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 03 MISSION */}
        <section className="mission" aria-labelledby="mission-title">
          <div className="mission__sticky">
            <p className="eyebrow mono" id="mission-title">
              /MISSION
            </p>
            <p className="reveal-text">
              I build AI that does real work. Agents that reason, retrieve and act. Pipelines that answer from the right
              documents. And the full-stack products that put them in people’s hands.
            </p>
          </div>
        </section>

        {/* 04 SERVICE */}
        <section className="section service" id="service" aria-labelledby="service-title">
          <div className="ghost" aria-hidden="true">
            SERVICE
          </div>
          <header className="section__head">
            <h2 id="service-title" className="label">
              /SERVICE
            </h2>
            <p className="section__note">Three things I do well, and the work that proves each one.</p>
          </header>
          <ol className="rows">
            <li className="row" data-preview="agents">
              <span className="row__idx mono">01</span>
              <div className="row__body">
                <h3 className="row__title">AI Agents &amp; LLMs</h3>
                <p className="row__text">
                  Agentic workflows, tool calling and structured orchestration on Ollama, Qwen, OpenAI and Gemini.
                </p>
              </div>
              <span className="row__arrow" aria-hidden="true">
                ↗
              </span>
            </li>
            <li className="row" data-preview="rag">
              <span className="row__idx mono">02</span>
              <div className="row__body">
                <h3 className="row__title">RAG &amp; Voice AI</h3>
                <p className="row__text">
                  Retrieval with chunking, embeddings and vector search, plus speech in and out with LiveKit and
                  speech-to-text.
                </p>
              </div>
              <span className="row__arrow" aria-hidden="true">
                ↗
              </span>
            </li>
            <li className="row" data-preview="stack">
              <span className="row__idx mono">03</span>
              <div className="row__body">
                <h3 className="row__title">Full Stack &amp; MLOps</h3>
                <p className="row__text">
                  FastAPI, React, Next.js and Node.js products, with MLflow, DVC, Docker and CI/CD behind them.
                </p>
              </div>
              <span className="row__arrow" aria-hidden="true">
                ↗
              </span>
            </li>
          </ol>
          <div className="bring">
            <h3 className="bring__title">What I bring to your team</h3>
            <ul className="bring__grid">
              <li className="card fade">
                <span className="mono">A</span>
                <h4>Build from concept to deployment</h4>
                <p>
                  Transform ideas into functional digital products through full-stack development, intuitive interfaces
                  and scalable architecture.
                </p>
              </li>
              <li className="card fade">
                <span className="mono">B</span>
                <h4>Think intelligently. Build securely.</h4>
                <p>
                  Combine AI-driven innovation with a security-first mindset to create intelligent, reliable and
                  meaningful solutions.
                </p>
              </li>
              <li className="card fade">
                <span className="mono">C</span>
                <h4>Turn challenges into outcomes</h4>
                <p>
                  Collaborate, adapt and execute under pressure — bringing a hackathon-winning mindset to real-world
                  problem-solving.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* 05 ABOUT */}
        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="ghost" aria-hidden="true">
            ABOUT
          </div>
          <header className="section__head">
            <h2 id="about-title" className="label">
              /ABOUT
            </h2>
          </header>
          <div className="about__grid">
            <div className="about__left">
              <figure className="about__media" data-tilt="">
                <video
                  id="loop"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/assets/img/pavan-poster.jpg"
                  aria-label="Personal branding video of Pavan Yadav"
                >
                  <source
                    src="/assets/aistudio/Generated_Video_December_01__2026_-_1_56AM_37e9380b.mp4"
                    type="video/mp4"
                  />
                </video>
                <button type="button" className="about__toggle mono" aria-pressed="false">
                  Pause
                </button>
              </figure>
            </div>
            <div className="about__right">
              <p className="about__lede split-reveal">
                I build AI that does real work, and I like shipping it end to end.
              </p>
              <div className="about__beats">
                <article className="beat">
                  <p className="mono beat__k">
                    <span>01</span>The student
                  </p>
                  <p className="beat__t">
                    I’m pursuing Computer Science and Engineering with a specialization in Cybersecurity at VIT-AP
                    University. Beyond the classroom, I explore artificial intelligence, software engineering and the
                    technology shaping our digital future.
                  </p>
                </article>
                <article className="beat">
                  <p className="mono beat__k">
                    <span>02</span>The builder
                  </p>
                  <p className="beat__t">
                    I turn curiosity into code and ideas into experiences. From intelligent healthcare platforms to
                    interactive web applications, I enjoy building products where thoughtful design meets meaningful
                    functionality.
                  </p>
                </article>
                <article className="beat">
                  <p className="mono beat__k">
                    <span>03</span>The competitor
                  </p>
                  <p className="beat__t">
                    My first hackathon ended with a first-place finish at SustainX and a ₹12,000 team prize. From campus
                    innovation challenges to NASA Space Apps, I embrace opportunities to collaborate, experiment and
                    build under pressure.
                  </p>
                </article>
              </div>
              <div className="findme">
                <p className="mono findme__k">Find me</p>
                <ul className="findme__row">
                  <li>
                    <a
                      className="icon3d"
                      href="https://github.com/The-Pavan-Yadav"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub (opens in a new tab)"
                      data-tip="GitHub"
                    >
                      <img src="/assets/tech/github.svg" alt="" width={26} height={26} />
                    </a>
                  </li>
                  <li>
                    <a
                      className="icon3d"
                      href="https://www.linkedin.com/in/pavan-jala/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn (opens in a new tab)"
                      data-tip="LinkedIn"
                    >
                      <img src="/assets/tech/linkedin.svg" alt="" width={26} height={26} />
                    </a>
                  </li>
                  <li>
                    <a
                      className="icon3d"
                      href="mailto:jpavan2244@gmail.com"
                      aria-label="Email jpavan2244@gmail.com"
                      data-tip="Email"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3.5 6 8.5 7 8.5-7" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 05b TECH STACK */}
        <section className="section techstack" id="stack" aria-labelledby="stack-title">
          <div className="ghost" aria-hidden="true">
            STACK
          </div>
          <header className="section__head">
            <h2 id="stack-title" className="label">
              /STACK
            </h2>
            <p className="section__note">
              The tools behind the work. Keep scrolling to spin the stack, then hover any logo to see where I use it.
            </p>
          </header>
          <div className="orbit" aria-hidden="true">
            <div className="orbit__stage">
              <div className="orbit__ring" />
              <div className="orbit__core">
                <p className="orbit__big">
                  <span className="ticker" data-to="42">
                    0
                  </span>
                </p>
                <p className="mono">tools · 7 families</p>
              </div>
            </div>
          </div>
          <div className="families">
            <article className="family">
              <h3 className="family__t">
                <span className="mono">01</span>AI &amp; LLMs
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Running open models locally for agent work">
                  <img src="/assets/tech/ollama.svg" alt="" loading="lazy" />
                  <span>Ollama</span>
                </li>
                <li className="logo" data-note="Reasoning model behind SupportIQ">
                  <img src="/assets/tech/qwen.svg" alt="" loading="lazy" />
                  <span>Qwen</span>
                </li>
                <li className="logo" data-note="Hosted models for agentic workflows">
                  <img src="/assets/tech/openai.svg" alt="" loading="lazy" />
                  <span>OpenAI API</span>
                </li>
                <li className="logo" data-note="Hosted models for agentic workflows">
                  <img src="/assets/tech/gemini.svg" alt="" loading="lazy" />
                  <span>Gemini API</span>
                </li>
                <li className="logo" data-note="Federated learning for healthcare data">
                  <img src="/assets/tech/tensorflow.svg" alt="" loading="lazy" />
                  <span>TensorFlow Federated</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">02</span>Voice &amp; Realtime
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Real-time communication in SupportIQ">
                  <img src="/assets/tech/livekit.svg" alt="" loading="lazy" />
                  <span>LiveKit</span>
                </li>
                <li className="logo" data-note="Low-latency audio and video in the browser">
                  <img src="/assets/tech/webrtc.svg" alt="" loading="lazy" />
                  <span>WebRTC</span>
                </li>
                <li className="logo logo--mono" data-note="Speech and language models">
                  <b aria-hidden="true">S</b>
                  <span>Sarvam AI</span>
                </li>
                <li className="logo logo--mono" data-note="Conversational video">
                  <b aria-hidden="true">T</b>
                  <span>Tavus AI</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">03</span>Languages
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Main language for AI and backends">
                  <img src="/assets/tech/python.svg" alt="" loading="lazy" />
                  <span>Python</span>
                </li>
                <li className="logo" data-note="Front ends and Node.js services">
                  <img src="/assets/tech/javascript.svg" alt="" loading="lazy" />
                  <span>JavaScript</span>
                </li>
                <li className="logo" data-note="Spring Boot backends">
                  <img src="/assets/tech/java.svg" alt="" loading="lazy" />
                  <span>Java</span>
                </li>
                <li className="logo" data-note="Systems fundamentals">
                  <img src="/assets/tech/cplusplus.svg" alt="" loading="lazy" />
                  <span>C / C++</span>
                </li>
                <li className="logo" data-note="The web’s building blocks">
                  <img src="/assets/tech/html5.svg" alt="" loading="lazy" />
                  <span>HTML</span>
                </li>
                <li className="logo" data-note="The web’s building blocks">
                  <img src="/assets/tech/css3.svg" alt="" loading="lazy" />
                  <span>CSS</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">04</span>Backend
              </h3>
              <ul className="logos">
                <li className="logo" data-note="API layer for SupportIQ and ChiefOS">
                  <img src="/assets/tech/fastapi.svg" alt="" loading="lazy" />
                  <span>FastAPI</span>
                </li>
                <li className="logo" data-note="Lightweight Python services">
                  <img src="/assets/tech/flask.svg" alt="" loading="lazy" />
                  <span>Flask</span>
                </li>
                <li className="logo" data-note="Backends at Websico and Vyapara Setu">
                  <img src="/assets/tech/nodejs.svg" alt="" loading="lazy" />
                  <span>Node.js</span>
                </li>
                <li className="logo" data-note="REST services at Websico">
                  <img src="/assets/tech/express.svg" alt="" loading="lazy" />
                  <span>Express.js</span>
                </li>
                <li className="logo" data-note="Java backends with JPA and Hibernate">
                  <img src="/assets/tech/spring.svg" alt="" loading="lazy" />
                  <span>Spring Boot</span>
                </li>
                <li className="logo" data-note="Java build tooling">
                  <img src="/assets/tech/maven.svg" alt="" loading="lazy" />
                  <span>Maven</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">05</span>Frontend
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Vyapara Setu and Websico apps">
                  <img src="/assets/tech/react.svg" alt="" loading="lazy" />
                  <span>React.js</span>
                </li>
                <li className="logo" data-note="ChiefOS front end">
                  <img src="/assets/tech/nextjs.svg" alt="" loading="lazy" />
                  <span>Next.js</span>
                </li>
                <li className="logo" data-note="Fast front-end builds">
                  <img src="/assets/tech/vite.svg" alt="" loading="lazy" />
                  <span>Vite</span>
                </li>
                <li className="logo" data-note="Consistent UI styling">
                  <img src="/assets/tech/tailwind.svg" alt="" loading="lazy" />
                  <span>Tailwind CSS</span>
                </li>
                <li className="logo" data-note="Client-side routing">
                  <img src="/assets/tech/reactrouter.svg" alt="" loading="lazy" />
                  <span>React Router</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">06</span>Data
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Database layer for SupportIQ">
                  <img src="/assets/tech/postgresql.svg" alt="" loading="lazy" />
                  <span>PostgreSQL</span>
                </li>
                <li className="logo" data-note="Document storage">
                  <img src="/assets/tech/mongodb.svg" alt="" loading="lazy" />
                  <span>MongoDB</span>
                </li>
                <li className="logo" data-note="Relational storage">
                  <img src="/assets/tech/mysql.svg" alt="" loading="lazy" />
                  <span>MySQL</span>
                </li>
                <li className="logo" data-note="Python ORM">
                  <img src="/assets/tech/sqlalchemy.svg" alt="" loading="lazy" />
                  <span>SQLAlchemy</span>
                </li>
                <li className="logo" data-note="Java ORM">
                  <img src="/assets/tech/hibernate.svg" alt="" loading="lazy" />
                  <span>Hibernate</span>
                </li>
              </ul>
            </article>
            <article className="family">
              <h3 className="family__t">
                <span className="mono">07</span>MLOps, Cloud &amp; Tools
              </h3>
              <ul className="logos">
                <li className="logo" data-note="Experiment tracking">
                  <img src="/assets/tech/mlflow.svg" alt="" loading="lazy" />
                  <span>MLflow</span>
                </li>
                <li className="logo" data-note="Data and model versioning">
                  <img src="/assets/tech/dvc.svg" alt="" loading="lazy" />
                  <span>DVC</span>
                </li>
                <li className="logo" data-note="Reproducible environments">
                  <img src="/assets/tech/docker.svg" alt="" loading="lazy" />
                  <span>Docker</span>
                </li>
                <li className="logo" data-note="CI/CD automation">
                  <img src="/assets/tech/githubactions.svg" alt="" loading="lazy" />
                  <span>GitHub Actions</span>
                </li>
                <li className="logo" data-note="Metrics for deployed systems">
                  <img src="/assets/tech/prometheus.svg" alt="" loading="lazy" />
                  <span>Prometheus</span>
                </li>
                <li className="logo" data-note="Monitoring dashboards">
                  <img src="/assets/tech/grafana.svg" alt="" loading="lazy" />
                  <span>Grafana</span>
                </li>
                <li className="logo" data-note="Cloud deployment">
                  <img src="/assets/tech/aws.svg" alt="" loading="lazy" />
                  <span>AWS</span>
                </li>
                <li className="logo" data-note="Front-end deployment">
                  <img src="/assets/tech/vercel.svg" alt="" loading="lazy" />
                  <span>Vercel</span>
                </li>
                <li className="logo" data-note="Version control and code review">
                  <img src="/assets/tech/git.svg" alt="" loading="lazy" />
                  <span>Git</span>
                </li>
                <li className="logo" data-note="Code hosting and collaboration">
                  <img src="/assets/tech/github.svg" alt="" loading="lazy" />
                  <span>GitHub</span>
                </li>
                <li className="logo" data-note="API testing">
                  <img src="/assets/tech/postman.svg" alt="" loading="lazy" />
                  <span>Postman</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* 06 WORK */}
        <WorkSection />

        {/* 07 HACKATHONS */}
        <HackathonsSection />

        {/* 08 EXPERIENCE */}
        <section className="section experience" id="experience" aria-labelledby="exp-title">
          <div className="panel">
            <div className="ghost ghost--dark" aria-hidden="true">
              EXPERIENCE
            </div>
            <header className="section__head">
              <h2 id="exp-title" className="label">
                /EXPERIENCE
              </h2>
              <p className="section__note mono">2026 — present</p>
            </header>
            <div className="tl">
              <div className="tl__rail" aria-hidden="true">
                <span className="tl__fill" />
              </div>
              <ol className="tl__list">
                <li className="tl__stage">
                  <span className="tl__node mono" aria-hidden="true">
                    01
                  </span>
                  <article className="tl__card">
                    <p className="tl__k mono">Stage 01 · Ongoing</p>
                    <h3>Independent Full-Stack Developer</h3>
                    <p className="tl__org">Personal Projects &amp; Open Source</p>
                    <p className="tl__txt">
                      Building modern web applications, AI-powered solutions and security-focused tools from concept to
                      deployment.
                    </p>
                  </article>
                </li>
                <li className="tl__stage">
                  <span className="tl__node mono" aria-hidden="true">
                    02
                  </span>
                  <article className="tl__card">
                    <p className="tl__k mono">Stage 02 · Aug 2026 — Present</p>
                    <h3>Computer Science &amp; Engineering</h3>
                    <p className="tl__org">VIT-AP University · Cybersecurity</p>
                    <p className="tl__txt">
                      Pursuing B.Tech in Cybersecurity while exploring artificial intelligence, software engineering and
                      secure digital systems.
                    </p>
                  </article>
                </li>
                <li className="tl__stage">
                  <span className="tl__node mono" aria-hidden="true">
                    03
                  </span>
                  <article className="tl__card">
                    <p className="tl__k mono">Stage 03 · 2026</p>
                    <h3>Hackathon Winner</h3>
                    <p className="tl__org">Team Eco Forge · V-TAPP SustainX</p>
                    <p className="tl__txt">
                      Won first place and a ₹12,000 team prize for United Medication, an integrated digital healthcare
                      platform.
                    </p>
                  </article>
                </li>
                <li className="tl__stage">
                  <span className="tl__node mono" aria-hidden="true">
                    04
                  </span>
                  <article className="tl__card">
                    <p className="tl__k mono">Stage 04 · Ongoing</p>
                    <h3>Community &amp; Collaboration</h3>
                    <p className="tl__org">Student Innovation</p>
                    <p className="tl__txt">
                      Connecting with fellow developers, contributing to student communities and collaborating on
                      technology-driven solutions.
                    </p>
                  </article>
                </li>
                <li className="tl__stage tl__stage--next">
                  <span className="tl__node mono" aria-hidden="true">
                    →
                  </span>
                  <article className="tl__card">
                    <p className="tl__k mono">Next Stage</p>
                    <h3>What’s next?</h3>
                    <p className="tl__txt">
                      Open to internships, meaningful collaborations and new challenges in technology.
                    </p>
                    <p className="tl__cta">
                      <a href="#contact">Let’s connect ↗</a>
                    </p>
                  </article>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 09 FINAL CTA */}
        <section className="section cta" id="contact" aria-labelledby="cta-title">
          <div className="ghost" aria-hidden="true">
            CONTACT
          </div>
          <p className="label">/CONTACT</p>
          <h2 id="cta-title" className="cta__title">
            <span className="cta__line" data-dir="-1">
              Let’s build
            </span>
            <span className="cta__line" data-dir="1">
              something that
            </span>
            <span className="cta__line cta__line--accent" data-dir="-1">
              works.
            </span>
          </h2>
          <p className="cta__text">
            I’m open to AI engineering roles, internships and research collaborations. Email is the fastest way to reach
            me.
          </p>
          <div className="cta__actions">
            <a className="btn-shimmer btn-shimmer--lg" href="mailto:jpavan2244@gmail.com" data-magnetic="">
              <span className="btn-shimmer__spark" aria-hidden="true" />
              <span className="btn-shimmer__label">Let’s connect ↗</span>
            </a>
            <button type="button" className="btn-ghost" id="copyEmail">
              Copy email
            </button>
            <a className="btn-ghost" href="/assets/resume/Pavan_Yadav_CV.pdf" download="Pavan_Yadav_CV.pdf">
              Download résumé
            </a>
          </div>
          <ul className="socials mono">
            <li>
              <a
                href="https://www.linkedin.com/in/pavan-jala/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/assets/tech/linkedin.svg" alt="" width={18} height={18} />
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href="https://github.com/The-Pavan-Yadav" target="_blank" rel="noopener noreferrer">
                <img src="/assets/tech/github.svg" alt="" width={18} height={18} />
                GitHub ↗
              </a>
            </li>
            <li>
              <a href="mailto:jpavan2244@gmail.com">Email ↗</a>
            </li>
          </ul>
          <div className="cv-cta">
            <a
              className="btn-shimmer cv-cta__btn"
              href="/assets/resume/Pavan_Yadav_CV.pdf"
              download="Pavan_Yadav_CV.pdf"
              data-magnetic=""
            >
              <span className="btn-shimmer__spark" aria-hidden="true" />
              <span className="cv-cta__label">Download CV</span>
              <svg className="cv-cta__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <p className="cv-cta__meta mono">Full CV · 2 pages · PDF</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__row mono">
          <p className="footer__brand">
            <img src="/assets/logo/logo.svg" alt="" width={22} height={22} />© 2026 Pavan Yadav
          </p>
          <p>
            Vijayawada, IN · <span id="clock">--:--</span> IST
          </p>
          <p className="footer__links">
            <a href="https://github.com/The-Pavan-Yadav" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
            ·{' '}
            <a
              href="https://www.linkedin.com/in/pavan-jala/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>{' '}
            · <a href="mailto:jpavan2244@gmail.com">Email</a>
          </p>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="footer__mark" aria-hidden="true">
          <div className="footer__track">
            <span>Pavan Yadav</span>
            <i>✦</i>
            <span>Pavan Yadav</span>
            <i>✦</i>
          </div>
          <div className="footer__track">
            <span>Pavan Yadav</span>
            <i>✦</i>
            <span>Pavan Yadav</span>
            <i>✦</i>
          </div>
        </div>
      </footer>

      {/* Photo lightbox */}
      <dialog className="lightbox" aria-label="Photo viewer">
        <figure className="lightbox__fig">
          <img className="lightbox__img" alt="" />
          <figcaption className="lightbox__cap" />
        </figure>
        <button type="button" className="lightbox__close mono" aria-label="Close photo">
          Close ✕
        </button>
        <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo">
          ←
        </button>
        <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Next photo">
          →
        </button>
      </dialog>

      <div className="toast mono" role="status" aria-live="polite" />
    </div>
  );
}
