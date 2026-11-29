/* ==========================================================================
   BAGRO LIMITED — Interactive Navigation, Search, & Anduril Product Dossiers
   ========================================================================== */

const BAGRO_SYSTEMS = {
  ulka: {
    id: 'ulka',
    name: 'ULKA',
    subtitle: 'High Speed Interceptor',
    code: '[C-UAS · ELECTRIC INTERCEPTOR]',
    domain: 'Air Defense',
    image: 'assets/product-ulka.jpg',
    summary:
      'To defend against attack from enemy helicopters and Kamikaze drones. Essentially an electric surface-to-air missile engineered for rapid tactical point defense.',
    specs: [
      {
        title: 'Airframe & Launch',
        tag: 'MOD-01',
        body: 'Matte-composite cruciform quad-fin fuselage engineered for portable shoulder-mounted or rail-assisted rapid deployment.',
        rows: [
          ['CONFIGURATION', 'Cruciform X-Wing Interceptor'],
          ['PROPULSION', 'Quad Wingtip Electric Motors'],
          ['LAUNCH PROFILE', 'Portable Rail / Rapid Launch']
        ]
      },
      {
        title: 'Engagement Role',
        tag: 'MOD-02',
        body: 'Built specifically to counter low-flying hostile rotary-wing threats and one-way attack loitering munitions.',
        rows: [
          ['PRIMARY TARGETS', 'Enemy Helicopters & Kamikaze Drones'],
          ['CLASSIFICATION', 'Electric Surface-to-Air Missile'],
          ['RESPONSE', 'High-Speed Point Interception']
        ]
      },
      {
        title: 'Operational Advantage',
        tag: 'MOD-03',
        body: 'All-electric propulsion lowers acoustic and thermal launch signature while simplifying field maintenance and rapid redeployment.',
        rows: [
          ['POWERPLANT', 'All-Electric Architecture'],
          ['ORIGIN', 'Indigenous R&D · Bangladesh'],
          ['INTEGRATION', 'SHIKRA Precision Lock Compatible']
        ]
      }
    ],
    sandboxType: 'layers',
    sandboxTitle: 'ULKA INTERCEPTOR ARCHITECTURE',
    sandboxSubtitle: 'Inspect key subsystems of BAGRO’s electric surface-to-air interceptor.',
    layers: [
      {
        id: 'propulsion',
        label: 'Quad Electric Propulsion',
        tag: 'SYS-01',
        title: 'Cruciform High-Thrust Drive',
        desc: 'Four compact brushless electric drive pods mounted on swept cruciform fins deliver immediate vertical acceleration and agile terminal intercept control.'
      },
      {
        id: 'launcher',
        label: 'Portable Rail Deployment',
        tag: 'SYS-02',
        title: 'Rapid Field Launch',
        desc: 'Designed for operator-portable rail or shoulder launch, enabling infantry and air-defense units to respond within seconds of threat detection.'
      },
      {
        id: 'mission',
        label: 'Counter-UAS Envelope',
        tag: 'SYS-03',
        title: 'Anti-Kamikaze & Anti-Heli Defense',
        desc: 'Intercepts incoming loitering munitions and low-altitude hostile helicopters before they breach protected installations or forward positions.'
      }
    ],
    qualities: [
      {
        tab: 'Electric Surface-to-Air',
        headline: 'Instant electric acceleration without rocket-fuel logistics.',
        copy: 'ULKA functions essentially as an electric surface-to-air missile—delivering agile, high-speed interception while remaining safe to transport, store, and deploy in the field.'
      },
      {
        tab: 'Counter-Kamikaze',
        headline: 'Purpose-built defense against loitering munitions.',
        copy: 'Modern battlefields face asymmetric saturation from low-cost kamikaze drones. ULKA provides a rapid, cost-effective indigenous shield against aerial threats.'
      },
      {
        tab: 'Counter-Helicopter',
        headline: 'Deters hostile low-altitude rotary-wing aircraft.',
        copy: 'Engineered for high-speed vertical climb and terminal maneuverability to protect strategic assets and forward troops from enemy helicopter attacks.'
      },
      {
        tab: 'Indigenous Sovereignty',
        headline: 'Designed and prototyped in Bangladesh by BAGRO.',
        copy: 'Developed end-to-end by Bengal Automation & General Research Organisation Limited to establish self-reliant tactical air-defense capability.'
      }
    ],
    applications: {
      defense:
        'Point air defense for forward operating bases, critical military infrastructure, convoys, and frontline squads against hostile kamikaze UAVs and attack helicopters.',
      civil:
        'Counter-UAS airspace protection for high-security national installations, airports, maritime ports, and restricted sovereign facilities.'
    },
    next: 'meghdoot'
  },

  meghdoot: {
    id: 'meghdoot',
    name: 'MEGHDOOT',
    subtitle: 'Tail-Sitter Delivery Drone',
    code: '[VTOL · MEDICAL LOGISTICS]',
    domain: 'Air Logistics',
    image: 'assets/product-meghdoot.jpg',
    summary:
      'Delivering emergency medical supplies with longest range. No dead-weight like typical VTOL aircraft. Takes off and lands like a helicopter and cruises like a plane.',
    specs: [
      {
        title: 'Tail-Sitter VTOL',
        tag: 'MOD-01',
        body: 'Eliminates separate hover lift rotors by standing vertically on its tail surfaces for launch and recovery, then pitching forward into horizontal cruise.',
        rows: [
          ['FLIGHT REGIME', 'Vertical Takeoff / Fixed-Wing Cruise'],
          ['PARASITIC WEIGHT', 'Zero Dead-Weight Hover Rotors'],
          ['RUNWAY NEEDED', 'None (Confined Pad Capable)']
        ]
      },
      {
        title: 'Swept Flying Wing',
        tag: 'MOD-02',
        body: 'High-visibility yellow aerodynamic wing coupled with twin leading-edge tractor propellers and a streamlined central payload fuselage.',
        rows: [
          ['AIRFRAME', 'Swept Flying-Wing Composite'],
          ['PROPULSION', 'Twin Wing-Mounted Propellers'],
          ['STABILITY', 'Integrated Vertical Wingtip Fins']
        ]
      },
      {
        title: 'Emergency Mission',
        tag: 'MOD-03',
        body: 'Engineered to reach remote, flood-affected, or road-cut regions with critical medicine and emergency logistics at maximum electric efficiency.',
        rows: [
          ['PRIMARY ROLE', 'Emergency Medical Supply Delivery'],
          ['RANGE PROFILE', 'Longest-Range Efficient Cruise'],
          ['DEPLOYMENT', 'Civil Disaster & Tactical Resupply']
        ]
      }
    ],
    sandboxType: 'layers',
    sandboxTitle: 'MEGHDOOT VTOL FLIGHT TRANSITION',
    sandboxSubtitle: 'Inspect how MEGHDOOT eliminates typical VTOL dead-weight penalties.',
    layers: [
      {
        id: 'takeoff',
        label: 'Phase 01 — Vertical Liftoff',
        tag: 'VTOL-01',
        title: 'Helicopter-Style Launch from Any Terrain',
        desc: 'Rests upright on its trailing wingtip fins and launches straight up without a runway—ideal for hospitals, disaster zones, and rugged forward outposts.'
      },
      {
        id: 'cruise',
        label: 'Phase 02 — Fixed-Wing Cruise',
        tag: 'VTOL-02',
        title: 'Zero Dead-Weight Aerodynamic Efficiency',
        desc: 'Once aloft, the twin propulsion motors pull the swept wing smoothly into horizontal flight. Unlike quad-plane VTOLs, no idle hover motors create drag or carry dead weight.'
      },
      {
        id: 'delivery',
        label: 'Phase 03 — Emergency Payload',
        tag: 'VTOL-03',
        title: 'Rapid Medical & Logistics Reach',
        desc: 'Centralized low-drag fuselage bay carries vital blood, vaccines, or emergency supplies across long distances before transitioning back to vertical pinpoint landing.'
      }
    ],
    qualities: [
      {
        tab: 'Zero Dead-Weight',
        headline: 'Every gram contributes to flight and range.',
        copy: 'Conventional hybrid VTOL drones carry extra lift motors that sit idle during forward flight. MEGHDOOT uses the same twin motors for both hover and cruise.'
      },
      {
        tab: 'Runway Independent',
        headline: 'Take off and land like a helicopter anywhere.',
        copy: 'Operates directly from rooftops, flood embankments, rural clinics, or compact tactical clearings without launchers or landing strips.'
      },
      {
        tab: 'Fixed-Wing Range',
        headline: 'Cruises like an aircraft for maximum reach.',
        copy: 'Aerodynamic lift from the swept flying wing dramatically extends mission endurance and range compared to multi-rotor delivery drones.'
      },
      {
        tab: 'Lifesaving Logistics',
        headline: 'Built for urgent emergency medical delivery.',
        copy: 'Delivers time-critical medical supplies rapidly across riverine, remote, or disaster-cut corridors where ground transport cannot pass.'
      }
    ],
    applications: {
      defense:
        'Autonomous tactical resupply of medical kits, batteries, and critical field equipment to forward deployed units in austere, runway-free terrain.',
      civil:
        'Emergency medical supply delivery (vaccines, blood units, antivenom, trauma kits) to hard-to-reach rural clinics and flood-isolated communities across Bangladesh.'
    },
    next: 'bagro-vision'
  },

  'bagro-vision': {
    id: 'bagro-vision',
    name: 'BAGRO-Vision',
    subtitle: 'Smart Tactical Helmet',
    code: '[SOLDIER · AR SITUATIONAL AWARENESS]',
    domain: 'Land & Soldier',
    image: 'assets/product-bagro-vision.jpg',
    summary:
      'Arms soldiers with the eye of the tiger. Advanced augmented reality headset and tactical helmet delivering real-time situational awareness directly on the battlefield.',
    specs: [
      {
        title: 'Optical AR Visor',
        tag: 'MOD-01',
        body: 'Rugged dual-optic sensor suite paired with a dark heads-up augmented reality visor mounted directly to a tactical ballistic helmet.',
        rows: [
          ['OPTICS', 'Dual-Sensor Tactical Array'],
          ['DISPLAY', 'Integrated Augmented Reality HUD'],
          ['VISOR PROFILE', 'Battlefield Eye-Protection & Overlay']
        ]
      },
      {
        title: 'Situational Awareness',
        tag: 'MOD-02',
        body: 'Projects live mission context directly into the soldier’s line of sight—reducing head-down distraction and accelerating threat response.',
        rows: [
          ['LATENCY', 'Real-Time Tactical Feed'],
          ['ERGONOMICS', 'Hands-Free Head-Up Operation'],
          ['ETHOS', 'Arms Soldiers with the Eye of the Tiger']
        ]
      },
      {
        title: 'Ecosystem Sync',
        tag: 'MOD-03',
        body: 'Designed within the BAGRO defense stack to link individual infantry awareness with overhead UAV telemetry and targeting intelligence.',
        rows: [
          ['MOUNTING', 'Tactical Camo Helmet Platform'],
          ['UAV LINK', 'Real-Time Aerial Feed Ready'],
          ['DOMAIN', 'Dismounted Soldier Systems']
        ]
      }
    ],
    sandboxType: 'layers',
    sandboxTitle: 'BAGRO-VISION TACTICAL AR STACK',
    sandboxSubtitle: 'Inspect the soldier-mounted optics and heads-up display architecture.',
    layers: [
      {
        id: 'optics',
        label: 'Dual-Optic Sensor Pod',
        tag: 'AR-01',
        title: 'Frontline Visual Capture & Depth',
        desc: 'Helmet-mounted dual-lens sensor housing captures surrounding battlefield visuals in real time for enhanced spatial perception and live augmentation.'
      },
      {
        id: 'visor',
        label: 'Augmented Reality Visor',
        tag: 'AR-02',
        title: 'Head-Up Tactical Overlay',
        desc: 'Keeps the soldier’s eyes locked on the environment while overlaying navigation vectors, friendly markers, and overhead UAV intelligence.'
      },
      {
        id: 'chassis',
        label: 'Ballistic Tactical Shell',
        tag: 'AR-03',
        title: 'Field-Rugged Integration',
        desc: 'Balanced weight distribution across a camouflaged combat helmet frame with secure tactical rails and reinforced chinstrap assembly.'
      }
    ],
    qualities: [
      {
        tab: 'Eye of the Tiger',
        headline: 'Superior battlefield clarity when seconds decide outcomes.',
        copy: 'BAGRO-Vision fuses external sensor telemetry with intuitive augmented reality visuals, giving dismounted soldiers heightened awareness in complex terrain.'
      },
      {
        tab: 'Real-Time AR HUD',
        headline: 'Keep heads up and hands on equipment.',
        copy: 'Eliminates the vulnerability of staring down at handheld tablets by projecting critical tactical cues straight onto the integrated AR visor.'
      },
      {
        tab: 'Modular Helmet Rig',
        headline: 'Engineered for practical field wearability.',
        copy: 'Combines tactical protection, dual-optic sensors, and visor electronics into a streamlined, soldier-first wearable assembly.'
      },
      {
        tab: 'Connected Squad',
        headline: 'Bridges ground troops with BAGRO aerial systems.',
        copy: 'Built to serve as the human interface layer for autonomous reconnaissance drones, precision targeting feeds, and voice-commanded UAVs.'
      }
    ],
    applications: {
      defense:
        'Infantry situational awareness, urban tactical operations, night/low-visibility patrol enhancement, and live UAV-to-soldier aerial telemetry integration.',
      civil:
        'First-responder disaster search-and-rescue navigation, industrial hazard inspection, and coordinated emergency command operations.'
    },
    next: 'shikra'
  },

  shikra: {
    id: 'shikra',
    name: 'SHIKRA',
    subtitle: 'Precision Targeting System',
    code: '[CV-AI · INDEXED TARGET LOCK]',
    domain: 'Autonomy & AI',
    image: 'assets/product-shikra.jpg',
    summary:
      'User-friendly targeting system with enhanced target recognition. Minimizes probability of collateral damage. Indexing system numbers targets for the operator to easily choose from.',
    specs: [
      {
        title: 'Indexed Target Lock',
        tag: 'MOD-01',
        body: 'Automatically assigns crisp numeric indices (0, 1, 2) to recognized objects in the optical feed so operators lock targets with a single keystroke.',
        rows: [
          ['SELECTION UX', 'Single-Key Numeric Indexing (0 / 1 / 2)'],
          ['TRACKING', 'Continuous Real-Time Target Lock'],
          ['CONFIDENCE HUD', 'Live Target ID & Score Readout']
        ]
      },
      {
        title: 'Collateral Minimization',
        tag: 'MOD-02',
        body: 'Enhanced computer-vision target discrimination ensures human-in-the-loop precision and dramatically reduces unintended engagement risk.',
        rows: [
          ['SAFETY FOCUS', 'Minimizes Collateral Damage'],
          ['CONTROL MODEL', 'Human-in-the-Loop Operator Selection'],
          ['RECOGNITION', 'Enhanced Real-Time Vision AI']
        ]
      },
      {
        title: 'Platform Agnostic',
        tag: 'MOD-03',
        body: 'Lightweight vision software architecture adaptable across UAV optical gimbals, interceptor seekers, and ground monitoring stations.',
        rows: [
          ['INTERFACE', 'Keyboard & Ground Station HUD'],
          ['INTEGRATION', 'UAV & Interceptor Payloads'],
          ['ORIGIN', 'Developed by BAGRO Limited']
        ]
      }
    ],
    sandboxType: 'shikra',
    sandboxTitle: 'LIVE SHIKRA TARGET INDEXING SIMULATOR',
    sandboxSubtitle: 'Click any numbered target—or press keys 0, 1, or 2 on your keyboard—to lock on just like BAGRO’s operational HUD.',
    qualities: [
      {
        tab: 'Numeric Indexing',
        headline: 'Press 0, 1, or 2 to lock instantaneously.',
        copy: 'Instead of struggling with jittery joysticks on moving aerial video feeds, SHIKRA numbers every detected object so operators select the exact target in a split second.'
      },
      {
        tab: 'Collateral Reduction',
        headline: 'Precision discrimination protects non-combatants.',
        copy: 'Enhanced target recognition and persistent bounding-box lock ensure the system tracks only the verified, operator-selected entity.'
      },
      {
        tab: 'Operator Friendly',
        headline: 'Minimal training curve under high stress.',
        copy: 'Clean visual telemetry ([LOCKED] ID:31) provides unambiguous feedback so operators remain decisive in fast-moving environments.'
      },
      {
        tab: 'Edge Vision AI',
        headline: 'Real-time bounding-box recognition on live video.',
        copy: 'Designed to run cleanly on tactical ground control terminals and aerial optical payloads with zero unnecessary clutter.'
      }
    ],
    applications: {
      defense:
        'Precision aerial reconnaissance tracking, counter-UAS visual lock-on, and human-in-the-loop targeting assistance minimizing collateral risk.',
      civil:
        'Automated maritime/border monitoring, wildlife and forest surveillance, and rapid search-and-rescue subject tracking from aerial feeds.'
    },
    next: 'acharjo'
  },

  acharjo: {
    id: 'acharjo',
    name: 'ACHARJO',
    subtitle: 'Bangla Voice Command Drone',
    code: '[PATENTED · BENGALI VOICE UAV]',
    domain: 'Autonomy & Air',
    image: 'assets/product-acharjo.jpg',
    summary:
      'Easy-to-use voice command system for Bengali speakers. Allows for hands-free use of drones. Granted an official patent by the Ministry of Industries, Government of Bangladesh.',
    specs: [
      {
        title: 'Patented Invention',
        tag: 'MOD-01',
        body: 'Formally granted a patent by the Ministry of Industries, Government of Bangladesh (GoB), and covered across national print and broadcast media.',
        rows: [
          ['PATENT STATUS', 'Granted · Ministry of Industries, GoB'],
          ['PRESS COVERAGE', 'Prothom Alo, Somoy TV, Desh TV, Ch 24'],
          ['LANGUAGE', 'Native Bengali (Bangla) Speech']
        ]
      },
      {
        title: 'Hands-Free Control',
        tag: 'MOD-02',
        body: 'Operators direct takeoff, altitude adjustments, and flight maneuvers using natural Bengali speech commands without touching a controller.',
        rows: [
          ['SAMPLE COMMAND', '“চালক: উপরে যাও” (Ascend)'],
          ['OPERATION', 'Hands-Free Autonomous Execution'],
          ['FEEDBACK', 'Live Ground Telemetry Terminal']
        ]
      },
      {
        title: 'Dual-Use Utility',
        tag: 'MOD-03',
        body: 'Designed for intuitive operation by Bengali-speaking personnel across both civil infrastructure/disaster missions and military scenarios.',
        rows: [
          ['SECTORS', 'Civil & Military Applications'],
          ['AIRFRAME', 'Tactical Quadcopter Platform'],
          ['ACCESSIBILITY', 'Zero Language Barrier for Local Operators']
        ]
      }
    ],
    sandboxType: 'acharjo',
    sandboxTitle: 'ACHARJO BANGLA VOICE COMMAND CONSOLE',
    sandboxSubtitle: 'Trigger native Bengali voice commands to observe the live ground-control flight telemetry sequence.',
    qualities: [
      {
        tab: 'GoB Patented',
        headline: 'Officially patented by the Ministry of Industries, GoB.',
        copy: 'ACHARJO represents a landmark indigenous aerospace patent in Bangladesh, validating BAGRO’s leadership in localized autonomous flight control.'
      },
      {
        tab: 'Native Bangla Voice',
        headline: 'Speak naturally in Bengali to command flight.',
        copy: 'Engineered specifically for Bengali speakers—interpreting voice directives like “চালক: উপরে যাও” and translating them into stabilized autonomous altitude and flight actions.'
      },
      {
        tab: 'Hands-Free Utility',
        headline: 'Operate drones while keeping both hands on mission tasks.',
        copy: 'Allows field engineers, first responders, and soldiers to launch and position aerial assets without putting down essential tools or equipment.'
      },
      {
        tab: 'Nationally Recognized',
        headline: 'Acclaimed across Bangladesh’s major media outlets.',
        copy: 'Demonstrated live on Somoy TV, Desh TV (“বাংলা ভাষা শুনেই চলবে ড্রোন ‘আচার্য’”), Channel 24, and featured in Prothom Alo Business, Bonik Barta, and Daily Campus.'
      }
    ],
    applications: {
      defense:
        'Hands-free tactical scouting and perimeter overwatch allowing soldiers to launch and command reconnaissance drones effortlessly in native Bengali.',
      civil:
        'Accessible aerial inspection, agricultural monitoring, emergency response, and disaster surveying for Bengali-speaking civil operators with minimal pilot training.'
    },
    next: 'ulka'
  }
};

const SEARCH_INDEX = [
  ...Object.values(BAGRO_SYSTEMS).map((s) => ({
    title: `${s.name} — ${s.subtitle}`,
    tag: s.code,
    desc: s.summary,
    action: () => openProductDossier(s.id)
  })),
  {
    title: 'GoB Patent Grant — Bangla Voice Command Drone',
    tag: '[MILESTONE · PATENT]',
    desc: 'Patent granted by the Ministry of Industries, Government of Bangladesh for inventing ACHARJO.',
    action: () => scrollToHomeSection('recognition')
  },
  {
    title: 'Bangladesh Army Chief of Army Staff Recognition',
    tag: '[MILESTONE · DEFENSE]',
    desc: 'Formal recognition for contributions to the indigenous UAV sector at the Indigenous UAV Exhibition.',
    action: () => scrollToHomeSection('recognition')
  },
  {
    title: 'Download BAGRO Company Brochure (PDF)',
    tag: '[RESOURCE · PDF]',
    desc: 'Official 2-page BAGRO Limited company brochure featuring all 5 products and press clippings.',
    action: () => {
      const a = document.createElement('a');
      a.href = 'assets/brochure.pdf';
      a.download = 'BAGRO-Limited-Brochure.pdf';
      a.click();
      closeAllDrawers();
    }
  }
];

/* ==========================================================================
   STATE & DOM ELEMENTS
   ========================================================================== */
const header = document.getElementById('site-header');
const navOverlay = document.getElementById('nav-overlay');
const homeView = document.getElementById('home-view');
const productView = document.getElementById('product-view');
const mobileToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const searchInput = document.getElementById('global-search-input');
const searchResults = document.getElementById('search-results');

let activeDrawer = null;
let activeSystemId = null;
let lastScrollY = window.scrollY;
let shikraLockedIndex = 2;

/* ==========================================================================
   SMART-STICKY HEADER & FROSTED BACKDROP
   ========================================================================== */
window.addEventListener(
  'scroll',
  () => {
    const currentY = window.scrollY;
    if (currentY > 36) {
      header.classList.add('is-frosted');
    } else {
      header.classList.remove('is-frosted');
    }

    if (!activeDrawer && !mobileDrawer.classList.contains('is-open')) {
      if (currentY > 140 && currentY > lastScrollY + 6) {
        header.classList.add('is-hidden-scroll');
      } else if (currentY < lastScrollY - 4 || currentY <= 60) {
        header.classList.remove('is-hidden-scroll');
      }
    }
    lastScrollY = currentY;
  },
  { passive: true }
);

/* ==========================================================================
   MEGA-MENU & SEARCH DRAWER LOGIC
   ========================================================================== */
function openDrawer(name) {
  if (activeDrawer === name) {
    closeAllDrawers();
    return;
  }
  closeAllDrawers(false);
  activeDrawer = name;
  header.classList.add('drawer-open');
  header.classList.remove('is-hidden-scroll');
  navOverlay.classList.add('is-open');

  document.querySelectorAll('.nav-trigger').forEach((btn) => {
    const match = btn.dataset.drawer === name;
    btn.classList.toggle('is-active', match);
    btn.setAttribute('aria-expanded', match ? 'true' : 'false');
  });

  const panel = document.querySelector(`[data-drawer-panel="${name}"]`);
  if (panel) {
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
  }

  if (name === 'search' && searchInput) {
    setTimeout(() => searchInput.focus(), 60);
    renderSearchResults(searchInput.value);
  }
}

function closeAllDrawers(resetOverlay = true) {
  activeDrawer = null;
  header.classList.remove('drawer-open');
  if (resetOverlay) navOverlay.classList.remove('is-open');

  document.querySelectorAll('.nav-trigger').forEach((btn) => {
    btn.classList.remove('is-active');
    btn.setAttribute('aria-expanded', 'false');
  });

  document.querySelectorAll('.mega-drawer').forEach((panel) => {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
  });
}

document.querySelectorAll('.nav-trigger').forEach((btn) => {
  btn.addEventListener('click', () => openDrawer(btn.dataset.drawer));
});

navOverlay.addEventListener('click', () => {
  closeAllDrawers();
  closeMobileDrawer();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllDrawers();
    closeMobileDrawer();
  }
  // SHIKRA live keyboard targeting when viewing SHIKRA dossier
  if (activeSystemId === 'shikra' && ['0', '1', '2'].includes(e.key)) {
    selectShikraTarget(Number(e.key));
  }
});

// Capability hover highlighting inside mega-menus
const CAP_FILTER_MAP = {
  'air-defense': ['ulka'],
  'air-vtol': ['meghdoot'],
  'air-voice': ['acharjo'],
  'land-ar': ['bagro-vision'],
  'land-target': ['shikra'],
  'auto-cv': ['shikra'],
  'auto-asr': ['acharjo']
};

document.querySelectorAll('.cap-item').forEach((btn) => {
  const activate = () => {
    const parentDrawer = btn.closest('.mega-drawer');
    parentDrawer.querySelectorAll('.cap-item').forEach((el) => el.classList.remove('is-active'));
    btn.classList.add('is-active');

    const ids = CAP_FILTER_MAP[btn.dataset.capGroup] || [];
    parentDrawer.querySelectorAll('.mega-sys-link').forEach((link) => {
      const highlighted = ids.includes(link.dataset.system);
      link.style.opacity = highlighted ? '1' : '0.35';
    });
  };
  btn.addEventListener('mouseenter', activate);
  btn.addEventListener('focus', activate);
  btn.addEventListener('click', activate);
});

/* Mobile Drawer */
function closeMobileDrawer() {
  mobileDrawer.classList.remove('is-open');
  mobileDrawer.setAttribute('aria-hidden', 'true');
  mobileToggle.classList.remove('is-open');
  mobileToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

mobileToggle.addEventListener('click', () => {
  const open = !mobileDrawer.classList.contains('is-open');
  if (open) {
    closeAllDrawers();
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle.classList.add('is-open');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  } else {
    closeMobileDrawer();
  }
});

/* Search Filter */
function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const matches = q
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.tag.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      )
    : SEARCH_INDEX.slice(0, 6);

  searchResults.innerHTML = '';
  if (!matches.length) {
    searchResults.innerHTML =
      '<p class="mono-meta">NO MATCHING BAGRO SYSTEMS OR RECORDS FOUND.</p>';
    return;
  }

  matches.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-result-card';
    btn.innerHTML = `
      <span class="mono-tag">${item.tag}</span>
      <span class="search-result-title">${item.title}</span>
      <span class="search-result-desc">${item.desc}</span>
    `;
    btn.addEventListener('click', item.action);
    searchResults.appendChild(btn);
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
}

/* ==========================================================================
   VIEW ROUTING: HOMEPAGE <-> ANDURIL PRODUCT DOSSIER
   ========================================================================== */
function showHomeView(scrollTargetId = null) {
  activeSystemId = null;
  productView.classList.add('is-hidden');
  productView.setAttribute('aria-hidden', 'true');
  homeView.classList.remove('is-hidden');
  homeView.setAttribute('aria-hidden', 'false');
  closeAllDrawers();
  closeMobileDrawer();

  if (window.location.hash.startsWith('#system/')) {
    history.pushState(null, '', '#home');
  }

  if (scrollTargetId) {
    setTimeout(() => {
      const target = document.getElementById(scrollTargetId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  observeReveals();
}

function scrollToHomeSection(sectionId) {
  if (homeView.classList.contains('is-hidden')) {
    showHomeView(sectionId);
  } else {
    closeAllDrawers();
    closeMobileDrawer();
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openProductDossier(systemId, pushHash = true) {
  const sys = BAGRO_SYSTEMS[systemId];
  if (!sys) return;

  activeSystemId = systemId;
  closeAllDrawers();
  closeMobileDrawer();

  if (pushHash) {
    history.pushState(null, '', `#system/${systemId}`);
  }

  homeView.classList.add('is-hidden');
  homeView.setAttribute('aria-hidden', 'true');
  productView.classList.remove('is-hidden');
  productView.setAttribute('aria-hidden', 'false');

  renderProductDossier(sys);
  window.scrollTo({ top: 0, behavior: 'instant' });
  observeReveals();
}

function renderProductDossier(sys) {
  const nextSys = BAGRO_SYSTEMS[sys.next];
  const switcherHtml = Object.values(BAGRO_SYSTEMS)
    .map(
      (item) => `
      <button type="button" class="dossier-pill ${item.id === sys.id ? 'is-active' : ''}" data-system="${item.id}">
        ${item.name}
      </button>`
    )
    .join('');

  const specsHtml = sys.specs
    .map(
      (card) => `
      <article class="chamfer-spec-card reveal-up">
        <div>
          <div class="chamfer-card-top">
            <h5 class="chamfer-card-title">${card.title}</h5>
            <span class="mono-meta dark-mono">${card.tag}</span>
          </div>
          <p class="chamfer-card-body">${card.body}</p>
        </div>
        <div class="spec-kv-list">
          ${card.rows
            .map(
              ([k, v]) => `
            <div class="spec-kv-row">
              <span class="spec-k">${k}</span>
              <span class="spec-v">${v}</span>
            </div>`
            )
            .join('')}
        </div>
      </article>`
    )
    .join('');

  const sandboxHtml = buildSandboxMarkup(sys);

  const tabsHtml = sys.qualities
    .map(
      (q, i) => `
      <button type="button" class="quality-tab-btn ${i === 0 ? 'is-active' : ''}" data-quality-idx="${i}">
        ${q.tab}
      </button>`
    )
    .join('');

  productView.innerHTML = `
    <!-- PRODUCT SLICE 1: HEADER & HERO -->
    <section class="dossier-header-slice">
      <div class="dossier-breadcrumb-bar">
        <button type="button" class="dossier-back-btn" data-nav="home">← ALL BAGRO SYSTEMS</button>
        <div class="dossier-switcher">${switcherHtml}</div>
      </div>

      <div class="grid-12 dossier-title-row">
        <h1>${sys.name}</h1>
      </div>

      <div class="grid-12 dossier-meta-strip">
        <div class="dossier-meta-cat">
          <p class="mono-tag">${sys.code}</p>
          <p class="mono-meta" style="margin-top:0.45rem;">${sys.subtitle.toUpperCase()}</p>
        </div>
        <p class="dossier-meta-summary">${sys.summary}</p>
        <div class="dossier-meta-scroll">
          <button type="button" class="circle-scroll-btn" id="dossier-scroll-specs" aria-label="Scroll to technical dossier">
            <svg width="16" height="16"><use href="#icon-arrow-down" /></svg>
          </button>
        </div>
      </div>

      <div class="dossier-hero-stage reveal-up">
        <img src="${sys.image}" alt="${sys.name} — ${sys.subtitle}" />
        <div class="scrim-bottom"></div>
      </div>
    </section>

    <!-- PRODUCT SLICE 2: CHAMFERED 45° GENERAL SYSTEM DESC CARDS -->
    <section id="dossier-specs" class="dossier-specs-slice">
      <div class="grid-12 specs-section-heading">
        <div class="col-span-6">
          <p class="eyebrow">GENERAL SYSTEM DESCRIPTION</p>
        </div>
        <div class="col-span-6 text-right-desktop">
          <span class="mono-meta">BAGRO TECHNICAL DOSSIER // ${sys.domain.toUpperCase()}</span>
        </div>
      </div>
      <div class="spec-cards-grid">${specsHtml}</div>
    </section>

    <!-- PRODUCT SLICE 3: INTERACTIVE TACTICAL TELEMETRY SANDBOX -->
    <section class="dossier-sandbox-slice">
      <div class="sandbox-panel reveal-up">
        ${sandboxHtml}
      </div>
    </section>

    <!-- PRODUCT SLICE 4: BUILD QUALITIES (4-TAB + BRIGHT WHITE #FFFFFF PANEL) -->
    <section class="dossier-qualities-slice">
      <p class="eyebrow">OPERATIONAL QUALITIES</p>
      <div class="qualities-tabs" role="tablist">${tabsHtml}</div>
      <div class="quality-white-panel" id="quality-panel">
        <div class="quality-panel-left">
          <span class="mono-meta dark-mono" id="quality-counter">01 / 04</span>
          <div class="quality-giant-num" id="quality-num">1</div>
          <h4 id="quality-headline">${sys.qualities[0].headline}</h4>
          <p class="quality-panel-copy" id="quality-copy">${sys.qualities[0].copy}</p>
        </div>
        <div class="quality-panel-media">
          <img src="${sys.image}" alt="${sys.name} Capability Visual" />
        </div>
      </div>
    </section>

    <!-- PRODUCT SLICE 5: DEFENSE VS CIVIL APPLICATIONS -->
    <section class="dossier-applications-slice">
      <p class="eyebrow">MISSION APPLICATIONS</p>
      <div class="apps-two-col">
        <div class="app-col">
          <span class="mono-tag">[01 · DEFENSE &amp; TACTICAL]</span>
          <h6>Defense</h6>
          <p>${sys.applications.defense}</p>
        </div>
        <div class="app-col">
          <span class="mono-tag">[02 · CIVIL &amp; DUAL-USE]</span>
          <h6>Civil &amp; Humanitarian</h6>
          <p>${sys.applications.civil}</p>
        </div>
      </div>
    </section>

    <!-- PRODUCT SLICE 6: NEXT SYSTEM BANNER (#8E9291) -->
    <section class="dossier-next-slice">
      <div>
        <p class="eyebrow dark-eyebrow">NEXT SYSTEM IN PORTFOLIO</p>
        <h3 style="margin-top:0.4rem;font-weight:700;">${nextSys.name} — ${nextSys.subtitle}</h3>
      </div>
      <div style="display:flex;gap:1.25rem;flex-wrap:wrap;align-items:center;">
        <button type="button" class="link-btn secondary dark-outline" data-system="${nextSys.id}">
          <span>Open ${nextSys.name} Dossier</span>
        </button>
        <a href="assets/brochure.pdf" download="BAGRO-Limited-Brochure.pdf" class="link-btn dark-link">
          <span>Download Brochure PDF</span>
          <svg class="arrow-tr"><use href="#icon-arrow-tr" /></svg>
        </a>
      </div>
    </section>
  `;

  wireDossierInteractions(sys);
}

function buildSandboxMarkup(sys) {
  if (sys.sandboxType === 'shikra') {
    return `
      <div class="sandbox-viewport">
        <img src="${sys.image}" alt="" class="sandbox-bg-img" />
        <div class="sandbox-hud-top">
          <span class="sandbox-status-live"><span class="live-dot"></span>SHIKRA EO/IR FEED ACTIVE</span>
          <span id="shikra-lock-readout" style="color:#ff3535;">[LOCKED] ID:31 · CONF 0.61</span>
        </div>
        <div class="sandbox-stage-center">
          <div class="shikra-targets-layer">
            <button type="button" class="target-box" data-shikra-idx="0" style="top:18%;left:14%;width:92px;height:68px;">
              [0] TRK-08
            </button>
            <button type="button" class="target-box" data-shikra-idx="1" style="top:46%;left:42%;width:96px;height:72px;">
              [1] TRK-14
            </button>
            <button type="button" class="target-box is-locked" data-shikra-idx="2" style="top:24%;right:14%;width:118px;height:80px;">
              [2] LOCKED ID:31
            </button>
          </div>
        </div>
        <div class="sandbox-hud-bottom">
          <span>COLLATERAL FILTER: ENABLED</span>
          <span>PRESS KEY [0] / [1] / [2]</span>
        </div>
      </div>
      <div class="sandbox-controls">
        <div>
          <p class="eyebrow">INTERACTIVE OPERATOR HUD</p>
          <h5 style="margin:0.55rem 0 0.75rem;">${sys.sandboxTitle}</h5>
          <p style="font-size:0.92rem;color:rgba(255,255,255,0.74);line-height:1.45;">${sys.sandboxSubtitle}</p>
        </div>
        <div class="sandbox-btn-group">
          <button type="button" class="sandbox-action-btn" data-shikra-idx="0">
            <span>Press '0' — Lock Target Index 0</span>
            <span class="mono-tag">TRK-08 · 0.89</span>
          </button>
          <button type="button" class="sandbox-action-btn" data-shikra-idx="1">
            <span>Press '1' — Lock Target Index 1</span>
            <span class="mono-tag">TRK-14 · 0.76</span>
          </button>
          <button type="button" class="sandbox-action-btn is-active" data-shikra-idx="2">
            <span>Press '2' — Lock Target Index 2</span>
            <span class="mono-tag">ID:31 · 0.61</span>
          </button>
        </div>
      </div>
    `;
  }

  if (sys.sandboxType === 'acharjo') {
    return `
      <div class="sandbox-viewport">
        <img src="${sys.image}" alt="" class="sandbox-bg-img" />
        <div class="sandbox-hud-top">
          <span class="sandbox-status-live"><span class="live-dot"></span>ASR-BN VOICE LINK READY</span>
          <span>PATENTED · GoB</span>
        </div>
        <div class="sandbox-stage-center">
          <div class="voice-terminal" id="acharjo-terminal">
            <div class="voice-bn-banner" id="acharjo-bn-phrase">চালক: উপরে যাও</div>
            <div id="acharjo-log">
              &gt; listening for Bengali speech...<br />
              &gt; recognized: "চালক: উপরে যাও" [ASCEND]<br />
              &gt; taking off...<br />
              &gt; Altitude: 1.8m → 3.4m → 5.0m<br />
              &gt; Reached target altitude · Hover stabilized.
            </div>
          </div>
        </div>
        <div class="sandbox-hud-bottom">
          <span>MODE: HANDS-FREE AUTONOMOUS</span>
          <span>TELEMETRY: NOMINAL</span>
        </div>
      </div>
      <div class="sandbox-controls">
        <div>
          <p class="eyebrow">INTERACTIVE VOICE CONSOLE</p>
          <h5 style="margin:0.55rem 0 0.75rem;">${sys.sandboxTitle}</h5>
          <p style="font-size:0.92rem;color:rgba(255,255,255,0.74);line-height:1.45;">${sys.sandboxSubtitle}</p>
        </div>
        <div class="sandbox-btn-group">
          <button type="button" class="sandbox-action-btn is-active" data-voice-cmd="ascend">
            <span>“চালক: উপরে যাও” (Ascend)</span>
            <span class="mono-tag">CMD-01</span>
          </button>
          <button type="button" class="sandbox-action-btn" data-voice-cmd="hover">
            <span>“চালক: স্থির থাকো” (Hold Position)</span>
            <span class="mono-tag">CMD-02</span>
          </button>
          <button type="button" class="sandbox-action-btn" data-voice-cmd="rtl">
            <span>“চালক: ফিরে এসো” (Return &amp; Land)</span>
            <span class="mono-tag">CMD-03</span>
          </button>
        </div>
      </div>
    `;
  }

  // Hardware Layer Inspector for ULKA, MEGHDOOT, BAGRO-Vision
  const firstLayer = sys.layers[0];
  return `
    <div class="sandbox-viewport">
      <img src="${sys.image}" alt="" class="sandbox-bg-img" />
      <div class="sandbox-hud-top">
        <span class="sandbox-status-live"><span class="live-dot"></span>SYSTEM INSPECTOR ACTIVE</span>
        <span id="layer-tag-readout">${firstLayer.tag}</span>
      </div>
      <div class="sandbox-stage-center">
        <div class="layer-callout-card">
          <span class="mono-tag" id="layer-callout-tag">${firstLayer.tag}</span>
          <h6 id="layer-callout-title">${firstLayer.title}</h6>
          <p id="layer-callout-desc">${firstLayer.desc}</p>
        </div>
      </div>
      <div class="sandbox-hud-bottom">
        <span>PLATFORM: ${sys.name}</span>
        <span>INDIGENOUS DESIGN · BD</span>
      </div>
    </div>
    <div class="sandbox-controls">
      <div>
        <p class="eyebrow">EXPLORE FEATURES · ACTIVATE LAYERS</p>
        <h5 style="margin:0.55rem 0 0.75rem;">${sys.sandboxTitle}</h5>
        <p style="font-size:0.92rem;color:rgba(255,255,255,0.74);line-height:1.45;">${sys.sandboxSubtitle}</p>
      </div>
      <div class="sandbox-btn-group">
        ${sys.layers
          .map(
            (layer, i) => `
          <button type="button" class="sandbox-action-btn ${i === 0 ? 'is-active' : ''}" data-layer-idx="${i}">
            <span>${layer.label}</span>
            <span class="mono-tag">${layer.tag}</span>
          </button>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function selectShikraTarget(idx) {
  shikraLockedIndex = idx;
  const meta = [
    { id: 'TRK-08', conf: '0.89' },
    { id: 'TRK-14', conf: '0.76' },
    { id: 'ID:31', conf: '0.61' }
  ][idx];

  const readout = document.getElementById('shikra-lock-readout');
  if (readout && meta) {
    readout.textContent = `[LOCKED] ${meta.id} · CONF ${meta.conf}`;
  }

  productView.querySelectorAll('.target-box').forEach((box) => {
    const i = Number(box.dataset.shikraIdx);
    const active = i === idx;
    box.classList.toggle('is-locked', active);
    const labels = ['TRK-08', 'TRK-14', 'ID:31'];
    box.textContent = active ? `[${i}] LOCKED ${labels[i]}` : `[${i}] ${labels[i]}`;
  });

  productView.querySelectorAll('.sandbox-action-btn[data-shikra-idx]').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.shikraIdx) === idx);
  });
}

function wireDossierInteractions(sys) {
  // Scroll button
  const scrollBtn = document.getElementById('dossier-scroll-specs');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const el = document.getElementById('dossier-specs');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Quality Tabs
  productView.querySelectorAll('.quality-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.qualityIdx);
      const q = sys.qualities[idx];
      productView.querySelectorAll('.quality-tab-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      document.getElementById('quality-counter').textContent = `0${idx + 1} / 0${sys.qualities.length}`;
      document.getElementById('quality-num').textContent = String(idx + 1);
      document.getElementById('quality-headline').textContent = q.headline;
      document.getElementById('quality-copy').textContent = q.copy;
    });
  });

  // Sandbox Interactions
  if (sys.sandboxType === 'shikra') {
    productView.querySelectorAll('[data-shikra-idx]').forEach((el) => {
      el.addEventListener('click', () => selectShikraTarget(Number(el.dataset.shikraIdx)));
    });
  } else if (sys.sandboxType === 'acharjo') {
    const VOICE_LOGS = {
      ascend: {
        phrase: 'চালক: উপরে যাও',
        log: '&gt; listening for Bengali speech...<br />&gt; recognized: "চালক: উপরে যাও" [ASCEND]<br />&gt; taking off...<br />&gt; Altitude: 1.8m → 3.4m → 5.0m<br />&gt; Reached target altitude · Hover stabilized.'
      },
      hover: {
        phrase: 'চালক: স্থির থাকো',
        log: '&gt; voice directive received: "চালক: স্থির থাকো" [HOLD]<br />&gt; GPS/optical flow lock engaged...<br />&gt; Velocity: 0.0 m/s · Drift &lt; 0.1m<br />&gt; Holding station · Waiting for next command...'
      },
      rtl: {
        phrase: 'চালক: ফিরে এসো',
        log: '&gt; voice directive received: "চালক: ফিরে এসো" [RETURN HOME]<br />&gt; Plotting autonomous return corridor...<br />&gt; Descending smoothly: 5.0m → 2.0m → 0.0m<br />&gt; Touchdown confirmed · Motors disarmed.'
      }
    };
    productView.querySelectorAll('[data-voice-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = VOICE_LOGS[btn.dataset.voiceCmd];
        if (!cmd) return;
        productView.querySelectorAll('[data-voice-cmd]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.getElementById('acharjo-bn-phrase').textContent = cmd.phrase;
        document.getElementById('acharjo-log').innerHTML = cmd.log;
      });
    });
  } else if (sys.layers) {
    productView.querySelectorAll('[data-layer-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const layer = sys.layers[Number(btn.dataset.layerIdx)];
        productView.querySelectorAll('[data-layer-idx]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.getElementById('layer-tag-readout').textContent = layer.tag;
        document.getElementById('layer-callout-tag').textContent = layer.tag;
        document.getElementById('layer-callout-title').textContent = layer.title;
        document.getElementById('layer-callout-desc').textContent = layer.desc;
      });
    });
  }
}

/* ==========================================================================
   DELEGATED CLICK & KEYBOARD HANDLERS
   ========================================================================== */
document.addEventListener('click', (e) => {
  const sysEl = e.target.closest('[data-system]');
  if (sysEl) {
    e.preventDefault();
    openProductDossier(sysEl.dataset.system);
    return;
  }

  const homeEl = e.target.closest('[data-nav="home"]');
  if (homeEl) {
    e.preventDefault();
    showHomeView();
    return;
  }

  const scrollEl = e.target.closest('[data-scroll]');
  if (scrollEl) {
    e.preventDefault();
    scrollToHomeSection(scrollEl.dataset.scroll);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const active = document.activeElement;
    if (active && active.hasAttribute('data-system') && active.getAttribute('role') === 'button') {
      e.preventDefault();
      openProductDossier(active.dataset.system);
    }
  }
});

/* Browser Back/Forward Hash Sync */
function handleHashRoute() {
  const hash = window.location.hash;
  if (hash.startsWith('#system/')) {
    const id = hash.replace('#system/', '');
    if (BAGRO_SYSTEMS[id]) {
      openProductDossier(id, false);
      return;
    }
  }
  showHomeView();
}

window.addEventListener('popstate', handleHashRoute);

/* ==========================================================================
   INTERSECTION OBSERVER FOR KINETIC REVEALS
   ========================================================================== */
let revealObserver = null;

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const els = document.querySelectorAll('.reveal-up');
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
  );

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      el.classList.add('is-visible');
    } else {
      revealObserver.observe(el);
    }
  });
}

// Initial boot
if (window.location.hash.startsWith('#system/')) {
  handleHashRoute();
} else {
  observeReveals();
}
