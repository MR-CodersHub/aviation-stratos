/* ==========================================================================
   Stratos â€” Dynamic Data Store (Services & Blog Articles)
   ========================================================================== */

window.STRATOS_SERVICES = {
  'ramp-marshalling': {
    id: 'ramp-marshalling',
    category: 'ground-handling',
    categoryLabel: 'Ground Handling',
    title: 'Ramp Handling & Aircraft Marshalling',
    tagline: 'Zero-incident airside turnaround coordination for narrow-body, wide-body, and executive fleets.',
    image: '../assets/images/ground-handling.jpg',
    sla: '25-min Narrow-Body Turnaround',
    certifications: 'IATA ISAGO & IS-BAH Stage III',
    description:
      'Our licensed ramp teams execute every arrival and departure under strict wing-walking, FOD-check, and pushback protocols. From GPU/ASU power connections to towbarless pushback, every second on stand is tracked against your schedule.',
    features: [
      'Certified marshalling, wing-walking, and chocking for all ICAO Code Aâ€“F aircraft',
      'Towbarless pushback tugs, 400Hz GPU, Air Start Units (ASU), and Air Conditioning Units',
      'Potable water replenishment, lavatory servicing, and cabin deep-cleaning crews',
      'Dedicated Turnaround Coordinator (TRC) with live milestone timestamps'
    ],
    faqs: [
      { q: 'How quickly can Stratos activate ad-hoc ramp handling?', a: 'For existing network stations, ad-hoc turnarounds can be confirmed within 45 minutes of PPR/slot approval.' },
      { q: 'Do you support wide-body freighters and nose-loading?', a: 'Yes, we operate main-deck high-loaders and specialized wide-body tugs at 45+ cargo-capable hubs.' }
    ],
    tiers: [
      { name: 'Light / Executive Jet', price: '$420', unit: 'per turn', items: ['Marshalling & chocks', 'GPU & potable water', 'Baggage & crew transfer'] },
      { name: 'Narrow-Body Commercial', price: '$1,150', unit: 'per turn', items: ['Full ramp & pushback', 'Belt loaders & stairs', 'Loadsheet & TRC'], featured: true },
      { name: 'Wide-Body / Freighter', price: '$2,450', unit: 'per turn', items: ['Dual-aisle GSE suite', 'Main-deck ULD loaders', 'Dedicated duty manager'] }
    ]
  },
  'vip-concierge': {
    id: 'vip-concierge',
    category: 'ground-handling',
    categoryLabel: 'Ground Handling',
    title: 'Passenger, Crew & VIP Concierge',
    tagline: 'Discreet FBO tarmac transfers, customs fast-track, and terminal passenger care.',
    image: '../assets/images/hero-window.jpg',
    sla: '8-min Curb-to-Cabin Transfer',
    certifications: 'IS-BAH Stage III Accredited',
    description:
      'Whether managing 300 commercial passengers or a head-of-state delegation, our passenger service agents deliver calm, punctual terminal and airside hospitality with zero friction through security and immigration.',
    features: [
      'Private tarmac limousine transfers and discreet VIP lounge escort',
      'Dedicated commercial check-in, gate boarding, and PRM mobility assistance',
      'In-flight executive catering sourcing and diplomatic baggage custody',
      '24/7 crew hotel contracting and airside crew transport'
    ],
    faqs: [
      { q: 'Can you arrange airside ramp access for VIP vehicles?', a: 'Yes, subject to airport authority security clearance, we coordinate direct apron-side vehicle escorts.' },
      { q: 'Do you handle irregular operations (IRROPS) rebooking?', a: 'Our station supervisors manage hotel vouchers, meal kits, and passenger re-accommodation during diversions.' }
    ],
    tiers: [
      { name: 'Crew & Light Charter', price: '$290', unit: 'per movement', items: ['Crew fast-track', 'Apron minivan transfer', 'Flight deck briefing'] },
      { name: 'VIP / Executive FBO', price: '$680', unit: 'per movement', items: ['Private lounge & CIQ', 'Tarmac luxury sedan', 'Bespoke catering coord'], featured: true },
      { name: 'Scheduled Airline Terminal', price: 'Custom', unit: 'monthly SLA', items: ['Dedicated check-in desks', 'Gate & PRM staffing', 'DCS integration'] }
    ]
  },
  'cargo-deicing': {
    id: 'cargo-deicing',
    category: 'ground-handling',
    categoryLabel: 'Ground Handling',
    title: 'Cargo ULD Loading & Winter De-Icing',
    tagline: 'Temperature-controlled freight handling and SAE-compliant Type I/IV anti-icing.',
    image: '../assets/images/ground-handling.jpg',
    sla: '12-min Two-Truck De-Ice',
    certifications: 'IATA CEIV Pharma & SAE AS6285',
    description:
      'Protect payload integrity and winter departure slots with certified loadmasters, main-deck ULD equipment, and dual-operator enclosed de-icing trucks calibrated for rapid frost and snow removal.',
    features: [
      'Weight & balance load control (automated & manual backup loadsheets)',
      'Pharma active-container monitoring and dangerous goods (DGR) acceptance',
      'One-step and two-step Type I / Type IV glycol de-icing & anti-icing',
      'Real-time glycol usage reporting and environmental recovery'
    ],
    faqs: [
      { q: 'Are your de-icing crews audited to SAE AS6285?', a: 'Yes, all winter stations complete annual SAE AS6285/6286 training and holdover-time verification.' },
      { q: 'Do you handle lithium battery and DGR cargo?', a: 'Our IATA DGR-certified specialists inspect, label, and segregate regulated shipments.' }
    ],
    tiers: [
      { name: 'Belly Cargo Handling', price: '$540', unit: 'per turn', items: ['ULD ramp transport', 'Loadsheet & trim', 'DGR acceptance check'] },
      { name: 'Winter De-Icing Ready', price: '$890', unit: 'base + glycol', items: ['Priority pad slot', 'Type I & IV capability', 'Holdover time log'], featured: true },
      { name: 'Full Freighter Ops', price: '$2,100', unit: 'per turn', items: ['Main-deck 15T/30T loader', 'Cold-chain monitoring', 'Customs bond escort'] }
    ]
  },
  'permits-clearance': {
    id: 'permits-clearance',
    category: 'flight-support',
    categoryLabel: 'Flight Support',
    title: 'Overflight & Landing Permits',
    tagline: 'Rapid civil aviation clearances across Europe, the Middle East, Africa, and Asia-Pacific.',
    image: '../assets/images/flight-support.jpg',
    sla: 'Under 2 Hours Urgent Clearances',
    certifications: '24/7 CAA Direct Liaison',
    description:
      'Navigating bilateral traffic rights, diplomatic clearances, and short-notice charter permits requires direct CAA relationships. Our permit desk monitors every validity window and revision automatically.',
    features: [
      'Scheduled, charter, private, and diplomatic overflight & landing permits',
      'Airport slot allocation (SCR/SMA) and Prior Permission Required (PPR)',
      'Automatic permit revision tracking on ETD/route changes',
      'Zero hidden third-party markups with transparent CAA fee pass-through'
    ],
    faqs: [
      { q: 'Can you secure emergency medevac or AOG permits?', a: 'Yes, our 24/7 OCC maintains direct duty-officer lines with civil aviation authorities for emergency clearances.' },
      { q: 'What documents are needed for a charter landing permit?', a: 'Typically AOC, Airworthiness, Noise Certificate, Insurance, and passenger/crew manifest depending on the state.' }
    ],
    tiers: [
      { name: 'Single Overflight', price: '$95', unit: 'per country', items: ['CAA filing & follow-up', 'Revision monitoring', '24/7 OCC status'] },
      { name: 'Multi-Sector Trip Pack', price: '$490', unit: 'up to 5 sectors', items: ['Overflight + landing', 'Slot & PPR coordination', 'AFTN/SITA distribution'], featured: true },
      { name: 'Annual Blanket Fleet', price: 'Custom', unit: 'per tail / yr', items: ['Unlimited revisions', 'Priority CAA escalation', 'Dedicated permit officer'] }
    ]
  },
  'flight-dispatch': {
    id: 'flight-dispatch',
    category: 'flight-support',
    categoryLabel: 'Flight Support',
    title: '24/7 Flight Dispatch & Fuel Release',
    tagline: 'Computerized Eurocontrol/FAA flight planning, weather routing, and global Jet-A1 fuel.',
    image: '../assets/images/flight-support.jpg',
    sla: '15-min OCC Response Guarantee',
    certifications: 'ICAO / FAA / EASA Licensed',
    description:
      'Licensed flight dispatchers generate wind-optimized ATC flight plans, track active SIGMETs and volcanic ash advisories, and coordinate competitive into-plane Jet-A1 fuel releases at over 120 airports.',
    features: [
      'CFMU/Eurocontrol validated ATC flight plans with ETOPS/EDTO alternates',
      'Comprehensive crew briefing packages (NOTAMs, METAR/TAF, upper winds)',
      'Global Jet-A1 & SAF fuel release with credit line & consolidated invoicing',
      'Live ADS-B/satellite flight following and diversion support'
    ],
    faqs: [
      { q: 'Can you integrate with our existing EFB (ForeFlight / Jeppesen)?', a: 'Yes, flight plans and briefing packs are pushed directly to ForeFlight, Jeppesen, or RocketRoute.' },
      { q: 'Is Sustainable Aviation Fuel (SAF) available?', a: 'We supply blended SAF uplift at 28 major European and North American hubs.' }
    ],
    tiers: [
      { name: 'Pay-As-You-Fly Dispatch', price: '$140', unit: 'per sector', items: ['ATC flight plan filing', 'Weather & NOTAM pack', 'Fuel release card'] },
      { name: '24/7 OCC Co-Dispatch', price: '$1,450', unit: 'monthly / fleet', items: ['Unlimited flight plans', 'Live flight following', 'Diversion & IRROPS desk'], featured: true },
      { name: 'Enterprise Carrier OCC', price: 'Custom', unit: 'dedicated team', items: ['Type-rated dispatchers', 'API/SITA integration', 'Custom fuel hedging'] }
    ]
  },
  'aviation-consultancy': {
    id: 'aviation-consultancy',
    category: 'consultancy',
    categoryLabel: 'Aviation Consultancy',
    title: 'Airport Ops, ORAT & Safety Consultancy',
    tagline: 'Turnaround optimization, terminal readiness, and ISAGO / IS-BAH pre-audit advisory.',
    image: '../assets/images/hero-window.jpg',
    sla: '14-Day Diagnostic Turnaround',
    certifications: 'ICAO / IATA Lead Auditors',
    description:
      'Our senior aviation consultants partner with airport authorities, new FBO developers, and airlines to eliminate airside bottlenecks, author compliant SOPs, and pass international safety audits on the first attempt.',
    features: [
      'Airside time-motion turnaround audits and GSE fleet sizing models',
      'Operational Readiness & Airport Transfer (ORAT) for new terminals & FBOs',
      'Safety Management System (SMS) design & Emergency Response Plans (ERP)',
      'Mock audits & gap closure for IATA ISAGO and IBAC IS-BAH'
    ],
    faqs: [
      { q: 'How long does an ISAGO or IS-BAH gap assessment take?', a: 'A typical single-station gap assessment takes 5â€“7 business days including on-site ramp observation and report delivery.' },
      { q: 'Do you work with greenfield FBO and heliport projects?', a: 'Yes, we advise from apron layout and fuel farm sizing through launch-day staffing.' }
    ],
    tiers: [
      { name: 'Station Diagnostic', price: '$4,500', unit: 'fixed scope', items: ['3-day on-site audit', 'Turnaround bottleneck map', 'Executive readout'] },
      { name: 'ISAGO / IS-BAH Readiness', price: '$12,000', unit: 'full prep', items: ['SMS & SOP gap closure', 'Mock audit & coaching', 'Corrective action plan'], featured: true },
      { name: 'ORAT / Retainer Advisory', price: 'Custom', unit: 'multi-month', items: ['Embedded ops director', 'Terminal trial runs', 'Board-level KPIs'] }
    ]
  }
};

window.STRATOS_BLOGS = [
  {
    id: 'isago-audit-readiness',
    category: 'Safety & Compliance',
    title: 'Preparing Your Ground Station for IATA ISAGO Renewal in 30 Days',
    date: 'November 18, 2026',
    readTime: '6 min read',
    author: 'Capt. Henrik Lindqvist',
    authorRole: 'Director of Safety & Compliance',
    image: '../assets/images/ground-handling.jpg',
    excerpt: 'A practical 4-week checklist covering load control documentation, GSE daily inspection logs, and ramp wing-walking compliance.',
    paragraphs: [
      'Passing an IATA Safety Audit for Ground Operations (ISAGO) is never about last-minute binder assemblyâ€”it is about proving that your airside teams execute standardized procedures consistently under peak turnaround pressure.',
      'In the first two weeks of preparation, station managers should focus on three high-finding areas: GSE pre-use inspection traceability, dangerous goods awareness currency, and loadsheet reconciliation sign-offs.',
      'During weeks three and four, conduct unannounced live turnaround observations on narrow-body and wide-body stands. Verify chock placement timing, safety cone perimeters, and FOD walk discipline before pushback.',
      'Stations that embed digital pre-shift briefings and automated training expiry alerts reduce audit non-conformities by over 70%.'
    ],
    takeaways: [
      'Audit GSE brake & interlock logs 30 days ahead of the auditor arrival.',
      'Run two unannounced night-shift turnaround observations.',
      'Verify DGR & SMS recurrent training certificates for 100% of ramp leads.'
    ]
  },
  {
    id: 'sustainable-gse-electrification',
    category: 'Ground Operations',
    title: 'Electrifying Ramp Fleets: Real ROI from Towbarless Electric Tugs',
    date: 'November 10, 2026',
    readTime: '5 min read',
    author: 'Amira Al-Mansoor',
    authorRole: 'VP of Ramp Infrastructure',
    image: '../assets/images/ground-handling.jpg',
    excerpt: 'How major European and Middle Eastern hubs are cutting apron emissions by 42% while lowering maintenance downtime.',
    paragraphs: [
      'Ground Support Equipment (GSE) electrification has moved beyond pilot programs. Across 34 Stratos stations, transitioning from diesel pushback tugs and belt loaders to lithium-iron-phosphate electric units has delivered measurable reliability gains.',
      'Electric towbarless tugs eliminate warm-up delays in cold climates and reduce hydraulic leak incidents on the apronâ€”a leading cause of ramp FOD and stand closures.',
      'The key to seamless adoption is opportunity charging at stand-side 400Hz substations rather than relying solely on central depot chargers.'
    ],
    takeaways: [
      '42% reduction in direct apron CO2 emissions per turnaround.',
      '31% lower scheduled maintenance hours compared to Tier-4 diesel tugs.',
      'Stand-side opportunity charging keeps fleet utilization above 88%.'
    ]
  },
  {
    id: 'aog-diversion-protocols',
    category: 'Flight Support',
    title: 'Managing Unscheduled AOG Diversions: The First 15 Minutes Matter Most',
    date: 'November 02, 2026',
    readTime: '7 min read',
    author: 'Marcus Thorne',
    authorRole: 'Head of Global OCC',
    image: '../assets/images/flight-support.jpg',
    excerpt: 'Inside our 24/7 Operations Control Center playbook when an aircraft declares a technical diversion mid-route.',
    paragraphs: [
      'When a flight crew elects to divert for an Aircraft on Ground (AOG) technical issue or medical emergency, the ground clock starts before the aircraft touches down.',
      'Within the first 15 minutes of receiving an ACARS or VHF alert, our OCC simultaneously requests emergency PPR/slot clearance, dispatches a stand-by ramp team with stairs and GPU, and alerts customs/immigration.',
      'Pre-vetted local MRO contacts and spare-parts courier clearance save operators an average of 4.5 hours per diversion event.'
    ],
    takeaways: [
      'Simultaneous PPR, GSE, and CIQ activation cuts ground delay by 4.5 hours.',
      'Pre-negotiated diversion hotel blocks protect crew duty-time limits.',
      'Single-point OCC communication prevents conflicting ramp instructions.'
    ]
  },
  {
    id: 'overflight-permits-europe-me',
    category: 'Flight Support',
    title: 'Navigating Dynamic Airspace & Overflight Permits Across EMEA Corridors',
    date: 'October 24, 2026',
    readTime: '5 min read',
    author: 'Layla Haddad',
    authorRole: 'Lead Permits Specialist',
    image: '../assets/images/flight-support.jpg',
    excerpt: 'Avoiding last-minute permit rejections on Europeâ€“Gulf charters with proactive NOTAM and bilateral rights verification.',
    paragraphs: [
      'Charter and private operators flying between Western Europe and the Gulf face rapidly shifting airspace advisories and varying civil aviation lead times.',
      'Understanding which states accept Eurocontrol FPLs without prior overflight permits versus those requiring 72-hour diplomatic or commercial filing prevents costly ground holds.',
      'Always keep updated noise certificates, worldwide insurance endorsements, and AOC specs pre-indexed for instant CAA submission.'
    ],
    takeaways: [
      'Submit non-scheduled landing requests at least 72h prior where bilateral rules apply.',
      'Monitor daily NOTAMs for temporary airspace closures and rerouting.',
      'Ensure ETD revisions outside +/- 24h windows trigger immediate permit updates.'
    ]
  },
  {
    id: 'fbo-turnaround-optimization',
    category: 'Aviation Consultancy',
    title: 'Designing High-Throughput FBO Aprons for Peak Business Aviation Events',
    date: 'October 12, 2026',
    readTime: '6 min read',
    author: 'Dr. Julian Vance',
    authorRole: 'Principal Airport Consultant',
    image: '../assets/images/hero-window.jpg',
    excerpt: 'Stand geometry, pushback vs. power-out parking, and fuel hydrant placement lessons from major global summits.',
    paragraphs: [
      'During major international summits and sporting events, executive airports routinely experience 400% spikes in business jet movements within a 48-hour window.',
      'Consultancy modeling shows that converting just 20% of remote stands to taxi-in/taxi-out configurationsâ€”paired with off-site drop-and-go parkingâ€”increases peak hourly capacity by 35%.',
      'Digital slot-and-fuel pre-booking eliminates apron gridlock and keeps VIP curb-to-cabin times under 10 minutes.'
    ],
    takeaways: [
      'Drop-and-go slot discipline prevents apron saturation during peak events.',
      'Pre-staged fuel bowsers reduce bowser transit conflicts on active taxiways.',
      'Clear marshalling zoning cuts wingtip incident risk during tight parking.'
    ]
  },
  {
    id: 'winter-deicing-operations',
    category: 'Safety & Compliance',
    title: 'Winter Ops Playbook: Minimizing Holdover Time Delays with Dual-Pad De-Icing',
    date: 'October 01, 2026',
    readTime: '4 min read',
    author: 'Capt. Henrik Lindqvist',
    authorRole: 'Director of Safety & Compliance',
    image: '../assets/images/ground-handling.jpg',
    excerpt: 'How coordinated Type I and Type IV fluid application keeps winter departure banks moving safely.',
    paragraphs: [
      'Heavy freezing precipitation quickly erodes departure slot compliance if de-icing is performed sequentially on congested terminal stands.',
      'By positioning dual-truck de-icing crews at remote runway-adjacent pads, aircraft receive heated Type I frost removal followed immediately by Type IV anti-icing protection minutes before takeoff.',
      'Transparent communication of fluid brand, concentration, and start-of-final-step UTC time ensures flight crews calculate accurate holdover limits.'
    ],
    takeaways: [
      'Remote de-icing pads free up terminal gates for incoming arrivals.',
      'Dual-truck choreography cuts average wide-body de-ice time to 12 minutes.',
      'Standardized cockpit-to-pad radio phraseology eliminates holdover ambiguity.'
    ]
  }
];
