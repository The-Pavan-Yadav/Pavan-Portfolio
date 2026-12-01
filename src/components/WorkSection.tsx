import React from 'react';

interface ProjectItem {
  id: string;
  tags: [string, string];
  title: string;
  classification: string;
  description: string;
  outcome: string;
  focus: string;
  stack: string;
  role: string;
  github?: string;
  liveDemo?: string;
  diagram: React.ReactNode;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'c1',
    tags: ['Artificial Intelligence', 'EdTech'],
    title: 'The Pentagon',
    classification: '/ Innovation Project',
    description:
      'An intelligent academic risk platform designed to identify learning gaps, anticipate academic challenges and enable proactive student interventions through predictive intelligence.',
    outcome:
      'An education-focused prototype exploring how predictive analytics can support personalized learning and earlier academic intervention.',
    focus: 'Predictive Intelligence, Academic Analytics, EdTech',
    stack: 'React, TypeScript, Vite, Firebase, TensorFlow.js',
    role: 'Developer & Innovator',
    github: 'https://github.com/The-Pavan-Yadav/the-real-pentagon',
    liveDemo: 'https://the-real-pentagon.vercel.app',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: PentaPredict central intelligence node connected to five surrounding nodes for learning, performance, engagement, risk and intervention"
      >
        <defs>
          <path id="pent-p1" d="M160 116 L160 36" />
          <path id="pent-p2" d="M160 116 L246 88" />
          <path id="pent-p3" d="M160 116 L213 184" />
          <path id="pent-p4" d="M160 116 L107 184" />
          <path id="pent-p5" d="M160 116 L74 88" />
        </defs>
        {/* Outer pentagonal web */}
        <polygon
          points="160,36 246,88 213,184 107,184 74,88"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Inner reference pentagon */}
        <polygon
          points="160,70 206,100 188,152 132,152 114,100"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
        />
        {/* Radial links from central node */}
        <g stroke="var(--clay)" strokeWidth="1.2" fill="none" className="diag-flow">
          <use href="#pent-p1" />
          <use href="#pent-p2" />
          <use href="#pent-p3" />
          <use href="#pent-p4" />
          <use href="#pent-p5" />
        </g>
        {/* Animated data pulses travelling between center and outer nodes */}
        <g fill="var(--cocoa)">
          <circle r="2.6">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="0s">
              <mpath href="#pent-p1" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="0.65s">
              <mpath href="#pent-p2" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="1.3s">
              <mpath href="#pent-p3" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="1.95s">
              <mpath href="#pent-p4" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="2.6s">
              <mpath href="#pent-p5" />
            </animateMotion>
          </circle>
        </g>
        {/* Five outer nodes */}
        <g fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.2">
          <circle cx="160" cy="36" r="5" />
          <circle cx="246" cy="88" r="5" />
          <circle cx="213" cy="184" r="5" />
          <circle cx="107" cy="184" r="5" />
          <circle cx="74" cy="88" r="5" />
        </g>
        {/* Central PentaPredict node */}
        <circle cx="160" cy="116" r="26" fill="var(--paper)" stroke="var(--sand)" strokeWidth="1" className="diag-pulse" />
        <circle cx="160" cy="116" r="22" fill="var(--cocoa)" />
        <text
          x="160"
          y="114"
          textAnchor="middle"
          fontSize="6.5"
          fontFamily="Geist Mono, monospace"
          fill="var(--paper)"
          letterSpacing="0.04em"
        >
          PENTA
        </text>
        <text
          x="160"
          y="123"
          textAnchor="middle"
          fontSize="6.5"
          fontFamily="Geist Mono, monospace"
          fill="var(--sand)"
          letterSpacing="0.04em"
        >
          PREDICT
        </text>
        {/* Node labels */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)">
          <text x="160" y="21" textAnchor="middle">
            LEARNING
          </text>
          <text x="256" y="91" textAnchor="start">
            PERF.
          </text>
          <text x="224" y="198" textAnchor="middle">
            ENGAGEMENT
          </text>
          <text x="96" y="198" textAnchor="middle">
            RISK
          </text>
          <text x="64" y="91" textAnchor="end">
            INTERV.
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c2',
    tags: ['Healthcare', 'Full-Stack'],
    title: 'MediNexa',
    classification: '/ Full-Stack Project',
    description:
      'A unified digital healthcare ecosystem connecting patients, doctors and hospital administrators through an integrated platform for medical records and healthcare management.',
    outcome:
      'A connected healthcare platform designed to simplify fragmented patient information and improve coordination between healthcare stakeholders.',
    focus: 'Digital Healthcare, Patient Records, Hospital Management',
    stack: 'TypeScript, React, Firebase, Express, Tailwind CSS, Vite',
    role: 'Developer',
    github: 'https://github.com/The-Pavan-Yadav/MediNexa',
    liveDemo: 'https://medi-nexa.vercel.app/',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: central medical record hub connected to Patient, Doctor and Hospital nodes with coordinated data flow"
      >
        <defs>
          <path id="med-patient" d="M68 58 Q112 58 140 94" />
          <path id="med-doctor" d="M252 58 Q208 58 180 94" />
          <path id="med-hospital" d="M160 174 L160 132" />
        </defs>
        {/* Subtle structural grid ring */}
        <circle cx="160" cy="110" r="66" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 4" />
        {/* Connecting pathways */}
        <g stroke="var(--clay)" strokeWidth="1.25" fill="none" className="diag-flow">
          <use href="#med-patient" />
          <use href="#med-doctor" />
          <use href="#med-hospital" />
        </g>
        {/* Subtle animated pulses */}
        <g fill="var(--cocoa)">
          <circle r="2.6">
            <animateMotion dur="3.6s" repeatCount="indefinite" begin="0s">
              <mpath href="#med-patient" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.6s" repeatCount="indefinite" begin="1.2s">
              <mpath href="#med-doctor" />
            </animateMotion>
          </circle>
          <circle r="2.6">
            <animateMotion dur="3.6s" repeatCount="indefinite" begin="2.4s">
              <mpath href="#med-hospital" />
            </animateMotion>
          </circle>
        </g>
        {/* Central Medical Record Node */}
        <circle cx="160" cy="110" r="24" fill="var(--paper)" stroke="var(--sand)" strokeWidth="1" className="diag-pulse" />
        <rect x="142" y="92" width="36" height="36" rx="8" fill="var(--cocoa)" />
        <path d="M160 101 v18 M151 110 h18" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Outer Stakeholder Nodes */}
        {/* Patient */}
        <g transform="translate(46, 38)">
          <rect width="44" height="36" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="22" cy="14" r="4" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M14 27 c1.8-4 4.4-5.5 8-5.5 s6.2 1.5 8 5.5" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
        </g>
        {/* Doctor */}
        <g transform="translate(230, 38)">
          <rect width="44" height="36" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M22 10 v16 M14 18 h16" stroke="var(--clay)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="22" cy="18" r="10" fill="none" stroke="var(--ink)" strokeWidth="1" />
        </g>
        {/* Hospital */}
        <g transform="translate(138, 166)">
          <rect width="44" height="34" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M13 26 V12 h18 v14 M19 26 v-5 h6 v5 M17 16 h2 M25 16 h2" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
        </g>
        {/* Micro labels */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.4" fill="var(--graphite)" textAnchor="middle">
          <text x="68" y="29">
            PATIENT
          </text>
          <text x="252" y="29">
            DOCTOR
          </text>
          <text x="160" y="212">
            HOSPITAL
          </text>
          <text x="160" y="84" fontSize="6.8" fill="var(--clay)">
            UNIFIED RECORD
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c3',
    tags: ['Space Technology', 'Navigation'],
    title: 'MoonNav',
    classification: '/ Innovation Project',
    description:
      'A lunar navigation concept exploring intelligent route planning, terrain awareness and technology-assisted mobility for future lunar exploration missions.',
    outcome:
      'A visual navigation prototype exploring the challenges of movement and route planning across the lunar environment.',
    focus: 'Lunar Navigation, Terrain Intelligence, Space Technology',
    stack: 'Next.js, TypeScript, React, Three.js, OpenLayers, PostgreSQL',
    role: 'Developer & Innovator',
    github: 'https://github.com/The-Pavan-Yadav/Moon',
    liveDemo: 'https://moonnav.vercel.app/',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: lunar topographic contour map with a rover navigating along a calculated route between two waypoints"
      >
        <defs>
          <path id="moon-route" d="M52 164 C96 150, 118 118, 164 106 C206 95, 224 70, 266 56" />
        </defs>
        {/* Subtle coordinate crosshairs */}
        <g stroke="var(--line)" strokeWidth="0.8">
          <line x1="20" y1="110" x2="300" y2="110" strokeDasharray="2 5" />
          <line x1="160" y1="20" x2="160" y2="200" strokeDasharray="2 5" />
        </g>
        {/* Topographic lunar contour lines */}
        <g fill="none" stroke="var(--line-strong)" strokeWidth="1">
          <path d="M26 176 C70 156, 98 110, 152 96 C204 82, 232 46, 294 38" />
          <path d="M36 192 C86 172, 120 132, 174 118 C222 106, 250 74, 298 66" />
          <ellipse cx="104" cy="72" rx="46" ry="24" transform="rotate(-14 104 72)" />
          <ellipse cx="104" cy="72" rx="28" ry="14" transform="rotate(-14 104 72)" />
          <ellipse cx="228" cy="152" rx="48" ry="26" transform="rotate(12 228 152)" />
          <ellipse cx="228" cy="152" rx="26" ry="13" transform="rotate(12 228 152)" />
        </g>
        {/* Elevation ticks */}
        <g fontFamily="Geist Mono, monospace" fontSize="6.5" fill="var(--graphite)">
          <text x="92" y="74">
            +240M
          </text>
          <text x="216" y="155">
            -180M
          </text>
        </g>
        {/* Calculated route */}
        <use
          href="#moon-route"
          fill="none"
          stroke="var(--cocoa)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          className="diag-flow"
        />
        {/* Waypoint A & B */}
        <g>
          <circle cx="52" cy="164" r="5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="52" cy="164" r="2" fill="var(--ink)" />
          <circle cx="266" cy="56" r="5" fill="var(--paper)" stroke="var(--cocoa)" strokeWidth="1.5" />
          <circle cx="266" cy="56" r="2" fill="var(--cocoa)" />
        </g>
        {/* Animated rover marker moving smoothly along route */}
        <g>
          <circle r="7" fill="none" stroke="var(--clay)" strokeWidth="1" opacity="0.65">
            <animateMotion dur="6.5s" repeatCount="indefinite" rotate="auto">
              <mpath href="#moon-route" />
            </animateMotion>
          </circle>
          <rect x="-4.5" y="-3.5" width="9" height="7" rx="1.5" fill="var(--ink)">
            <animateMotion dur="6.5s" repeatCount="indefinite" rotate="auto">
              <mpath href="#moon-route" />
            </animateMotion>
          </rect>
        </g>
        {/* Navigation indicators */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.4" fill="var(--graphite)">
          <text x="52" y="182" textAnchor="middle">
            WP-A
          </text>
          <text x="266" y="44" textAnchor="middle" fill="var(--cocoa)">
            WP-B
          </text>
          <text x="24" y="28" fontSize="6.8">
            S-POLE · TERRAIN ROUTE
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c4',
    tags: ['Biotechnology', 'Healthcare Innovation'],
    title: 'Genome Firewall',
    classification: '/ Innovation Project',
    description:
      'A technology-driven initiative exploring how digital intelligence and biological data can help address the growing challenge of antibiotic resistance.',
    outcome:
      'A research-oriented prototype focused on making antimicrobial resistance information more accessible and actionable.',
    focus: 'Antibiotic Resistance, Biological Data, Healthcare Technology',
    stack: 'React, Node.js, Express, MongoDB',
    role: 'Developer & Innovator',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: DNA double helix with a vertical analytical scan indicator and resistance locus markers"
      >
        {/* Subtle vertical axis */}
        <line x1="160" y1="22" x2="160" y2="198" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 4" />
        {/* Base-pair rungs */}
        <g stroke="var(--line-strong)" strokeWidth="1.2">
          <line x1="132" y1="36" x2="188" y2="36" />
          <line x1="126" y1="54" x2="194" y2="54" />
          <line x1="138" y1="72" x2="182" y2="72" />
          <line x1="138" y1="108" x2="182" y2="108" />
          <line x1="126" y1="126" x2="194" y2="126" />
          <line x1="132" y1="144" x2="188" y2="144" />
          <line x1="138" y1="180" x2="182" y2="180" />
        </g>
        {/* Double Helix Strands */}
        <path
          className="draw"
          d="M132 24 C118 52, 128 70, 160 90 C192 110, 202 128, 188 156 C178 174, 166 184, 148 196"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.6"
        />
        <path
          className="draw"
          d="M188 24 C202 52, 192 70, 160 90 C128 110, 118 128, 132 156 C142 174, 154 184, 172 196"
          fill="none"
          stroke="var(--cocoa)"
          strokeWidth="1.6"
        />
        {/* Analytical resistance nodes */}
        <g>
          <circle cx="194" cy="54" r="3.8" fill="var(--cocoa)" />
          <line x1="198" y1="54" x2="236" y2="54" stroke="var(--clay)" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="126" cy="126" r="3.8" fill="var(--ink)" />
          <line x1="84" y1="126" x2="122" y2="126" stroke="var(--graphite)" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="182" cy="180" r="3.8" fill="var(--clay)" />
          <line x1="186" y1="180" x2="236" y2="180" stroke="var(--clay)" strokeWidth="0.9" strokeDasharray="2 2" />
        </g>
        {/* Vertical scanning indicator travelling across helix */}
        <g className="diag-scan-y">
          <line x1="104" y1="40" x2="216" y2="40" stroke="var(--cocoa)" strokeWidth="1.4" />
          <rect x="104" y="34" width="112" height="12" fill="var(--sand)" opacity="0.22" />
          <circle cx="104" cy="40" r="2.2" fill="var(--cocoa)" />
          <circle cx="216" cy="40" r="2.2" fill="var(--cocoa)" />
        </g>
        {/* Scientific micro-labels */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)">
          <text x="242" y="57">
            AMR LOCUS
          </text>
          <text x="78" y="129" textAnchor="end">
            SEQ DATA
          </text>
          <text x="242" y="183">
            FILTER
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c5',
    tags: ['Computer Vision', 'Biometrics'],
    title: 'Face ID',
    classification: '/ Computer Vision Project',
    description:
      'A facial recognition project exploring biometric identification and computer vision through an interactive digital experience.',
    outcome: 'An experimental implementation exploring facial recognition and identity-based interaction.',
    focus: 'Facial Recognition, Computer Vision, Biometrics',
    stack: 'TypeScript, React, TensorFlow.js, face-api, Firebase, Express',
    role: 'Developer',
    github: 'https://github.com/The-Pavan-Yadav/Face-ID',
    liveDemo: 'https://faceid-ten.vercel.app',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: abstract geometric facial outline with biometric landmark tracking points and a scanning beam"
      >
        {/* Corner registration frame */}
        <g stroke="var(--line-strong)" strokeWidth="1.3" fill="none">
          <path d="M96 42 H82 V56" />
          <path d="M224 42 H238 V56" />
          <path d="M96 178 H82 V164" />
          <path d="M224 178 H238 V164" />
        </g>
        {/* Abstract minimalist facial contour */}
        <path
          className="draw"
          d="M160 44 C194 44, 210 72, 208 106 C206 138, 186 170, 160 174 C134 170, 114 138, 112 106 C110 72, 126 44, 160 44 Z"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.4"
        />
        {/* Internal facial geometry mesh */}
        <g stroke="var(--line-strong)" strokeWidth="0.9" fill="none">
          <path d="M134 94 H186 L160 124 Z" />
          <path d="M160 44 V174" strokeDasharray="2 4" />
          <path d="M134 94 L118 118 L142 146 L160 150 L178 146 L202 118 L186 94" />
          <path d="M144 140 Q160 146 176 140" stroke="var(--clay)" />
        </g>
        {/* Landmark tracking points */}
        <g fill="var(--cocoa)">
          <circle cx="134" cy="94" r="2.6" />
          <circle cx="186" cy="94" r="2.6" />
          <circle cx="160" cy="118" r="2.6" />
          <circle cx="144" cy="140" r="2.2" />
          <circle cx="176" cy="140" r="2.2" />
          <circle cx="118" cy="118" r="2" fill="var(--ink)" />
          <circle cx="202" cy="118" r="2" fill="var(--ink)" />
          <circle cx="160" cy="174" r="2.2" fill="var(--ink)" />
        </g>
        {/* Animated horizontal scan line sweeping down the facial outline */}
        <g className="diag-scan-face">
          <line x1="92" y1="52" x2="228" y2="52" stroke="var(--clay)" strokeWidth="1.4" />
          <rect x="92" y="46" width="136" height="12" fill="var(--sand)" opacity="0.2" />
        </g>
        {/* Subtle recognition indicator */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)">
          <text x="160" y="28" textAnchor="middle">
            LANDMARKS · 68 PT
          </text>
          <text x="160" y="198" textAnchor="middle" fill="var(--cocoa)">
            IDENTITY MATCH
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c6',
    tags: ['Cybersecurity', 'Authentication'],
    title: 'Password Security Analyzer',
    classification: '/ Cybersecurity Project',
    description:
      'A security-focused application designed to evaluate password strength, highlight potential weaknesses and encourage stronger authentication practices.',
    outcome:
      'An interactive security utility that helps users better understand password quality and digital security awareness.',
    focus: 'Password Security, Authentication, Security Awareness',
    stack: 'TypeScript, React, Vite, Tailwind CSS',
    role: 'Developer',
    github: 'https://github.com/The-Pavan-Yadav/Password-Security-Analyzer',
    liveDemo: 'https://password-security-analyzer-swart.vercel.app',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: masked password input with animated segmented strength bars and a minimalist security shield"
      >
        {/* Masked password field */}
        <rect x="28" y="60" width="176" height="36" rx="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.3" />
        {/* Masked bullets */}
        <g fill="var(--ink)">
          <circle cx="48" cy="78" r="3.2" />
          <circle cx="62" cy="78" r="3.2" />
          <circle cx="76" cy="78" r="3.2" />
          <circle cx="90" cy="78" r="3.2" />
          <circle cx="104" cy="78" r="3.2" />
          <circle cx="118" cy="78" r="3.2" />
          <circle cx="132" cy="78" r="3.2" />
          <circle cx="146" cy="78" r="3.2" />
          <circle cx="160" cy="78" r="3.2" />
          <circle cx="174" cy="78" r="3.2" />
        </g>
        {/* Animated segmented strength meter */}
        <g>
          <rect x="28" y="114" width="40" height="8" rx="4" fill="var(--line)" />
          <rect x="73" y="114" width="40" height="8" rx="4" fill="var(--line)" />
          <rect x="118" y="114" width="40" height="8" rx="4" fill="var(--line)" />
          <rect x="163" y="114" width="41" height="8" rx="4" fill="var(--line)" />

          <rect x="28" y="114" width="40" height="8" rx="4" fill="var(--sand)" className="diag-seg diag-seg--1" />
          <rect x="73" y="114" width="40" height="8" rx="4" fill="var(--sand)" className="diag-seg diag-seg--2" />
          <rect x="118" y="114" width="40" height="8" rx="4" fill="var(--clay)" className="diag-seg diag-seg--3" />
          <rect x="163" y="114" width="41" height="8" rx="4" fill="var(--cocoa)" className="diag-seg diag-seg--4" />
        </g>
        {/* Shield wireframe on right */}
        <g transform="translate(222, 54)">
          <path
            d="M36 6 L64 16 V42 C64 62 50 76 36 84 C22 76 8 62 8 42 V16 Z"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.4"
          />
          <path
            d="M36 15 L55 22 V41 C55 56 46 66 36 73 C26 66 17 56 17 41 V22 Z"
            fill="none"
            stroke="var(--sand)"
            strokeWidth="1"
          />
          <path
            d="M27 44 L33.5 50.5 L46 37"
            fill="none"
            stroke="var(--cocoa)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="diag-seg diag-seg--4"
          />
        </g>
        {/* Micro labels */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)">
          <text x="28" y="48">
            AUTHENT. CHECK
          </text>
          <text x="28" y="138">
            ENTROPY · STRENGTH SCALE
          </text>
          <text x="258" y="154" textAnchor="middle" fill="var(--cocoa)">
            VERIFIED
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c7',
    tags: ['Cross-Device', 'Productivity'],
    title: 'File Bridge',
    classification: '/ Utility Project',
    description:
      'A cross-device file transfer utility designed to simplify moving files between smartphones and computers through a streamlined digital experience.',
    outcome: 'A practical application focused on reducing friction in everyday cross-device file sharing.',
    focus: 'File Transfer, Cross-Device Connectivity, Productivity',
    stack: 'TypeScript, React, Express, Vite, Tailwind CSS',
    role: 'Developer',
    github: 'https://github.com/The-Pavan-Yadav/File-Bridge',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: smartphone and desktop computer connected by an animated transfer path carrying file packets"
      >
        {/* Left: minimalist smartphone */}
        <g transform="translate(26, 62)">
          <rect width="46" height="84" rx="9" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="17" y1="8" x2="29" y2="8" stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="6" y="15" width="34" height="54" rx="2" fill="none" stroke="var(--line)" strokeWidth="1" />
          <circle cx="23" cy="76" r="2.2" fill="var(--graphite)" />
        </g>
        {/* Right: minimalist desktop computer */}
        <g transform="translate(204, 62)">
          <rect width="90" height="62" rx="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="7" y="7" width="76" height="44" rx="2" fill="none" stroke="var(--line)" strokeWidth="1" />
          <path d="M36 62 L32 78 H58 L54 62" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1="24" y1="78" x2="66" y2="78" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* Transfer bridge path */}
        <line
          x1="78"
          y1="104"
          x2="198"
          y2="104"
          stroke="var(--clay)"
          strokeWidth="1.3"
          strokeDasharray="4 5"
          className="diag-flow"
        />
        {/* Subtle directional chevrons */}
        <g stroke="var(--line-strong)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M128 99 L133 104 L128 109" />
          <path d="M142 99 L147 104 L142 109" />
          <path d="M156 99 L161 104 L156 109" />
        </g>
        {/* Animated file packets gliding from phone to desktop */}
        <g className="diag-packet diag-packet--1">
          <path d="M84 94 H94 L98 98 V112 H84 Z" fill="var(--cocoa)" />
          <path d="M94 94 V98 H98" fill="none" stroke="var(--paper)" strokeWidth="0.9" />
        </g>
        <g className="diag-packet diag-packet--2">
          <path d="M84 94 H94 L98 98 V112 H84 Z" fill="var(--ink)" />
          <path d="M94 94 V98 H98" fill="none" stroke="var(--paper)" strokeWidth="0.9" />
        </g>
        {/* Labels */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)" textAnchor="middle">
          <text x="49" y="166">
            MOBILE
          </text>
          <text x="249" y="166">
            DESKTOP
          </text>
          <text x="138" y="84" fill="var(--clay)">
            SYNC BRIDGE
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'c8',
    tags: ['Networking', 'Web Utility'],
    title: 'VelocityX',
    classification: '/ Web Project',
    description:
      'An interactive internet speed testing application designed to present network performance through a modern, intuitive and visually engaging interface.',
    outcome:
      'A network utility focused on making internet performance measurements easier to understand through interactive visualization.',
    focus: 'Network Performance, Speed Testing, Data Visualization',
    stack: 'TypeScript, React, Three.js, GSAP, Express, Tailwind CSS',
    role: 'Developer',
    github: 'https://github.com/The-Pavan-Yadav/VelocityX',
    liveDemo: 'https://velocityx-cyber.vercel.app/',
    diagram: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="Diagram: minimalist semicircular network performance gauge with animated sweep needle and signal waves"
      >
        {/* Subtle expanding signal waves behind the gauge */}
        <g fill="none" stroke="var(--sand)" strokeWidth="1">
          <path d="M126 154 A34 34 0 0 1 194 154" className="diag-wave diag-wave--1" />
          <path d="M108 154 A52 52 0 0 1 212 154" className="diag-wave diag-wave--2" />
        </g>
        {/* Outer semicircular gauge track */}
        <path
          d="M72 154 A88 88 0 0 1 248 154"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Active arc segment */}
        <path
          className="draw"
          d="M72 154 A88 88 0 0 1 224 94"
          fill="none"
          stroke="var(--cocoa)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Crisp radial tick marks */}
        <g stroke="var(--graphite)" strokeWidth="1.2">
          <line x1="72" y1="154" x2="82" y2="154" />
          <line x1="84" y1="110" x2="93" y2="115" />
          <line x1="116" y1="78" x2="121" y2="87" />
          <line x1="160" y1="66" x2="160" y2="76" />
          <line x1="204" y1="78" x2="199" y2="87" />
          <line x1="236" y1="110" x2="227" y2="115" />
          <line x1="248" y1="154" x2="238" y2="154" />
        </g>
        {/* Animated sweeping speedometer needle */}
        <g className="diag-needle">
          <line x1="160" y1="154" x2="160" y2="84" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="160" cy="154" r="6" fill="var(--cocoa)" />
          <circle cx="160" cy="154" r="2.2" fill="var(--paper)" />
        </g>
        {/* Baseline */}
        <line x1="60" y1="154" x2="260" y2="154" stroke="var(--line)" strokeWidth="1" />
        {/* Restrained technical labels (no fabricated benchmark numbers) */}
        <g fontFamily="Geist Mono, monospace" fontSize="7.2" fill="var(--graphite)" textAnchor="middle">
          <text x="72" y="172">
            LOW
          </text>
          <text x="160" y="178" fill="var(--cocoa)">
            THROUGHPUT · LATENCY
          </text>
          <text x="248" y="172">
            PEAK
          </text>
        </g>
      </svg>
    ),
  },
];

export function WorkSection() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="ghost" aria-hidden="true">
        WORK
      </div>
      <header className="section__head">
        <h2 id="work-title" className="label">
          /WORK
        </h2>
        <p className="section__note">
          Eight builds, from predictive EdTech and healthcare ecosystems to cybersecurity and space navigation.
        </p>
      </header>
      <ol className="cases">
        {PROJECTS.map((project) => (
          <li className="case" key={project.id}>
            <article className="case__card" aria-labelledby={project.id}>
              <div className="case__info">
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <h3 id={project.id} className="case__title">
                  {project.title} <em>{project.classification}</em>
                </h3>
                <p>{project.description}</p>
                <p className="case__out">
                  <b className="mono">Outcome</b> {project.outcome}
                </p>
                {(project.github || project.liveDemo) && (
                  <div className="case__btns">
                    {project.liveDemo && (
                      <a
                        className="case__btn case__btn--primary mono"
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        className="case__btn mono"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
              <dl className="case__meta">
                <div>
                  <dt className="mono">Focus</dt>
                  <dd>{project.focus}</dd>
                </div>
                <div>
                  <dt className="mono">Stack</dt>
                  <dd>{project.stack}</dd>
                </div>
                <div>
                  <dt className="mono">Role</dt>
                  <dd>{project.role}</dd>
                </div>
              </dl>
              <div className="case__visual beam">{project.diagram}</div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
