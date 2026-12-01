interface HackathonPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  ariaLabel: string;
}

interface HackathonFact {
  label: string;
  value: string;
}

interface HackathonEvent {
  id: string;
  number: string;
  navLabel: string;
  hudName: string;
  title: string;
  subtitle?: string;
  metaLine?: string;
  isWinner: boolean;
  badgeText: string;
  description: string;
  extendedDescription?: string;
  highlight: string;
  facts?: HackathonFact[];
  tags: string[];
  bgWord?: string;
  photos?: HackathonPhoto[];
}

const HACKATHON_EVENTS: HackathonEvent[] = [
  {
    id: 'hk-sustainx',
    number: '01',
    navLabel: 'SustainX',
    hudName: 'SustainX',
    title: 'V-TAPP SustainX',
    subtitle: 'SDGs to Startup',
    metaLine: '2026 · VIT-AP University, Amaravati',
    isWinner: true,
    badgeText: 'First Place — Winner · ₹12,000 Team Prize',
    description:
      'My first hackathon became my first victory. Alongside Team Eco Forge, I developed United Medication, a connected digital healthcare platform designed to address fragmented medical records and improve healthcare accessibility.',
    extendedDescription:
      'Built around a real-world healthcare challenge, the project explored how a unified digital ecosystem could connect patients, doctors and hospitals. Our solution secured first place at SustainX, marking a defining milestone in my journey as a student developer and innovator.',
    highlight: 'First hackathon. First victory. The beginning of something bigger.',
    facts: [
      { label: 'Prize', value: '₹12,000 Team Prize' },
      { label: 'Team', value: 'Eco Forge' },
      { label: 'Project', value: 'United Medication' },
    ],
    tags: ['Healthcare Innovation', 'Full-Stack Development', 'Sustainable Development'],
    photos: [
      {
        src: '/assets/aistudio/20260912_180013_5d8b71fb.jpg',
        width: 2525,
        height: 1012,
        alt: 'Team Eco Forge and faculty members at VIT-AP University holding the ₹12,000 First Place winning cheque at V-TAPP SustainX',
        caption: 'Team Eco Forge with faculty and the ₹12,000 First Place cheque at V-TAPP SustainX',
        ariaLabel: 'Enlarge photo: Team Eco Forge holding the ₹12,000 First Place cheque at V-TAPP SustainX',
      },
      {
        src: '/assets/aistudio/IMG_20260912_194103__1__2c5decc9.jpg',
        width: 4096,
        height: 2304,
        alt: 'Pavan Yadav holding the ₹12,000 V-TAPP SustainX First Place winning cheque in front of VIT-AP University at night',
        caption: 'With the ₹12,000 SustainX winning cheque on the VIT-AP University campus',
        ariaLabel: 'Enlarge photo: holding the ₹12,000 SustainX winning cheque on campus at night',
      },
    ],
  },
  {
    id: 'hk-nasa',
    number: '02',
    navLabel: 'NASA Space Apps',
    hudName: 'NASA Space Apps',
    title: 'NASA International Space Apps Challenge',
    metaLine: '2026 · Space Science & Technology',
    isWinner: false,
    badgeText: 'Participant',
    description:
      'An opportunity to explore challenges beyond Earth through science, technology and collaborative innovation. Participating in NASA Space Apps expanded my perspective on how software and creative problem-solving can contribute to space exploration.',
    extendedDescription:
      'The experience encouraged me to approach complex scientific challenges with curiosity, interdisciplinary thinking and a practical engineering mindset.',
    highlight: 'Exploring beyond boundaries. Building with curiosity.',
    facts: [
      { label: 'Status', value: 'Participant' },
      { label: 'Category', value: 'Space Science & Technology' },
      { label: 'Year', value: '2026' },
    ],
    tags: ['Space Technology', 'Scientific Innovation', 'Collaboration'],
    photos: [
      {
        src: '/assets/aistudio/IMG_20261114_112000_5f9553c3.jpg',
        width: 4096,
        height: 2304,
        alt: 'Participants seated in the auditorium during the NASA International Space Apps Challenge 2026 hackathon kick-off session',
        caption: 'NASA International Space Apps Challenge 2026 hackathon kick-off session',
        ariaLabel: 'Enlarge photo: NASA International Space Apps Challenge 2026 hackathon kick-off session',
      },
      {
        src: '/assets/aistudio/IMG_20261115_173732_5feee165.jpg',
        width: 3264,
        height: 1836,
        alt: 'Pavan Yadav and teammates collaborating inside the lecture hall during NASA International Space Apps Challenge 2026',
        caption: 'Collaborating with teammates during the Space Apps Challenge',
        ariaLabel: 'Enlarge photo: collaborating with teammates during the NASA Space Apps Challenge',
      },
      {
        src: '/assets/aistudio/Picsart_26-11-17_23-26-54-970_84007e88.jpg',
        width: 3200,
        height: 2132,
        alt: 'Participants and mentors gathered in the auditorium during the opening session of the NASA Space Apps Challenge',
        caption: 'Opening session with mentors and participants in the auditorium',
        ariaLabel: 'Enlarge photo: opening session with mentors and participants in the auditorium',
      },
    ],
  },
  {
    id: 'hk-parvurthi',
    number: '03',
    navLabel: 'Parvurthi',
    hudName: 'Parvurthi',
    title: 'Parvurthi',
    metaLine: 'Bengaluru, Karnataka',
    isWinner: false,
    badgeText: 'Participant',
    description:
      'An innovation experience beyond my university, bringing together fresh perspectives, creative problem-solving and the opportunity to engage with a wider community of student innovators.',
    highlight: 'New environments. New perspectives. Greater ambitions.',
    tags: ['Innovation', 'Collaboration', 'Problem-Solving'],
    bgWord: 'BENGALURU',
  },
  {
    id: 'hk-impactx',
    number: '04',
    navLabel: 'ImpactX',
    hudName: 'ImpactX',
    title: 'ImpactX',
    isWinner: false,
    badgeText: 'Participant',
    description:
      'An exploration of innovation with purpose, focusing on how technology, creative thinking and collaboration can contribute to meaningful real-world solutions.',
    highlight: 'Building ideas with impact in mind.',
    tags: ['Technology', 'Innovation', 'Social Impact'],
    bgWord: 'IMPACT',
  },
  {
    id: 'hk-pitch-perfect',
    number: '05',
    navLabel: 'Pitch Perfect',
    hudName: 'Pitch Perfect',
    title: 'Pitch Perfect',
    metaLine: 'Pitching & Entrepreneurship',
    isWinner: false,
    badgeText: 'Participant',
    description:
      'An experience focused on communicating ideas with clarity, confidence and purpose. Pitch Perfect strengthened my understanding of how innovation extends beyond building products to effectively presenting their value.',
    highlight: 'Great ideas deserve compelling stories.',
    tags: ['Entrepreneurship', 'Communication', 'Presentation'],
    bgWord: 'IDEAS',
  },
];

const TOTAL_LABEL = String(HACKATHON_EVENTS.length).padStart(2, '0');

export function HackathonsSection() {
  return (
    <section className="section hack" id="hackathons" aria-labelledby="hack-title">
      <div className="ghost" aria-hidden="true">
        HACKATHONS
      </div>
      <header className="section__head">
        <h2 id="hack-title" className="label">
          /HACKATHONS
        </h2>
        <p className="section__note">
          Beyond the classroom, I build, compete and collaborate. Every challenge is an opportunity to turn curiosity
          into innovation.
        </p>
      </header>

      <ol className="hack__index mono" aria-label="Jump to an event">
        {HACKATHON_EVENTS.map((event, idx) => (
          <li key={event.id}>
            <a href={`#${event.id}`} className={idx === 0 ? 'is-active' : undefined}>
              <span>{event.number}</span>
              {event.navLabel}
            </a>
          </li>
        ))}
      </ol>

      <div className="hack__hud mono" aria-hidden="true">
        <span className="hack__hud-n">01</span>
        <span className="hack__hud-total">/ {TOTAL_LABEL}</span>
        <span className="hack__hud-name">{HACKATHON_EVENTS[0].hudName}</span>
        <span className="hack__hud-bar">
          <i />
        </span>
      </div>

      <ol className="chapters">
        {HACKATHON_EVENTS.map((event) => {
          const hasPhotos = Boolean(event.photos && event.photos.length > 0);
          const titleId = `${event.id}-t`;

          if (hasPhotos && event.photos) {
            return (
              <li className="chapter" id={event.id} data-name={event.hudName} key={event.id}>
                <article className="chapter__grid" aria-labelledby={titleId}>
                  <div className="chapter__text">
                    <p className="chapter__n" aria-hidden="true">
                      {event.number}
                    </p>
                    {event.metaLine && <p className="mono chapter__when">{event.metaLine}</p>}
                    <p className={event.isWinner ? 'chapter__badge' : 'chapter__badge chapter__badge--neutral'}>
                      {event.isWinner ? (
                        <span className="medal medal--gold" aria-hidden="true">
                          1
                        </span>
                      ) : (
                        <span className="chapter__dot" aria-hidden="true" />
                      )}
                      {event.badgeText}
                    </p>
                    <h3 id={titleId} className="chapter__title">
                      {event.title}
                    </h3>
                    {event.subtitle && <p className="chapter__event">{event.subtitle}</p>}
                    <p className="chapter__story">{event.description}</p>
                    {event.extendedDescription && (
                      <p className="chapter__story chapter__story--ext">{event.extendedDescription}</p>
                    )}
                    <p className="chapter__highlight">{event.highlight}</p>
                    {event.facts && event.facts.length > 0 && (
                      <dl className="chapter__facts">
                        {event.facts.map((fact) => (
                          <div key={fact.label}>
                            <dt className="mono">{fact.label}</dt>
                            <dd>{fact.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <ul className="chapter__tags mono" aria-label="Event categories">
                      {event.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="chapter__media chapter__media--stack">
                    {event.photos.map((photo, photoIdx) => (
                      <figure
                        className={photoIdx === 0 ? 'shot shot--hero shot--landscape' : 'shot shot--landscape'}
                        key={photo.src}
                      >
                        <button type="button" className="shot__btn" aria-label={photo.ariaLabel}>
                          <img
                            src={photo.src}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            decoding="async"
                            alt={photo.alt}
                          />
                        </button>
                        <figcaption>{photo.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              </li>
            );
          }

          return (
            <li
              className="chapter chapter--editorial"
              id={event.id}
              data-name={event.hudName}
              key={event.id}
            >
              {event.bgWord && (
                <div className="chapter__bg-word" aria-hidden="true">
                  {event.bgWord}
                </div>
              )}
              <article className="chapter__editorial-grid" aria-labelledby={titleId}>
                <div className="chapter__text chapter__text--editorial">
                  <p className="chapter__n" aria-hidden="true">
                    {event.number}
                  </p>
                  {event.metaLine && <p className="mono chapter__when">{event.metaLine}</p>}
                  <p className="chapter__badge chapter__badge--neutral">
                    <span className="chapter__dot" aria-hidden="true" />
                    {event.badgeText}
                  </p>
                  <h3 id={titleId} className="chapter__title">
                    {event.title}
                  </h3>
                </div>

                <div className="chapter__editorial-aside">
                  <div className="chapter__editorial-bar mono" aria-hidden="true">
                    <span>
                      {event.number} / {TOTAL_LABEL}
                    </span>
                    <span className="chapter__rule" />
                  </div>
                  <p className="chapter__story chapter__story--editorial">{event.description}</p>
                  <p className="chapter__highlight chapter__highlight--editorial">{event.highlight}</p>
                  <div className="chapter__editorial-foot">
                    <span className="chapter__rule" aria-hidden="true" />
                    <ul className="chapter__tags mono" aria-label="Event categories">
                      {event.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
