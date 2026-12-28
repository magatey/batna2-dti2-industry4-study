/* ==========================================================================
   Industry 4.0 · Chapter 01 Interactive Study Guide (2026–2027 Edition)
   University of Mustapha Benboulaid, Batna 2 · Master 2 DTI
   Aligned with Prof. Karima Saidi's "Chapter 1: Industry 4.0 and Its Enabling
   Technologies" (2026–2027, pp. 1–16)
   ========================================================================== */

'use strict';

const STORAGE_KEY = 'batna-industry4-ch1-2026';
const LEGACY_KEY = 'batna-industry4-ch1-v1';
const THEME_KEY = 'batna-industry4-theme';

/* --------------------------------------------------------------------------
   Chapter Structure & Metadata (Aligned with 2026–2027 pp. 1–16)
   -------------------------------------------------------------------------- */
const LESSONS = [
  {
    id: 0,
    num: '01',
    title: 'Evolution & DTI Objectives',
    shortDesc: 'Why it matters for DTI, 5 objectives (Table 1) & revolutions 1.0 → 5.0',
    minutes: 5,
    pages: 'pp. 2–3',
    tone: 'tone-cobalt',
    badge: 'Tables 1 & 2'
  },
  {
    id: 1,
    num: '02',
    title: 'Smart Factory Architecture',
    shortDesc: '5-layer stack (Fig. 2), 4 design principles, 6-step loop & CPS lab',
    minutes: 7,
    pages: 'pp. 4 & 6',
    tone: 'tone-teal',
    badge: 'Interactive Sim'
  },
  {
    id: 2,
    num: '03',
    title: 'The Nine Technology Pillars',
    shortDesc: 'BCG 9 pillars (Table 3), Big Data 4 Vs, Edge vs. Cloud & Table 4',
    minutes: 8,
    pages: 'pp. 5–7',
    tone: 'tone-terracotta',
    badge: '9 BCG Pillars'
  },
  {
    id: 3,
    num: '04',
    title: 'Lifecycle, Benefits & SDGs',
    shortDesc: 'Design→Delivery (Fig. 5–6), KPI math, 6 sustainability themes & 6 SDGs',
    minutes: 8,
    pages: 'pp. 7–10',
    tone: 'tone-emerald',
    badge: 'Math & SDGs'
  },
  {
    id: 4,
    num: '05',
    title: 'Barriers, Cases & Industry 5.0',
    shortDesc: '4 barrier families, 4.0 vs. 5.0, 3 cases & 5-phase roadmap (OEE/MTBF)',
    minutes: 8,
    pages: 'pp. 11–15',
    tone: 'tone-slate',
    badge: 'Roadmap & 5.0'
  },
  {
    id: 5,
    num: '06',
    title: 'Exam Challenge',
    shortDesc: '15 exam questions aligned with 2026–2027 handout & /20 score',
    minutes: 9,
    pages: 'All pp. 1–16',
    tone: 'tone-crimson',
    badge: '15 Questions'
  }
];

/* --------------------------------------------------------------------------
   Lesson 01 Data: Figure 1 & Table 2 (p. 3) + Table 1 (p. 2)
   -------------------------------------------------------------------------- */
const OBJECTIVES = [
  ['Operational efficiency', 'More output with less waste, energy and downtime', 'IoT, AI, automation, predictive maintenance'],
  ['Flexibility & customisation', 'Small batches and personalised products at mass-production cost', 'Additive manufacturing, modular lines, cobots'],
  ['Transparency & traceability', 'Real-time visibility of products, machines and supply chain', 'IoT, RFID, cloud, big data'],
  ['Sustainability', 'Lower resource and energy consumption, less waste', 'Sensors, analytics, digital twins'],
  ['New business models', 'Selling services and data, not only products', 'Cloud platforms, AI, connected products']
];

const ERAS = [
  {
    code: '1.0',
    years: 'from ~1784',
    name: 'Mechanization',
    driver: 'Steam & water power',
    model: 'Mechanised workshops and factories',
    human: 'Manual work assisted by machines',
    example: 'Mechanical loom, steam engine',
    summary: 'Triggered by a new source of power (steam and water), shifting production from pure manual craftsmanship to mechanised factories.'
  },
  {
    code: '2.0',
    years: 'from ~1870',
    name: 'Mass Production',
    driver: 'Electricity & division of labour',
    model: 'Mass production, assembly line',
    human: 'Skilled but repetitive tasks',
    example: 'Ford assembly line, electric motor',
    summary: 'Electricity and division of labour enabled high-volume assembly lines making standardized goods at much lower unit cost.'
  },
  {
    code: '3.0',
    years: 'from ~1969',
    name: 'Automation',
    driver: 'Electronics, IT & computers',
    model: 'Automated, programmable production',
    human: 'Operators supervise machines',
    example: 'PLC-controlled robot cell, ERP',
    summary: 'Electronics, computers, and PLCs automated individual machines to run exact programmed sequences—still mostly isolated or hierarchical.'
  },
  {
    code: '4.0',
    years: 'from 2011',
    name: 'Cyber-Physical',
    driver: 'Connectivity, data & AI',
    model: 'Connected, self-adapting, customised production',
    human: 'Decision makers, data interpreters, partners of machines',
    example: 'Smart factory with CPS, IoT, cloud & digital twin',
    summary: 'First presented at Hannover Fair (2011) and adopted as a German strategy in 2013–2014. Moves industry from automation to real-time autonomy.'
  },
  {
    code: '5.0',
    years: 'emerging',
    name: 'Human-Centric',
    driver: 'Collaboration, resilience & sustainability',
    model: 'Human-centric, circular & resilient manufacturing',
    human: 'Partners of intelligent machines (cobots, AI assistants)',
    example: 'Cobots, AI assistants & green technologies',
    summary: 'Keeps all Industry 4.0 technologies while placing humans, society, resilience, and the planet at the centre rather than efficiency alone.'
  }
];

/* --------------------------------------------------------------------------
   Lesson 03 Data: BCG 9 Pillars (Table 3, pp. 5–6) + 6 Complementary Tools
   -------------------------------------------------------------------------- */
const PILLARS = [
  {
    num: 'Pillar 01',
    name: 'Industrial IoT (IIoT)',
    cat: 'connect',
    catLabel: 'Connect',
    def: 'Sensors, devices and machines connected to share real-time data.',
    use: 'Condition monitoring of machines',
    benefit: 'Real-time visibility, less downtime, product traceability'
  },
  {
    num: 'Pillar 02',
    name: 'Big Data & Analytics',
    cat: 'analyze',
    catLabel: 'Analyze',
    def: 'Collecting and analysing very large data sets (4 Vs: Volume, Velocity, Variety, Veracity) to find patterns.',
    use: 'Quality analysis, demand forecasting (e.g., midstream oil & gas)',
    benefit: 'Better decisions, less waste, predictive maintenance'
  },
  {
    num: 'Pillar 03',
    name: 'Cloud Computing (+ Edge)',
    cat: 'analyze',
    catLabel: 'Analyze',
    def: 'IT services (storage, computing) delivered over the network; paired with Edge Computing for latency-critical tasks.',
    use: 'Central platform for all plants & running shared AI models',
    benefit: 'Scalability, shared data, lower IT cost'
  },
  {
    num: 'Pillar 04',
    name: 'Autonomous Robots & Cobots',
    cat: 'make',
    catLabel: 'Make',
    def: 'Robots that act with little supervision (self-optimisation, self-diagnosis, self-configuration); cobots work safely beside humans.',
    use: 'Assembly, welding, picking',
    benefit: 'Quality, safety, flexibility'
  },
  {
    num: 'Pillar 05',
    name: 'Simulation / Digital Twin',
    cat: 'test',
    catLabel: 'Test & Guide',
    def: 'Virtual models of products, processes and plants fed with real-time data.',
    use: 'Testing and optimising a line before building it',
    benefit: 'Fewer errors, faster set-up'
  },
  {
    num: 'Pillar 06',
    name: 'Additive Manufacturing',
    cat: 'make',
    catLabel: 'Make',
    def: 'Building complex objects layer by layer (3D printing: plastics, ceramics, metals, resins) without separate assembly.',
    use: 'Prototypes, custom or complex small-batch parts',
    benefit: 'Fast prototyping, economical small batches'
  },
  {
    num: 'Pillar 07',
    name: 'Augmented Reality (AR)',
    cat: 'test',
    catLabel: 'Test & Guide',
    def: 'Overlaying digital instructions and live telemetry onto the real physical world.',
    use: 'Guided maintenance and virtual operator training',
    benefit: 'Fewer errors, faster training'
  },
  {
    num: 'Pillar 08',
    name: 'Cybersecurity',
    cat: 'protect',
    catLabel: 'Protect & Link',
    def: 'Protecting connected OT/IT systems, networks, and data from cyber threats.',
    use: 'Network segmentation, access control, security by design',
    benefit: 'Trust and operational resilience'
  },
  {
    num: 'Pillar 09',
    name: 'Horizontal & Vertical Integration',
    cat: 'protect',
    catLabel: 'Protect & Link',
    def: '2026–2027 Table 3: Horizontal = external (with suppliers & customers). Vertical = internal (from shop floor to management).',
    use: 'End-to-end data flow from sensors to ERP and supply chain',
    benefit: 'Coordinated, transparent value chain'
  },
  {
    num: 'Extra · p. 6',
    name: '6 Complementary Technologies',
    cat: 'connect',
    catLabel: 'Connect',
    def: 'Blockchain (tamper-proof traceability), RFID, GPS, Mobile technology, Drones, and Nanotechnology [1].',
    use: 'Supply-chain provenance, automated pallet tracking, inspection & advanced materials',
    benefit: 'Extended visibility, traceability, and material performance'
  }
];

/* --------------------------------------------------------------------------
   Lesson 04 Data: Table 5 (6 Sustainability Themes) & Table 6 (6 Direct SDGs)
   -------------------------------------------------------------------------- */
const SUSTAINABILITY_THEMES = [
  ['Resource & energy efficiency', 'Sensors and analytics reduce energy & material use; energy management balances supply and demand.', 'Self-regulating HVAC; switching off lights/AC in empty rooms'],
  ['Waste reduction & circularity', 'Lean production plus live data cut scrap; recycling and reuse of materials become easy to track.', 'Lighter 3D-printed parts; RFID expiry control; recycling by-products'],
  ['Cleaner production', 'Renewable energy, forecasting and digital tools lower carbon footprint and industrial pollution.', 'Carbon-footprint tracking; energy-aware production scheduling'],
  ['Sustainable buildings & infrastructure', 'BIM software optimises building design; smart sensors manage buildings during operation.', 'Building Information Modelling (BIM); self-repairing materials (research stage)'],
  ['Worker safety & well-being', 'Automation and remote control remove human workers from hazardous tasks and zones.', '5G remote control of heavy mining machinery; staff & vehicle monitoring'],
  ['Skills & innovation', 'Training and flexible automation prepare the workforce while sharing knowledge across sites.', 'Upskilling programmes; robots for welding, assembly & finishing']
];

const DIRECT_SDGS = [
  { code: 'SDG 9', name: 'Industry, innovation and infrastructure', desc: 'New industries, ICT and research investment support sustainable industrialisation and resilient infrastructure.' },
  { code: 'SDG 8', name: 'Decent work and economic growth', desc: 'Economic growth and new skilled jobs, provided the digital transition is managed fairly.' },
  { code: 'SDG 12', name: 'Responsible consumption and production', desc: 'Greater supply-chain transparency and more efficient production and consumption patterns.' },
  { code: 'SDG 13', name: 'Climate action', desc: 'Data-centred, traceable carbon footprint helps cut CO₂ emissions across operations.' },
  { code: 'SDG 7', name: 'Affordable and clean energy', desc: 'Energy efficiency and smart energy management deliver both sustainability and cost savings.' },
  { code: 'SDG 3', name: 'Good health and well-being', desc: 'Digital healthcare, remote monitoring, and preventive safety measures.' }
];

/* --------------------------------------------------------------------------
   Lesson 05 Data: Table 10 (9 Tips + Actions + KPIs, p. 14)
   -------------------------------------------------------------------------- */
const NINE_TIPS = [
  ['01', 'Embrace a data-driven culture', 'Define data owners; build dashboards for managers.', '% decisions supported by data'],
  ['02', 'Invest in training', 'Upskilling programme in data, automation, and security.', 'Training hours per employee'],
  ['03', 'Collaborate with tech partners', 'Select system integrator or university partner for pilot.', 'Pilot delivered on time & budget'],
  ['04', 'Prioritise cybersecurity', 'Risk assessment, network segmentation, backups, incident plan.', 'Number & impact of incidents'],
  ['05', 'Adopt agile production', 'Modular lines, quick change-over, real-time monitoring.', 'Change-over time; lead time'],
  ['06', 'Use predictive maintenance', 'Sensors on critical machines plus failure-prediction model.', 'Unplanned downtime; MTBF'],
  ['07', 'Cultivate innovation', 'Cross-functional teams and idea-sharing sessions.', 'Ideas implemented per year'],
  ['08', 'Assess performance metrics', 'Regular KPI review (productivity, quality, energy).', 'OEE; defect rate; kWh per unit'],
  ['09', 'Follow emerging technologies', 'Technology watch; study cases and best practices.', 'Pilots started per year']
];

/* --------------------------------------------------------------------------
   Exam Challenge: 15 Questions Aligned 100% with 2026–2027 PDF (pp. 1–16)
   -------------------------------------------------------------------------- */
const QUIZ = [
  {
    q: 'According to the 2026–2027 official definition (p. 2), what four qualities does Industry 4.0 give to production?',
    options: [
      'Autonomous, flexible, transparent, and customisable',
      'Manual, rigid, offline, and identical',
      'Steam-powered, centralised, fixed, and paper-based'
    ],
    answer: 0,
    why: 'Page 2 defines Industry 4.0 as using CPS + IoT + cloud + data analytics to make production autonomous, flexible, transparent, and customisable.',
    lesson: 0
  },
  {
    q: 'Which "Key Idea" on page 4 best captures the leap from Industry 3.0 to Industry 4.0?',
    options: [
      'The step is from electricity to steam',
      'The step is from automation to autonomy (sense, decide, and adapt in real time)',
      'The step is from digital twins back to fixed PLC timers'
    ],
    answer: 1,
    why: 'Page 4 states: Industry 3.0 automated individual machines; Industry 4.0 connects everything so the system can sense, decide, and adapt—moving from automation to autonomy.',
    lesson: 0
  },
  {
    q: 'In Figure 1 & Table 2 (p. 3), what are the approximate starting dates for Industry 1.0, 2.0, 3.0, and 4.0?',
    options: [
      '~1784 (1.0), ~1870 (2.0), ~1969 (3.0), and 2011 (4.0)',
      '1600 (1.0), 1750 (2.0), 1920 (3.0), and 1995 (4.0)',
      '1850 (1.0), 1910 (2.0), 1999 (3.0), and 2025 (4.0)'
    ],
    answer: 0,
    why: 'Figure 1 (p. 3) places the eras at ~1784 (Mechanization), ~1870 (Mass production), ~1969 (Automation), 2011 (Cyber-physical / Hannover Fair), and emerging 5.0.',
    lesson: 0
  },
  {
    q: 'In the 5-Layer Smart Factory Architecture (Figure 2, p. 4), which layer contains OPC UA, MQTT, 5G/Wi-Fi, and RFID?',
    options: [
      'Layer 2 — Connectivity layer',
      'Layer 5 — Business & decision layer',
      'Layer 4 — Intelligence layer'
    ],
    answer: 0,
    why: 'Figure 2 (p. 4) places Industrial IoT, 5G/Wi-Fi, OPC UA / MQTT, and RFID in Layer 2 (Connectivity), bridging Layer 1 (Physical OT) to Layer 3 (Data platform: Edge/Cloud/Cybersecurity).',
    lesson: 1
  },
  {
    q: 'Which of the following lists ALL FOUR Industry 4.0 Design Principles from page 4?',
    options: [
      'Interconnection, information transparency, technical assistance, and decentralised decisions',
      'Mechanisation, electrification, standardisation, and centralisation',
      'Volume, velocity, variety, and veracity'
    ],
    answer: 0,
    why: 'Page 4 names the four design principles: interconnection, information transparency, technical assistance, and decentralised decisions. (The 4 Vs belong to Big Data on p. 7.)',
    lesson: 1
  },
  {
    q: 'What is the exact 6-step order of the Closed Data Loop in Figure 4 (p. 6)?',
    options: [
      'SENSE → CONNECT → STORE → ANALYSE → DECIDE → ACT (and sensed again)',
      'ACT → STORE → CONNECT → DECIDE → SENSE → ANALYSE',
      'STORE → DECIDE → SENSE → ACT → ANALYSE → CONNECT'
    ],
    answer: 0,
    why: 'Figure 4 (p. 6) illustrates the closed loop: 1 SENSE → 2 CONNECT → 3 STORE → 4 ANALYSE → 5 DECIDE → 6 ACT, with the effect sensed again.',
    lesson: 1
  },
  {
    q: '2026–2027 EXAM TRAP (Table 3, p. 6): How does THIS year’s handout define Horizontal vs. Vertical integration?',
    options: [
      'Horizontal = with suppliers & customers (external); Vertical = from shop floor to management (internal)',
      'Horizontal = inside one machine only; Vertical = between competing factories only',
      'Horizontal = cloud storage; Vertical = 3D printing'
    ],
    answer: 0,
    why: 'Crucial 2026–2027 update! Table 3 (p. 6) defines Horizontal integration as external (with suppliers and customers) and Vertical integration as internal (from shop floor to management).',
    lesson: 2
  },
  {
    q: 'Why does Section 3.4 (p. 7) pair Edge Computing with Cloud Computing in a smart factory?',
    options: [
      'Edge handles latency-critical tasks close to the machine; Cloud handles heavy analysis and long-term storage',
      'Cloud replaces all factory sensors so Edge is never needed',
      'Edge is used only for printing paper invoices'
    ],
    answer: 0,
    why: 'Page 7 explicitly distinguishes them: latency-critical control runs close to the machine (edge computing), while cloud platforms handle multi-plant heavy analytics and long-term storage.',
    lesson: 2
  },
  {
    q: 'What are the four "Vs" of Big Data listed in Section 3.3 (p. 7)?',
    options: [
      'Volume, Velocity, Variety, and Veracity',
      'Voltage, Vibration, Viscosity, and Value',
      'Virtual, Vertical, Visual, and Verified'
    ],
    answer: 0,
    why: 'Section 3.3 (p. 7) defines Big Data through Volume (quantity), Velocity (speed of generation), Variety (types of data), and Veracity (data reliability).',
    lesson: 2
  },
  {
    q: 'According to Table 4 (p. 7), how does maintenance change from Classic Automation (3.0) to Industry 4.0 Automation?',
    options: [
      'From corrective or scheduled maintenance → to predictive maintenance based on real-time data',
      'From predictive maintenance → to fixing machines only after they break',
      'Maintenance is completely eliminated in Industry 4.0'
    ],
    answer: 0,
    why: 'Table 4 (p. 7) contrasts Classic 3.0 (corrective/scheduled maintenance, isolated communication, fixed tasks) with Industry 4.0 (predictive data-driven maintenance, M2M/cloud, reconfigurable machines).',
    lesson: 2
  },
  {
    q: 'What maximum supply-chain and maintenance improvements are shown in Figure 6 (p. 8)?',
    options: [
      '+13% delivery reliability, −12% logistics cost, −50% machine downtime (max.), +40% asset lifespan (max.)',
      '+5% delivery reliability and −8% machine downtime',
      '+90% logistics cost and −10% asset lifespan'
    ],
    answer: 0,
    why: 'Figure 6 (p. 8) charts the literature benchmarks: 13% delivery reliability, 12% logistics cost reduction, up to 50% downtime reduction, and up to 40% asset lifespan extension.',
    lesson: 3
  },
  {
    q: 'A line makes 100 parts in 5h using 200 kWh, then 120 parts in 5h using 180 kWh. What are the productivity gain and energy-per-part reduction?',
    options: [
      '+20% productivity (20 → 24 parts/hr) and −25% energy/part (2.0 → 1.5 kWh/part)',
      '+25% productivity and −20% energy/part',
      '+15% productivity and −15% energy/part'
    ],
    answer: 0,
    why: 'Productivity: (24 − 20) ÷ 20 = +20%. Energy/part: 2.0 → 1.5 kWh/part, so (2.0 − 1.5) ÷ 2.0 = −25%. Always divide by the baseline.',
    lesson: 3
  },
  {
    q: 'In Figure 7 (p. 11), what are the FOUR families of barriers to Industry 4.0 adoption?',
    options: [
      'Technical, Economic, Organisational, and Human & Cultural',
      'Mechanical, Electrical, Thermal, and Chemical',
      'Design, Production, Delivery, and Recycling'
    ],
    answer: 0,
    why: 'Figure 7 (p. 11) organizes adoption barriers into Technical, Economic, Organisational, and Human & Cultural—with Table 7 pairing each to concrete mitigations (such as OPC UA gateways and pilots).',
    lesson: 4
  },
  {
    q: 'What critical real-world lesson does Table 9 (p. 13) highlight from Adidas Speedfactory (Germany, USA)?',
    options: [
      'Technical success is not enough: scale and cost decide viability (the Speedfactories closed in 2019–2020)',
      'Robotics and 3D printing cannot manufacture athletic shoes at all',
      'Adidas replaced all global factories with Speedfactories in 2020'
    ],
    answer: 0,
    why: 'Table 9 (p. 13) specifically adds this sharp DTI business lesson: Adidas Speedfactory proved the technology worked, but scale and cost led to closure in 2019–2020.',
    lesson: 4
  },
  {
    q: 'In Figure 8 & Table 10 (p. 14), what are the 5 phases of the adoption roadmap, and what does the KPI "OEE" stand for?',
    options: [
      'PREPARE → PILOT → SCALE → OPTIMISE → INNOVATE; OEE = Overall Equipment Effectiveness',
      'BUY → INSTALL → RUN → SELL → CLOSE; OEE = Online Energy Estimate',
      'SENSE → CONNECT → STORE → ANALYSE → ACT; OEE = Operational Edge Engine'
    ],
    answer: 0,
    why: 'Figure 8 (p. 14) organizes the 9 tips into 5 maturity phases (PREPARE → PILOT → SCALE → OPTIMISE → INNOVATE), and Table 10 defines OEE = Overall Equipment Effectiveness (alongside MTBF for predictive maintenance).',
    lesson: 4
  }
];

/* --------------------------------------------------------------------------
   Written Practice: 6 Exam Questions Aligned with 2026–2027 PDF
   -------------------------------------------------------------------------- */
const WRITTEN_PRACTICE = [
  {
    q: 'Explain the leap from Industry 3.0 to Industry 4.0 using Table 4 (p. 7) across four dimensions: Machines, Communication, Maintenance, and Humans.',
    model: '<strong>Machines:</strong> fixed programmed tasks (3.0) → reconfigurable, learning &amp; adapting (4.0).<br><strong>Communication:</strong> isolated/hierarchical → machine-to-machine &amp; cloud.<br><strong>Maintenance:</strong> corrective/scheduled → predictive from live data.<br><strong>Humans:</strong> operate &amp; supervise → collaborate with cobots &amp; interpret data.',
    tip: 'Use the crisp headline from p. 4: "The step is from automation to autonomy."'
  },
  {
    q: 'Sketch or list the 5 layers of a Smart Factory Architecture (Figure 2, p. 4) and state which direction data travels vs. decisions/commands.',
    model: '<strong>Layer 1 Physical (OT):</strong> machines, robots, sensors/actuators, products, people → <strong>Layer 2 Connectivity:</strong> IIoT, 5G/Wi-Fi, OPC UA/MQTT, RFID → <strong>Layer 3 Data Platform:</strong> Edge computing, cloud, cybersecurity → <strong>Layer 4 Intelligence:</strong> Big Data analytics, AI/ML, digital twin, simulation → <strong>Layer 5 Business &amp; Decision (IT):</strong> ERP, MES, dashboards, supply-chain partners. <em>Data &amp; events move UP; decisions &amp; commands move DOWN.</em>',
    tip: 'Naming concrete protocols like OPC UA / MQTT and Edge computing proves you studied the 2026–2027 architecture.'
  },
  {
    q: 'Define Horizontal vs. Vertical integration using THIS year’s handout (2026–2027 Table 3, p. 6), and explain why AI always requires IoT, Big Data, and Cloud (p. 7).',
    model: '<strong>Integration (Table 3, p. 6):</strong> <em>Horizontal</em> connects externally with suppliers and customers; <em>Vertical</em> connects internally from the shop floor up to management (ERP/MES).<br><strong>AI Needs Data (p. 7):</strong> AI models are only as good as their training data—so IoT captures data, Big Data stores/prepares it (4 Vs), and Cloud provides the compute power.',
    tip: 'Double-check the 2026–2027 Horizontal/Vertical direction—do not mix it up with the older 2023–2024 handout!'
  },
  {
    q: 'A factory makes 80 units in 4 hours using 160 kWh, then after digital upgrades makes 100 units in 4 hours using 160 kWh. Calculate (1) Productivity gain (%) and (2) Energy-per-part reduction (%).',
    model: '<strong>1. Productivity:</strong> Before = 80 ÷ 4 = 20 units/h; After = 100 ÷ 4 = 25 units/h → Gain = (25 − 20) ÷ 20 = <strong>+25%</strong>.<br><strong>2. Energy/part:</strong> Before = 160 ÷ 80 = 2.0 kWh/unit; After = 160 ÷ 100 = 1.6 kWh/unit → Reduction = (2.0 − 1.6) ÷ 2.0 = <strong>−20%</strong>.',
    tip: 'Always include units (parts/hr, kWh/part) and divide the change by the ORIGINAL baseline.'
  },
  {
    q: 'Compare Industry 4.0 vs. Industry 5.0 across all four dimensions in Table 8 (p. 12), and compare the lessons of SmartFactoryKL vs. Adidas Speedfactory (Table 9, p. 13).',
    model: '<strong>4.0 vs. 5.0 (Table 8):</strong> Main focus (efficiency/automation vs. human-centricity/sustainability/resilience); Humans (supervisors vs. partners with cobots/AI assistants); Tech (CPS/IoT/AI vs. same + human-machine collaboration &amp; green tech); Success measure (productivity &amp; cost vs. productivity + worker well-being + environmental impact).<br><strong>Case Lessons (Table 9):</strong> <em>SmartFactoryKL</em> proved interoperability &amp; open standards unlock multi-vendor factories; <em>Adidas Speedfactory</em> proved technical success isn’t enough—scale and cost determine viability (closed 2019–2020).',
    tip: 'Mentioning the 2019–2020 Speedfactory viability lesson shows true Master 2 DTI strategic thinking.'
  },
  {
    q: 'An Algerian SME wants to reduce 12 hours/month of unplanned downtime (4,000 DZD/h) on legacy machines. Recommend a Phase 1–2 approach (Fig. 8), one mitigation from Table 7, and two KPIs from Table 10.',
    model: '<strong>Phase 1 (Prepare) &amp; Phase 2 (Pilot):</strong> Establish baseline KPIs and cybersecurity first, then run a small, high-value predictive maintenance pilot on ONE critical line with an integrator or university partner.<br><strong>Legacy Mitigation (Table 7):</strong> Retrofit external sensors/gateways using open standards (e.g., <strong>OPC UA</strong>) step-by-step instead of replacing old machines.<br><strong>KPIs (Table 10):</strong> Track <strong>Unplanned downtime &amp; MTBF</strong> (plus <strong>OEE</strong>). Cutting downtime by 25% saves 3 hrs × 4,000 = <strong>12,000 DZD/month</strong>.',
    tip: 'Anchor SME recommendations in Table 7 (retrofit + shared platforms) and Table 10 KPIs (MTBF, OEE).'
  }
];

/* --------------------------------------------------------------------------
   Application State & Persistence
   -------------------------------------------------------------------------- */
const defaultState = {
  done: [],
  answers: [],
  best: null,
  page: -1,
  eraIdx: 0,
  simMode: 'reactive',
  motorTemp: 65,
  simShift: 3,
  techFilter: 'all',
  pilotChoice: null
};

let state = { ...defaultState };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        ...defaultState,
        done: Array.isArray(parsed.done) ? parsed.done : [],
        answers: Array.isArray(parsed.answers) && parsed.answers.length <= QUIZ.length ? parsed.answers : [],
        best: typeof parsed.best === 'number' ? parsed.best : null,
        page: -1
      };
    }
  } catch {
    state = { ...defaultState };
  }
}

function saveState() {
  const completedLessons = state.done.filter(id => id >= 0 && id <= 4).length;
  const quizProgress = state.best !== null ? QUIZ.length : state.answers.length;
  const pct = Math.round(((completedLessons + quizProgress) / (5 + QUIZ.length)) * 100);

  const percentEl = document.getElementById('percent');
  const fillEl = document.getElementById('progressFill');
  const trackEl = document.getElementById('progressTrack');

  if (percentEl) percentEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(pct));

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      done: state.done,
      answers: state.answers,
      best: state.best
    }));
  } catch {}
}

/* --------------------------------------------------------------------------
   Theme Toggle
   -------------------------------------------------------------------------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
}

function initTheme() {
  let saved = 'dark';
  try { saved = localStorage.getItem(THEME_KEY) || 'dark'; } catch {}
  applyTheme(saved);
}

/* --------------------------------------------------------------------------
   HTML Helpers
   -------------------------------------------------------------------------- */
const darija = (text) => `
  <aside class="darija-card" dir="rtl" lang="ar-DZ">
    <span class="darija-label">بالدارجة · الخلاصة</span>
    <div>${text}</div>
  </aside>
`;

const fold = (title, bodyHtml, open = false) => `
  <details class="fold"${open ? ' open' : ''}>
    <summary aria-expanded="${open ? 'true' : 'false'}">${title}</summary>
    <div class="fold-body">${bodyHtml}</div>
  </details>
`;

const callout = (kind, label, bodyHtml) => `
  <aside class="callout callout-${kind}">
    <div class="callout-label">${label}</div>
    <div>${bodyHtml}</div>
  </aside>
`;

const figure = (src, alt, title, tag) => `
  <figure class="figure-card">
    <img src="${src}" alt="${alt}" width="1280" height="720">
    <figcaption class="figure-caption">
      <span><strong>${title}</strong></span>
      <span class="figure-tag">${tag}</span>
    </figcaption>
  </figure>
`;

/* --------------------------------------------------------------------------
   Interactive Annotated Factory Hotspot Maps ("How It Works" Explorers)
   -------------------------------------------------------------------------- */
const HOTSPOTS = {
  cps: {
    src: 'assets/cps-smart-factory.webp',
    alt: 'Cutaway smart factory motor with thermal and vibration sensors, PLC edge controller, cloud servers, and technician tablet',
    title: 'Interactive Factory Map · Tap any pulsing number (1–5) to see how it works',
    tag: 'Figure 2 & 4 · How CPS Works',
    points: [
      { x: 28, y: 36, short: 'Sensors', title: '1 · Thermal & Vibration Sensors (OT · Layer 1)', desc: 'Mounted directly on the motor housing, they measure heat (°C) and vibration (mm/s) continuously—turning physical wear into live digital telemetry.' },
      { x: 23, y: 65, short: 'Motor & Belt', title: '2 · Industrial Motor & Conveyor (Physical Layer)', desc: 'The muscle moving products down the line. When bearings degrade or loads jam, friction spikes heat and vibration long before total failure.' },
      { x: 56, y: 50, short: 'PLC / Edge', title: '3 · PLC & Edge Controller (Layers 2–3)', desc: 'The instant-reflex local brain next to the machine. Over OPC UA / MQTT it reacts in milliseconds (slowing the drive at 80°C) without waiting for cloud round-trips.' },
      { x: 71, y: 22, short: 'Cloud & AI', title: '4 · Cloud Platform & AI Analytics (Layers 3–4)', desc: 'Stores multi-plant history across the Big Data 4 Vs and runs ML models that forecast bearing breakdowns days ahead of time.' },
      { x: 76, y: 74, short: 'Engineer & Loop', title: '5 · Technician Tablet + Closed Feedback Loop (Layer 5)', desc: 'The engineer receives the predictive alert, schedules maintenance in ERP/MES, and the amber return loop confirms the motor cooled back down.' }
    ]
  },
  tech: {
    src: 'assets/tech-ecosystem.webp',
    alt: 'Smart factory hub with 3D metal printer, AR glasses technician inspecting pump, RFID pallet portal with AGV, and inspection drone over solar roof',
    title: 'Interactive 9-Pillar Factory · Tap pins (1–4) to imagine each station in action',
    tag: 'Figure 3 · Inside the 9 Pillars',
    points: [
      { x: 25, y: 72, short: '3D Printer', title: '1 · Additive Manufacturing (3D Metal Printer)', desc: 'A precision laser fuses metal or polymer powder layer by layer to print complex gears in one solid piece—eliminating molds and assembly for custom small batches.' },
      { x: 34, y: 28, short: 'AR + Twin', title: '2 · Augmented Reality & Digital Twin Station', desc: 'Wearing AR smart glasses, the technician sees exploded 3D schematics and live pump diagnostics floating right over the physical machine—slashing repair errors.' },
      { x: 73, y: 66, short: 'RFID + AGV', title: '3 · Autonomous Guided Vehicle (AGV) + RFID Gate', desc: 'A self-driving AGV carries pallets under an RFID radio arch that automatically logs every item’s ID, stock location, and expiry date straight into ERP.' },
      { x: 82, y: 18, short: 'Drone & Solar', title: '4 · Inspection Drone & Smart Renewable Roof', desc: 'Autonomous drones inspect hard-to-reach rooftops and solar arrays while smart energy sensors balance clean electricity across the factory.' }
    ]
  },
  i5: {
    src: 'assets/industry5-human-cobot.webp',
    alt: 'Industrial engineer collaborating side by side with a cobot arm assembling a motor with safety rings, solar panels, and wind turbines outside',
    title: 'Interactive Industry 5.0 Workbench · Tap pins (1–4) to see human–machine teamwork',
    tag: 'Table 8 · How Industry 5.0 Works',
    points: [
      { x: 38, y: 38, short: 'Engineer', title: '1 · Human Engineer (Judgment & Creativity)', desc: 'In Industry 5.0, humans are not replaced—they act as decision makers and partners, handling delicate inspection and creative problem-solving.' },
      { x: 66, y: 47, short: 'Cobot Arm', title: '2 · Collaborative Robot (Cobot)', desc: 'Force-limiting joint sensors let the cobot hold heavy motor assemblies right beside a worker without heavy steel cages, pausing gently on any unexpected contact.' },
      { x: 53, y: 74, short: 'Safety Rings', title: '3 · Smart Optical Safety Workspace', desc: 'Projected proximity rings detect when the engineer’s hands enter the inner zone and automatically reduce cobot speed for effortless, safe collaboration.' },
      { x: 16, y: 49, short: 'Green Energy', title: '4 · Sustainable & Circular Smart Plant', desc: 'Solar panels, wind power, and circular material loops pair productivity with environmental resilience and worker well-being (Table 8).' }
    ]
  }
};

const activeHotspots = { cps: 0, tech: 0, i5: 0 };

function renderHotspotExplorer(key) {
  const cfg = HOTSPOTS[key];
  const curIdx = activeHotspots[key] || 0;
  const pt = cfg.points[curIdx];
  return `
    <section class="hotspot-explorer" data-explorer="${key}" aria-label="${cfg.title}">
      <div class="hotspot-stage">
        <img src="${cfg.src}" alt="${cfg.alt}" width="1280" height="720">
        ${cfg.points.map((p, i) => `
          <button type="button" class="hotspot-pin${i === curIdx ? ' is-active' : ''}" style="left:${p.x}%;top:${p.y}%" data-hotspot-key="${key}" data-hotspot-idx="${i}" aria-label="Inspect ${p.short}">${i + 1}</button>
        `).join('')}
      </div>
      <div class="hotspot-bar">
        <span><strong>${cfg.title}</strong></span>
        <span class="figure-tag">${cfg.tag}</span>
      </div>
      <div class="hotspot-detail" id="hotspotDetail-${key}" aria-live="polite">
        <div class="hotspot-detail-num">0${curIdx + 1}</div>
        <div>
          <h4>${pt.title}</h4>
          <p>${pt.desc}</p>
        </div>
      </div>
      <div class="hotspot-pills">
        ${cfg.points.map((p, i) => `
          <button type="button" class="hotspot-pill${i === curIdx ? ' is-active' : ''}" data-hotspot-key="${key}" data-hotspot-idx="${i}">${i + 1}. ${p.short}</button>
        `).join('')}
      </div>
    </section>
  `;
}

function updateHotspotInPlace(key, idx) {
  activeHotspots[key] = idx;
  const cfg = HOTSPOTS[key];
  const pt = cfg.points[idx];
  const root = document.querySelector(`[data-explorer="${key}"]`);
  if (!root) return;
  root.querySelectorAll(`[data-hotspot-key="${key}"]`).forEach(el => {
    el.classList.toggle('is-active', Number(el.dataset.hotspotIdx) === idx);
  });
  const detail = document.getElementById(`hotspotDetail-${key}`);
  if (detail) {
    detail.innerHTML = `
      <div class="hotspot-detail-num">0${idx + 1}</div>
      <div>
        <h4>${pt.title}</h4>
        <p>${pt.desc}</p>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   Animated "How Factories Work" SVG Motion Graphics
   -------------------------------------------------------------------------- */
function renderMotionLineComparison() {
  return `
    <section class="motion-card" aria-label="Animated comparison of Industry 3.0 fixed production line versus Industry 4.0 smart adaptive line">
      <div class="motion-head">
        <strong>How It Works · Industry 3.0 Fixed Line vs. Industry 4.0 Smart Adaptive Line</strong>
        <span class="motion-badge">LIVE ANIMATION</span>
      </div>
      <div class="motion-stage">
        <svg viewBox="0 0 640 245" role="img" aria-label="Top track shows Industry 3.0 blind conveyor; bottom track shows Industry 4.0 optical sensor automatically diverting a defective part while notifying ERP">
          <!-- Top Track: Industry 3.0 -->
          <text x="16" y="22" fill="#94a3b8" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">INDUSTRY 3.0 · FIXED AUTOMATION (NO LIVE FEEDBACK)</text>
          <rect x="16" y="48" width="440" height="16" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
          <line x1="26" y1="56" x2="446" y2="56" stroke="#64748b" stroke-width="2" class="flow-dash-slow"/>
          <g class="belt-box-1"><rect x="26" y="29" width="26" height="19" rx="4" fill="#3b82f6"/></g>
          <g class="belt-box-2"><rect x="26" y="29" width="26" height="19" rx="4" fill="#ef4444"/><text x="39" y="42" fill="#fff" font-size="10" font-weight="800" text-anchor="middle">!</text></g>
          <rect x="472" y="28" width="152" height="44" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
          <text x="548" y="47" fill="#f87171" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" text-anchor="middle">BLIND CYCLE</text>
          <text x="548" y="62" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Defect passes unnoticed</text>

          <line x1="16" y1="96" x2="624" y2="96" stroke="#1e293b" stroke-width="1.5"/>

          <!-- Bottom Track: Industry 4.0 -->
          <text x="16" y="118" fill="#2dd4bf" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">INDUSTRY 4.0 · SMART ADAPTIVE LINE (SENSE → DECIDE → ACT)</text>
          <!-- Optical Sensor Arch -->
          <rect x="195" y="128" width="46" height="22" rx="6" fill="#0d9488"/>
          <text x="218" y="143" fill="#fff" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">SENSOR</text>
          <polygon points="205,150 231,150 239,174 197,174" fill="#14b8a6" opacity="0.25" class="pulse-dot"/>

          <!-- Main Conveyor + Divert Branch -->
          <rect x="16" y="174" width="440" height="16" rx="8" fill="#172531" stroke="#14b8a6" stroke-width="1.5"/>
          <line x1="26" y1="182" x2="446" y2="182" stroke="#2dd4bf" stroke-width="2" class="flow-dash"/>
          <path d="M240 190 L272 222 H380" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" opacity="0.35"/>
          <path d="M240 190 L272 222 H380" fill="none" stroke="#fbbf24" stroke-width="2" class="flow-dash"/>
          <text x="388" y="226" fill="#fbbf24" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">REWORK BAY</text>

          <!-- Moving Good Box + Diverted Bad Box -->
          <g class="belt-box-smart"><rect x="26" y="155" width="26" height="19" rx="4" fill="#10b981"/></g>
          <g class="belt-box-divert"><rect x="26" y="155" width="26" height="19" rx="4" fill="#f59e0b"/><text x="39" y="168" fill="#0b1a22" font-size="10" font-weight="800" text-anchor="middle">!</text></g>

          <!-- Data Link to AI / ERP -->
          <path d="M241 139 H472" fill="none" stroke="#60a5fa" stroke-width="2.5" class="flow-dash"/>
          <rect x="472" y="122" width="152" height="72" rx="10" fill="#132535" stroke="#2dd4bf" stroke-width="1.5"/>
          <text x="548" y="143" fill="#d9fa82" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">PLC + AI + ERP</text>
          <text x="548" y="160" fill="#e2edf5" font-size="10.5" text-anchor="middle">1. Spots defect live</text>
          <text x="548" y="175" fill="#e2edf5" font-size="10.5" text-anchor="middle">2. Diverts bad unit</text>
          <text x="548" y="189" fill="#34d399" font-size="10.5" text-anchor="middle">3. Line never stops!</text>
        </svg>
      </div>
      <div class="motion-foot">Watch the difference: in <strong>Industry 3.0</strong>, machines repeat a blind sequence even when a red defective unit rolls through. In <strong>Industry 4.0</strong>, the optical sensor alerts the PLC &amp; ERP in real time to divert the yellow faulty part to rework while healthy green units keep moving.</div>
    </section>
  `;
}

function renderMotionDataLoop() {
  return `
    <section class="motion-card" aria-label="Animated 6-step closed data loop showing signals flowing continuously around a smart factory">
      <div class="motion-head">
        <strong>How Data Moves Inside a Smart Factory · Animated Closed Loop (Figure 4)</strong>
        <span class="motion-badge">6-STEP LIVE FLOW</span>
      </div>
      <div class="motion-stage">
        <svg viewBox="0 0 640 210" role="img" aria-label="Animated loop from 1 SENSE to 2 CONNECT to 3 STORE to 4 ANALYSE to 5 DECIDE to 6 ACT and back to 1 SENSE">
          <!-- Animated Loop Track -->
          <rect x="95" y="44" width="450" height="122" rx="22" fill="none" stroke="#1e3a4c" stroke-width="6"/>
          <rect x="95" y="44" width="450" height="122" rx="22" fill="none" stroke="#2dd4bf" stroke-width="3" class="flow-dash"/>

          <!-- Center Label -->
          <text x="320" y="99" fill="#d9fa82" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">CONTINUOUS CLOSED LOOP</text>
          <text x="320" y="117" fill="#94a3b8" font-size="11" text-anchor="middle">Every physical action is sensed again →</text>

          <!-- Top 3 Nodes (Data UP) -->
          <rect x="28" y="18" width="150" height="52" rx="12" fill="#d95d16"/>
          <text x="103" y="39" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">1 · SENSE</text>
          <text x="103" y="56" fill="#ffedd5" font-size="10.5" text-anchor="middle">Heat, vibration, RFID</text>

          <rect x="245" y="18" width="150" height="52" rx="12" fill="#059669"/>
          <text x="320" y="39" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">2 · CONNECT</text>
          <text x="320" y="56" fill="#d1fae5" font-size="10.5" text-anchor="middle">OPC UA, MQTT, 5G</text>

          <rect x="462" y="18" width="150" height="52" rx="12" fill="#0d9488"/>
          <text x="537" y="39" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">3 · STORE</text>
          <text x="537" y="56" fill="#ccfbf1" font-size="10.5" text-anchor="middle">Edge + Cloud Big Data</text>

          <!-- Bottom 3 Nodes (Decisions DOWN) -->
          <rect x="462" y="140" width="150" height="52" rx="12" fill="#1d4ed8"/>
          <text x="537" y="161" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">4 · ANALYSE</text>
          <text x="537" y="178" fill="#dbeafe" font-size="10.5" text-anchor="middle">AI / ML &amp; Digital Twin</text>

          <rect x="245" y="140" width="150" height="52" rx="12" fill="#334155"/>
          <text x="320" y="161" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">5 · DECIDE</text>
          <text x="320" y="178" fill="#e2e8f0" font-size="10.5" text-anchor="middle">Rules, AI or Engineer</text>

          <rect x="28" y="140" width="150" height="52" rx="12" fill="#dc2626"/>
          <text x="103" y="161" fill="#fff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">6 · ACT</text>
          <text x="103" y="178" fill="#fee2e2" font-size="10.5" text-anchor="middle">Drive, Robot &amp; MES</text>
        </svg>
      </div>
      <div class="motion-foot">Imagine this loop running <strong>thousands of times per hour</strong>: top row moves shop-floor facts upward (<strong>OT → IT</strong>); bottom row turns insight into physical machine control (<strong>IT → OT</strong>).</div>
    </section>
  `;
}

function renderMotionAsyncFactory() {
  return `
    <section class="motion-card" aria-label="Animated comparison of rigid synchronous production line versus flexible asynchronous Industry 4.0 cells">
      <div class="motion-head">
        <strong>How Flexible Factories Work · Synchronous vs. Asynchronous Production (Sec. 3.7)</strong>
        <span class="motion-badge">FACTORY FLOOR VIEW</span>
      </div>
      <div class="motion-stage">
        <svg viewBox="0 0 640 215" role="img" aria-label="Left shows rigid synchronous line waiting on one bottleneck; right shows asynchronous modular cells routing custom orders in parallel">
          <!-- Left: Synchronous -->
          <rect x="12" y="12" width="286" height="190" rx="14" fill="#131f2a" stroke="#334155" stroke-width="1.5"/>
          <text x="28" y="34" fill="#f87171" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">TRADITIONAL · SYNCHRONOUS</text>
          <text x="28" y="50" fill="#94a3b8" font-size="10.5">Fixed rhythm · All stations wait together</text>
          <line x1="48" y1="110" x2="262" y2="110" stroke="#64748b" stroke-width="5"/>
          <rect x="30" y="88" width="64" height="44" rx="8" fill="#1e293b" stroke="#64748b"/>
          <text x="62" y="114" fill="#e2e8f0" font-size="10.5" font-weight="700" text-anchor="middle">St. 1</text>
          <rect x="122" y="88" width="64" height="44" rx="8" fill="#451a1a" stroke="#ef4444" stroke-width="2" class="pulse-dot"/>
          <text x="154" y="109" fill="#fca5a5" font-size="10" font-weight="800" text-anchor="middle">ST. 2</text>
          <text x="154" y="123" fill="#f87171" font-size="9" text-anchor="middle">SLOW!</text>
          <rect x="214" y="88" width="64" height="44" rx="8" fill="#1e293b" stroke="#64748b"/>
          <text x="246" y="114" fill="#94a3b8" font-size="10.5" font-weight="700" text-anchor="middle">IDLE</text>
          <text x="155" y="164" fill="#cbd5e1" font-size="11" text-anchor="middle">One tool change or slowdown</text>
          <text x="155" y="180" fill="#f87171" font-size="11" font-weight="700" text-anchor="middle">stops the entire line.</text>

          <!-- Right: Asynchronous -->
          <rect x="314" y="12" width="314" height="190" rx="14" fill="#10222b" stroke="#14b8a6" stroke-width="1.5"/>
          <text x="330" y="34" fill="#2dd4bf" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">INDUSTRY 4.0 · ASYNCHRONOUS</text>
          <text x="330" y="50" fill="#94a3b8" font-size="10.5">Smart parts route independently between modular cells</text>

          <!-- Animated Smart AGV Routes -->
          <path d="M362 110 C400 110, 405 74, 450 74 C495 74, 510 110, 565 110" fill="none" stroke="#3b82f6" stroke-width="3" class="flow-dash"/>
          <path d="M362 110 C400 110, 405 148, 450 148 C495 148, 510 110, 565 110" fill="none" stroke="#10b981" stroke-width="3" class="flow-dash-rev"/>

          <!-- Nodes -->
          <rect x="328" y="92" width="54" height="36" rx="8" fill="#1e293b" stroke="#2dd4bf"/>
          <text x="355" y="114" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">ORDER</text>

          <rect x="424" y="58" width="90" height="34" rx="8" fill="#1d4ed8"/>
          <text x="469" y="79" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">3D PRINT (A)</text>

          <rect x="424" y="130" width="90" height="34" rx="8" fill="#059669"/>
          <text x="469" y="151" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">COBOT CELL (B)</text>

          <rect x="550" y="92" width="64" height="36" rx="8" fill="#d95d16"/>
          <text x="582" y="114" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">RFID SHIP</text>

          <text x="471" y="186" fill="#d9fa82" font-size="10.5" font-weight="700" text-anchor="middle">Custom Order A &amp; Order B run in parallel!</text>
        </svg>
      </div>
      <div class="motion-foot">This is how modern smart factories (like <strong>SmartFactoryKL</strong>) achieve profitable <strong>mass customisation</strong>: modular stations work at their own pace while smart pallets carry digital order instructions from cell to cell.</div>
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Quick Navigation Drawer
   -------------------------------------------------------------------------- */
function renderQuickNav() {
  const nav = document.getElementById('quickNav');
  if (!nav) return;

  const items = [
    { id: -1, num: '⌂', title: 'Chapter Overview', status: '' },
    ...LESSONS.map(l => ({
      id: l.id,
      num: l.num,
      title: l.title,
      status: l.id === 5
        ? (state.best !== null ? `${state.best}/20` : `${state.answers.length}/${QUIZ.length}`)
        : (state.done.includes(l.id) ? '✓' : '')
    })),
    { id: 6, num: '✎', title: 'Written Practice', status: '6 Qs' }
  ];

  nav.innerHTML = `<div class="quick-nav-inner">${items.map(item => `
    <button type="button" class="quick-nav-btn${state.page === item.id ? ' is-current' : ''}" data-nav="${item.id}">
      <span class="quick-nav-num">${item.num}</span>
      <span>${item.title}</span>
      ${item.status ? `<span class="quick-nav-status">${item.status}</span>` : ''}
    </button>
  `).join('')}</div>`;
}

function toggleQuickNav(forceClose = false) {
  const nav = document.getElementById('quickNav');
  const btn = document.getElementById('jumpMenuBtn');
  if (!nav || !btn) return;
  const open = forceClose ? false : nav.hidden;
  nav.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  if (open) renderQuickNav();
}

/* --------------------------------------------------------------------------
   Home View
   -------------------------------------------------------------------------- */
function nextUnfinishedLesson() {
  return [0, 1, 2, 3, 4].find(id => !state.done.includes(id)) ?? 5;
}

function renderHome() {
  const nextId = nextUnfinishedLesson();
  const ctaLabel = (state.done.length >= 5 && state.best !== null)
    ? 'Review Exam Score'
    : (state.done.length > 0 || state.answers.length > 0)
      ? `Continue · Lesson ${LESSONS[nextId].num}`
      : 'Start Lesson 01';

  return `
    <div class="view-enter">
      <section class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">2026–2027 Edition · Prof. Karima Saidi · Ch. 01</div>
          <h1>Industry 4.0 &amp; Enabling Technologies</h1>
          <p class="hero-lead">Move from using technologies one by one to designing a coherent digital strategy. Master every figure, table, formula, and exam trap from the 2026–2027 Chapter 1 handout.</p>
          <div class="hero-path" aria-label="Learning flow">
            <span class="hero-step"><b>01</b> Understand</span>
            <span class="hero-step"><b>02</b> Simulate</span>
            <span class="hero-step"><b>03</b> Apply</span>
            <span class="hero-step"><b>04</b> Ace the Exam</span>
          </div>
          <div class="hero-cta-row">
            <button type="button" class="btn-cta" data-nav="${nextId}">${ctaLabel} →</button>
            <button type="button" class="btn-ghost-hero" data-nav="5">15-Q Exam Challenge</button>
          </div>
        </div>
        <div class="hero-media">
          <img src="assets/hero-smart-factory.webp" alt="Isometric illustration of a connected Industry 4.0 smart factory with robotic arm, gearboxes on conveyor, motor thermal sensor, and holographic digital twin" width="1280" height="720">
          <div class="hero-media-caption">Aligned 100% with the 2026–2027 handout (pp. 1–16) — including the updated Horizontal/Vertical Integration definitions &amp; 5-phase roadmap.</div>
        </div>
      </section>

      <div class="legend-strip" aria-label="Visual study legend">
        <span class="legend-pill legend-blue"><span class="legend-dot"></span>Core Concepts &amp; Tables</span>
        <span class="legend-pill legend-emerald"><span class="legend-dot"></span>Worked Math &amp; KPIs</span>
        <span class="legend-pill legend-amber"><span class="legend-dot"></span>Prof. Saidi’s Notes &amp; بالدارجة</span>
        <span class="legend-pill legend-crimson"><span class="legend-dot"></span>2026–2027 Exam Traps</span>
        <span class="legend-pill legend-teal"><span class="legend-dot"></span>Interactive Labs</span>
      </div>

      <div class="study-stats-bar">
        <div class="stat-tile">
          <div class="stat-tile-value">~45 min</div>
          <div class="stat-tile-label">5 lessons + 15-Q quiz + 6 written prompts</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-value">${state.done.filter(i => i < 5).length} / 5</div>
          <div class="stat-tile-label">Lessons completed (auto-saved)</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-value">${state.best !== null ? `${state.best} / 20` : 'Not taken'}</div>
          <div class="stat-tile-label">Best Exam Challenge score</div>
        </div>
      </div>

      <div class="section-head">
        <h2>Your chapter at a glance</h2>
        <span>2026–2027 · pp. 1–16</span>
      </div>

      <section class="glance-grid" aria-label="Chapter lessons">
        ${LESSONS.map(l => {
          const isDone = l.id < 5 && state.done.includes(l.id);
          const rightMeta = l.id === 5
            ? (state.best !== null ? `Best ${state.best}/20` : `${state.answers.length}/${QUIZ.length} answered`)
            : (isDone ? '✓ Completed' : `${l.minutes} min`);
          return `
            <button type="button" class="glance-card ${l.tone}" data-nav="${l.id}">
              <div>
                <div class="glance-top">
                  <span class="glance-num">${l.num}</span>
                  <span class="glance-badge">${l.badge}</span>
                </div>
                <h3>${l.title}</h3>
                <p>${l.shortDesc}</p>
              </div>
              <div class="glance-footer">
                <span>${l.pages}</span>
                <span>${rightMeta} →</span>
              </div>
            </button>
          `;
        }).join('')}
      </section>

      <button type="button" class="written-banner" data-nav="6">
        <div class="written-banner-left">
          <div class="written-icon" aria-hidden="true">✎</div>
          <div>
            <h3>07 · Written Exam Practice (6 Questions)</h3>
            <p>Practice the 5-layer stack, 2026–2027 Horizontal/Vertical integration, KPI math, Industry 5.0, and SME roadmaps.</p>
          </div>
        </div>
        <span class="written-meta">10 min · 12 pts →</span>
      </button>

      ${fold('90-Second 20/20 Exam Cheat Sheet (All Must-Memorise Facts · 2026–2027)', `
        <div class="compare-grid" style="margin-top:4px;margin-bottom:0">
          <div class="concept-card" style="background:var(--bg-surface)">
            <span class="concept-chip">Dates &amp; Principles (pp. 3–4)</span>
            <p><strong>Eras:</strong> 1.0 (~1784) · 2.0 (~1870) · 3.0 (~1969) · 4.0 (Hannover Fair 2011; German strategy 2013–2014) · 5.0 (emerging).</p>
            <p><strong>4 Design Principles:</strong> Interconnection · Information transparency · Technical assistance · Decentralised decisions.</p>
          </div>
          <div class="concept-card" style="background:var(--bg-surface)">
            <span class="concept-chip">Architecture &amp; Loop (pp. 4 &amp; 6)</span>
            <p><strong>5 Layers (OT → IT):</strong> Physical → Connectivity (OPC UA/MQTT, 5G, RFID) → Data Platform (Edge/Cloud/Security) → Intelligence (AI/Digital Twin) → Business (ERP/MES).</p>
            <p><strong>6-Step Loop:</strong> SENSE → CONNECT → STORE → ANALYSE → DECIDE → ACT.</p>
          </div>
          <div class="concept-card" style="background:var(--bg-surface)">
            <span class="concept-chip">Traps, 4 Vs &amp; Stats (pp. 6–8)</span>
            <p><strong>2026–2027 Trap:</strong> Horizontal = external (suppliers/customers); Vertical = internal (shop floor → management).</p>
            <p><strong>Big Data 4 Vs:</strong> Volume, Velocity, Variety, Veracity. <strong>Fig. 6:</strong> +13% reliability, −12% logistics cost, −50% downtime, +40% asset life.</p>
          </div>
          <div class="concept-card" style="background:var(--bg-surface)">
            <span class="concept-chip">Cases, 5.0 &amp; KPIs (pp. 10–14)</span>
            <p><strong>6 SDGs:</strong> 9, 8, 12, 13, 7, 3. <strong>4 Barriers:</strong> Technical, Economic, Organisational, Human &amp; Cultural.</p>
            <p><strong>Cases:</strong> SmartFactoryKL (interoperability), Adidas Speedfactory (cost/scale → closed 2019–2020), Siemens/GE (testbeds). PwC: 33% → 72%.</p>
            <p><strong>5 Phases:</strong> PREPARE → PILOT → SCALE → OPTIMISE → INNOVATE · <strong>KPIs:</strong> OEE &amp; MTBF.</p>
          </div>
        </div>
      `)}
    </div>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 01: Evolution & Why Industry 4.0 Matters (pp. 2–3)
   -------------------------------------------------------------------------- */
function renderEraPanelHtml(idx) {
  const era = ERAS[idx];
  return `
    <div class="era-panel-head">
      <h4>Industry ${era.code} · ${era.name} (${era.years})</h4>
      <span class="figure-tag">${era.driver}</span>
    </div>
    <p>${era.summary}</p>
    <div class="era-panel-meta">
      <div><strong>Production model:</strong> ${era.model}</div>
      <div><strong>Role of humans:</strong> ${era.human}</div>
      <div><strong>Typical example:</strong> ${era.example}</div>
      <div><strong>Main driver:</strong> ${era.driver}</div>
    </div>
  `;
}

function renderLesson01() {
  return `
    <p class="lesson-intro">Industry 4.0 is the most complete real-world example of digital transformation—bringing together data, software architecture, networks, AI, cybersecurity, and new business models into one coherent strategy.</p>

    ${callout('insight', 'Official Definition · Industry 4.0 (p. 2)', `
      <p>The use of <strong>cyber-physical systems</strong> connected through the <strong>Internet of Things</strong>, supported by <strong>cloud computing</strong> and <strong>data analytics</strong>, to make production <strong>autonomous, flexible, transparent and customisable</strong>.</p>
    `)}

    <h3 class="block-title"><span class="block-num">1.1</span> Why It Matters for DTI Students · 5 Objectives (Table 1, p. 2)</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Objective</th><th>What it means</th><th>Technologies mainly involved</th></tr></thead>
        <tbody>
          ${OBJECTIVES.map(([obj, mean, tech]) => `<tr><td>${obj}</td><td>${mean}</td><td>${tech}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>

    ${figure(
      'assets/four-revolutions.webp',
      'Four-panel visual progression from steam looms to electrified assembly lines, automated robotic cells, and connected smart factory with digital twin',
      'Evolution of Industrial Revolutions: Drivers & Key Technologies',
      'Figure 1 & Table 2 · p. 3'
    )}

    <h3 class="block-title"><span class="block-num">1.2</span> Interactive Timeline: Industry 1.0 → 5.0 (Figure 1 &amp; Table 2)</h3>
    <div class="era-tabs" role="tablist" aria-label="Industrial revolutions">
      ${ERAS.map((e, idx) => `
        <button type="button" role="tab" aria-selected="${idx === state.eraIdx}" class="era-tab${idx === state.eraIdx ? ' is-active' : ''}" data-era="${idx}">
          <strong>${e.code}</strong>
          <span>${e.name}</span>
          <small>${e.years}</small>
        </button>
      `).join('')}
    </div>
    <div class="era-panel" id="eraPanel" aria-live="polite">${renderEraPanelHtml(state.eraIdx)}</div>

    ${callout('prof', 'Historical Milestones · p. 3', `
      <p><strong>2011:</strong> The term <em>"Industry 4.0" (Industrie 4.0)</em> was first presented at the <strong>Hannover Fair</strong> in Germany.<br>
      <strong>2013–2014:</strong> Adopted as an official strategy of the German Federal Government to keep German industry competitive.</p>
    `)}

    <div class="compare-grid">
      <div class="vs-card tone-slate">
        <h4>Industry 3.0 · Automation</h4>
        <p>Automated individual machines (PLC-controlled robot cells). Humans supervise fixed, repeatable sequences.</p>
        <div class="vs-question">Key lens: Programmed automation</div>
      </div>
      <div class="vs-card tone-teal">
        <h4>Industry 4.0 · Autonomy</h4>
        <p>Connects machines, products, people, and suppliers so the system can <strong>sense, decide, and adapt</strong> in real time.</p>
        <div class="vs-question">Key Idea (p. 4): From automation → to autonomy</div>
      </div>
    </div>

    ${renderMotionLineComparison()}

    ${darija('الفرق الأساسي في الصفحة 4: في <strong>Industry 3.0</strong> نبرمجو كل ماكينة وحدها (Automation). أما في <strong>Industry 4.0</strong> نربطو كل شي مع بعض (الماكينات، المنتجات، العمال، الموردين) باش المصنع يحسّ ويقرّر ويتأقلم وحدو في الوقت الحقيقي (<strong>Autonomy</strong>).')}

    <section class="recall-box">
      <div class="callout-label">Try it from memory</div>
      <p><strong>Prompt:</strong> What are the 5 objectives organisations seek from Industry 4.0 (Table 1), and how does the role of humans change from 2.0 to 4.0 (Table 2)?</p>
      ${fold('Check model answer', '<strong>5 Objectives (Table 1):</strong> Operational efficiency, Flexibility &amp; customisation, Transparency &amp; traceability, Sustainability, and New business models (selling services &amp; data, not only products).<br><strong>Human Role (Table 2):</strong> Skilled repetitive tasks (2.0) → supervise machines (3.0) → decision makers, data interpreters, and partners of machines (4.0).')}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 02: Smart Factory Architecture, Principles & CPS Lab (pp. 4 & 6)
   -------------------------------------------------------------------------- */
function renderSimInnerHtml() {
  const isReactive = state.simMode === 'reactive';
  const temp = state.motorTemp;
  const isHot = temp >= 80;

  const shifts = [
    { label: 'Shift 1', vib: '1.8 mm/s', risk: '6%', status: 'Baseline normal vibration — healthy bearings.' },
    { label: 'Shift 2', vib: '2.2 mm/s', risk: '11%', status: 'Normal operating range — AI logs baseline.' },
    { label: 'Shift 3', vib: '3.1 mm/s', risk: '24%', status: 'Slight upward drift detected by analytics.' },
    { label: 'Shift 4', vib: '4.6 mm/s', risk: '52%', status: 'Rising wear trend — AI flags early bearing fatigue.' },
    { label: 'Shift 5', vib: '6.1 mm/s', risk: '79%', status: 'PREDICTIVE ALERT · Failure predicted within 36h! Schedule inspection during next planned stop.' },
    { label: 'Shift 6', vib: '7.4 mm/s', risk: '94%', status: 'CRITICAL TREND · Immediate planned maintenance prevents unplanned 12-hour line breakdown.' }
  ];
  const curShift = shifts[state.simShift - 1];

  return `
    <div class="sim-mode-bar" role="tablist" aria-label="Simulation mode">
      <button type="button" class="sim-mode-btn${isReactive ? ' is-active' : ''}" data-sim-mode="reactive">Mode A · Reactive 80°C CPS Loop</button>
      <button type="button" class="sim-mode-btn${!isReactive ? ' is-active' : ''}" data-sim-mode="predictive">Mode B · AI Predictive Maintenance Trend</button>
    </div>

    ${isReactive ? `
      <div class="sim-svg-stage">
        <svg viewBox="0 0 360 124" role="img" aria-label="Conveyor motor, thermal sensor, PLC controller and feedback loop">
          <rect x="14" y="34" width="110" height="62" rx="12" fill="${isHot ? '#ea580c' : '#14b8a6'}" opacity="0.92"/>
          <path stroke="#0b1a22" stroke-width="5" d="M36 44V86M52 44V86M68 44V86M84 44V86M100 44V86"/>
          <rect x="124" y="56" width="28" height="16" rx="4" fill="#94a3b8"/>
          <circle cx="102" cy="24" r="11" fill="${isHot ? '#fb923c' : '#d9fa82'}"/>
          <text x="69" y="114" fill="#cbd5e1" font-size="11" font-family="JetBrains Mono, monospace" text-anchor="middle">PHYSICAL OT (LAYER 1)</text>
          <path d="M114 24 H214 V48 H234" fill="none" stroke="${isHot ? '#fb923c' : '#2dd4bf'}" stroke-width="3" stroke-dasharray="6 5"/>
          <text x="172" y="17" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${temp}°C via OPC UA →</text>
          <rect x="234" y="24" width="108" height="68" rx="10" fill="#1e293b" stroke="${isHot ? '#fb923c' : '#2dd4bf'}" stroke-width="2"/>
          <text x="288" y="54" fill="#f8fafc" font-size="18" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">PLC / EDGE</text>
          <text x="288" y="74" fill="${isHot ? '#fb923c' : '#34d399'}" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${isHot ? 'SLOW DRIVE' : 'RUN 100%'}</text>
          <path d="M288 92 V112 H152 V96" fill="none" stroke="#f59e0b" stroke-width="3"/>
          <polygon points="152,92 146,101 158,101" fill="#f59e0b"/>
          <text x="220" y="108" fill="#fbbf24" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">← ACTUATE + SENSE AGAIN (CLOSED LOOP)</text>
        </svg>
      </div>
      <div class="sim-slider-row">
        <label for="heatSlider">Slide Motor Temperature (threshold = 80°C)</label>
        <strong id="tempValue">${temp}°C</strong>
      </div>
      <input id="heatSlider" type="range" min="40" max="100" value="${temp}">
      <div class="sim-status${isHot ? ' is-alert' : ''}" id="simStatus" aria-live="polite">
        ${isHot
          ? '<strong>THRESHOLD REACHED (≥ 80°C):</strong> Edge/PLC commands the drive to slow the conveyor (OT), alerts the technician, and sends events upward to MES/ERP (IT) to rebalance orders. The sensor then senses again.'
          : '<strong>NORMAL OPERATION (&lt; 80°C):</strong> Sensor continuously streams readings upward through the Connectivity layer. Conveyor runs at standard speed.'}
      </div>
    ` : `
      <div class="sim-svg-stage">
        <svg viewBox="0 0 360 124" role="img" aria-label="Vibration trend graph across 6 shifts showing predictive maintenance alert">
          <line x1="34" y1="98" x2="338" y2="98" stroke="#475569" stroke-width="1.5"/>
          <line x1="34" y1="36" x2="338" y2="36" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 5"/>
          <text x="336" y="30" fill="#fbbf24" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="end">AI ALERT THRESHOLD (5.5 mm/s)</text>
          <polyline fill="none" stroke="#2dd4bf" stroke-width="3.5" points="${['54,84', '108,80', '162,70', '216,54', '270,34', '324,18'].slice(0, state.simShift).join(' ')}"/>
          ${[[54, 84, 'S1'], [108, 80, 'S2'], [162, 70, 'S3'], [216, 54, 'S4'], [270, 34, 'S5'], [324, 18, 'S6']].map(([x, y, lbl], idx) => `
            <circle cx="${x}" cy="${y}" r="${idx + 1 === state.simShift ? 7 : 4.5}" fill="${idx + 1 <= state.simShift ? (idx >= 4 ? '#fb923c' : '#2dd4bf') : '#334155'}"/>
            <text x="${x}" y="114" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${lbl}</text>
          `).join('')}
        </svg>
      </div>
      <div class="sim-slider-row">
        <label for="shiftSlider">Inspect Vibration Trend Across Shifts</label>
        <strong id="shiftValue">${curShift.label} · ${curShift.vib} (Risk ${curShift.risk})</strong>
      </div>
      <input id="shiftSlider" type="range" min="1" max="6" value="${state.simShift}">
      <div class="sim-status ${state.simShift >= 5 ? 'is-alert' : 'is-predictive'}" id="simStatus" aria-live="polite">
        <strong>${curShift.label}:</strong> ${curShift.status}
      </div>
    `}
  `;
}

function renderLesson02() {
  return `
    <p class="lesson-intro">Section 2.2 (p. 4) introduces the <strong>four foundational concepts</strong>, the <strong>5-layer Smart Factory Architecture (Figure 2)</strong>, the <strong>four design principles</strong>, and the <strong>6-step closed data loop (Figure 4)</strong> behind every Industry 4.0 application.</p>

    <h3 class="block-title"><span class="block-num">2.1</span> Four Core Concepts Needed for the Whole Course (p. 4)</h3>
    <div class="compare-grid">
      <div class="concept-card accent-blue">
        <span class="concept-chip">Concept 1</span>
        <h4>Cyber-Physical System (CPS)</h4>
        <p>A physical entity (machine, robot, vehicle) tightly coupled with computing &amp; communication so it is monitored and controlled via its digital counterpart.</p>
      </div>
      <div class="concept-card accent-teal">
        <span class="concept-chip">Concept 2</span>
        <h4>Internet of Things (IoT / IIoT)</h4>
        <p>The network of connected sensors, devices, and objects exchanging live data. Applied to factories, it is called the <strong>Industrial IoT (IIoT)</strong>.</p>
      </div>
      <div class="concept-card accent-amber">
        <span class="concept-chip">Concept 3</span>
        <h4>IT / OT Convergence</h4>
        <p>The fusion of <strong>Information Technology</strong> (ERP, databases, cloud) with <strong>Operational Technology</strong> (PLCs, SCADA, machines)—now sharing data &amp; security requirements.</p>
      </div>
      <div class="concept-card accent-emerald">
        <span class="concept-chip">Concept 4</span>
        <h4>Digital Twin</h4>
        <p>A virtual model of a physical asset or process, continuously fed with real-time data, used to monitor, simulate, and optimise it.</p>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">2.2</span> Five-Layer Smart Factory Architecture (Figure 2 · p. 4)</h3>
    <div class="arch-box">
      <div class="arch-header-bar">
        <span>↑ Data &amp; events move UP (OT → IT)</span>
        <span>↓ Decisions &amp; commands move DOWN (IT → OT)</span>
      </div>
      <div class="arch-stack">
        <div class="arch-layer tone-slate">
          <div><strong>5 · Business &amp; Decision Layer</strong><span>ERP · MES · dashboards · supply-chain partners</span></div>
          <span class="arch-tag">IT Top Layer</span>
        </div>
        <div class="arch-layer tone-cobalt">
          <div><strong>4 · Intelligence Layer</strong><span>Big data analytics · AI / ML · digital twin · simulation</span></div>
          <span class="arch-tag">Analytics &amp; AI</span>
        </div>
        <div class="arch-layer tone-teal">
          <div><strong>3 · Data Platform Layer</strong><span>Edge computing · cloud storage &amp; processing · cybersecurity</span></div>
          <span class="arch-tag">Edge + Cloud</span>
        </div>
        <div class="arch-layer tone-emerald">
          <div><strong>2 · Connectivity Layer</strong><span>Industrial IoT · 5G / Wi-Fi · OPC UA / MQTT · RFID</span></div>
          <span class="arch-tag">Protocols</span>
        </div>
        <div class="arch-layer tone-terracotta">
          <div><strong>1 · Physical Layer (Shop Floor)</strong><span>Machines · robots · sensors &amp; actuators · products · people</span></div>
          <span class="arch-tag">OT Shop Floor</span>
        </div>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">2.3</span> Four Industry 4.0 Design Principles (p. 4)</h3>
    <div class="compare-grid">
      <div class="concept-card"><span class="concept-chip">1</span><h4>Interconnection</h4><p>Machines, sensors, systems, and people can all communicate seamlessly.</p></div>
      <div class="concept-card"><span class="concept-chip">2</span><h4>Information Transparency</h4><p>A live virtual copy (digital twin) of the physical plant exists using sensor data.</p></div>
      <div class="concept-card"><span class="concept-chip">3</span><h4>Technical Assistance</h4><p>Systems aggregate insights and assist humans to make safer, faster decisions.</p></div>
      <div class="concept-card"><span class="concept-chip">4</span><h4>Decentralised Decisions</h4><p>Smart machines make simple local decisions autonomously without waiting for central control.</p></div>
    </div>

    ${renderHotspotExplorer('cps')}

    <h3 class="block-title"><span class="block-num">2.4</span> The 6-Step Closed Data Loop (Figure 4 · p. 6)</h3>
    ${renderMotionDataLoop()}
    <div class="loop-grid">
      <div class="loop-step l-1"><strong>1 · SENSE</strong><p>Sensors &amp; RFID capture temperature, vibration, position.</p></div>
      <div class="loop-step l-2"><strong>2 · CONNECT</strong><p>IoT gateways &amp; 5G move data in real time (OPC UA / MQTT).</p></div>
      <div class="loop-step l-3"><strong>3 · STORE</strong><p>Edge &amp; cloud keep and organise big data safely.</p></div>
      <div class="loop-step l-4"><strong>4 · ANALYSE</strong><p>AI / ML detect patterns and predict failures or demand.</p></div>
      <div class="loop-step l-5"><strong>5 · DECIDE</strong><p>Rules, humans, or AI choose the best action.</p></div>
      <div class="loop-step l-6"><strong>6 · ACT</strong><p>Actuators, robots &amp; MES adjust the process → sensed again!</p></div>
    </div>

    <h3 class="block-title"><span class="block-num">2.5</span> Interactive Lab: Reactive Control vs. Predictive Maintenance</h3>
    <div class="sim-card" id="motorSim">${renderSimInnerHtml()}</div>

    ${callout('trap', 'Exam Trap · Reactive Threshold vs. Predictive Maintenance', `
      <p>Slowing a motor at <strong>80°C (Mode A)</strong> is a reactive rule responding to an immediate limit. <strong>Predictive maintenance (Mode B)</strong> uses AI/ML trends across shifts to predict bearing failure <em>before</em> breakdown.</p>
    `)}

    ${darija('احفظ الطبقات الـ 5 (Figure 2): البيانات تطلع من تحت لفوق (<strong>Physical OT → Connectivity → Data Platform → Intelligence → Business IT</strong>)، والقرارات والأوامر تهبط من فوق لتحت باش تعدّل الماكينة، والنتيجة تتقاس مرة أخرى (<strong>Closed Loop</strong>).')}

    <section class="recall-box">
      <div class="callout-label">Try it from memory</div>
      <p><strong>Prompt:</strong> Name the 5 layers of a Smart Factory (Figure 2) from bottom to top, and list the 4 design principles on page 4.</p>
      ${fold('Check model answer', '<strong>5 Layers (OT → IT):</strong> (1) Physical, (2) Connectivity (IIoT/5G/OPC UA/MQTT/RFID), (3) Data Platform (Edge/Cloud/Cybersecurity), (4) Intelligence (BDA/AI/Digital Twin), (5) Business &amp; Decision (ERP/MES).<br><strong>4 Design Principles:</strong> Interconnection, Information transparency, Technical assistance, Decentralised decisions.')}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 03: The Nine BCG Technology Pillars (pp. 5–7)
   -------------------------------------------------------------------------- */
function renderPillarCardsHtml(filterKey) {
  const list = filterKey === 'all' ? PILLARS : PILLARS.filter(p => p.cat === filterKey);
  return list.map(p => `
    <article class="tech-card">
      <div class="tech-card-head">
        <h4>${p.name}</h4>
        <span class="tech-cat-badge">${p.num}</span>
      </div>
      <p>${p.def}</p>
      <div class="tech-example"><strong>Factory use:</strong> ${p.use}<br><strong>Main benefit:</strong> ${p.benefit}</div>
    </article>
  `).join('');
}

function renderLesson03() {
  const filters = [
    ['all', 'All 9 Pillars + Extras'],
    ['connect', 'Connect'],
    ['analyze', 'Analyze'],
    ['make', 'Make'],
    ['test', 'Test & Guide'],
    ['protect', 'Protect & Link']
  ];

  return `
    <p class="lesson-intro">Industry 4.0 is not a single tool—it is a reinforcing bundle of technologies organised by the <strong>Boston Consulting Group (BCG) into nine pillars</strong> (Figure 3 &amp; Table 3, pp. 5–6), working together as a closed loop.</p>

    ${renderHotspotExplorer('tech')}

    <h3 class="block-title"><span class="block-num">3.1</span> Interactive 9-Pillar Explorer (Table 3 · pp. 5–6)</h3>
    <div class="filter-row" role="tablist" aria-label="Filter pillars by role">
      ${filters.map(([key, label]) => `
        <button type="button" role="tab" aria-selected="${state.techFilter === key}" class="filter-pill${state.techFilter === key ? ' is-active' : ''}" data-tech-filter="${key}">${label}</button>
      `).join('')}
    </div>
    <div class="tech-grid" id="techGrid">${renderPillarCardsHtml(state.techFilter)}</div>

    ${callout('trap', '2026–2027 CRITICAL EXAM TRAP · Horizontal vs. Vertical Integration (Table 3, p. 6)', `
      <p>Notice that the <strong>2026–2027 handout updated these definitions</strong> from last year’s version! Always use <strong>Table 3 (p. 6)</strong> on your exam:</p>
      <div class="compare-grid" style="margin-top:12px;margin-bottom:0">
        <div class="concept-card" style="background:var(--bg-surface)">
          <span class="concept-chip">EXTERNAL · VALUE CHAIN</span>
          <h4>Horizontal Integration</h4>
          <p>Connecting <strong>with suppliers and customers</strong> across the external supply chain for end-to-end visibility.</p>
        </div>
        <div class="concept-card" style="background:var(--bg-surface)">
          <span class="concept-chip">INTERNAL · SHOP FLOOR → ERP</span>
          <h4>Vertical Integration</h4>
          <p>Connecting <strong>from the shop floor up to management</strong> (sensors → PLC → MES → ERP) inside the factory.</p>
        </div>
      </div>
    `)}

    <h3 class="block-title"><span class="block-num">3.2</span> Key Deep-Dives: AI, Big Data 4 Vs &amp; Edge vs. Cloud (pp. 6–7)</h3>
    ${callout('prof', 'Key Idea · AI Needs Data (p. 7)', `
      <p>AI models are only as good as the data they learn from. That is why <strong>IoT</strong> (data capture), <strong>Big Data</strong> (storage &amp; preparation), and <strong>Cloud</strong> (computing power) always accompany AI projects.</p>
    `)}

    <div class="compare-grid">
      <div class="concept-card accent-blue">
        <span class="concept-chip">Sec. 3.3 · Big Data 4 Vs</span>
        <h4>Volume · Velocity · Variety · Veracity</h4>
        <ul class="concept-list">
          <li><strong>Volume:</strong> massive quantity of data</li>
          <li><strong>Velocity:</strong> real-time speed of generation</li>
          <li><strong>Variety:</strong> diverse types (sensors, images, logs)</li>
          <li><strong>Veracity:</strong> reliability &amp; trustworthiness of data</li>
        </ul>
      </div>
      <div class="concept-card accent-teal">
        <span class="concept-chip">Sec. 3.4 · Edge vs. Cloud</span>
        <h4>Where Should Processing Happen?</h4>
        <ul class="concept-list">
          <li><strong>Edge Computing:</strong> close to the machine for <em>latency-critical</em> millisecond safety/control tasks.</li>
          <li><strong>Cloud Computing:</strong> shared remote platforms for heavy AI training, multi-plant coordination &amp; long-term storage.</li>
        </ul>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">3.3</span> Classic Automation (3.0) vs. Industry 4.0 Automation (Table 4 · p. 7)</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Aspect</th><th>Classic Automation (3.0)</th><th>Industry 4.0 Automation</th></tr></thead>
        <tbody>
          <tr><td>Machines</td><td>Programmed for fixed tasks</td><td>Reconfigurable, learn and adapt (self-optimisation, self-diagnosis, self-configuration)</td></tr>
          <tr><td>Communication</td><td>Mostly isolated or hierarchical</td><td>Machine-to-machine (M2M) and with the cloud</td></tr>
          <tr><td>Maintenance</td><td>Corrective or scheduled</td><td>Predictive, based on real-time data</td></tr>
          <tr><td>Humans</td><td>Operate and supervise</td><td>Collaborate with cobots, interpret data</td></tr>
        </tbody>
      </table>
    </div>

    ${darija('ركز مليح على تحديث 2026–2027: <strong>Horizontal Integration</strong> راهي مع المورّدين والزبائن (خارج المصنع)، و<strong>Vertical Integration</strong> راهي من أرضية المصنع حتى الإدارة (داخل المصنع). و<strong>Edge Computing</strong> للقرارات السريعة قدام الماكينة، أما الـ <strong>Cloud</strong> للتحليل الثقيل والتخزين الطويل.')}

    <section class="recall-box">
      <div class="callout-label">Try it from memory</div>
      <p><strong>Prompt:</strong> Why did the 2026–2027 handout note that COVID-19 (p. 6) is only a use case for IoT, and what 3 technologies must always accompany an AI project (p. 7)?</p>
      ${fold('Check model answer', '<strong>IoT Note (p. 6):</strong> COVID-19 illustrates IoT’s flexibility, but industrial IoT’s essence is lowering setup costs, cutting downtime, and providing factory-to-customer traceability.<br><strong>AI Dependencies (p. 7):</strong> AI always needs <strong>IoT</strong> (data capture), <strong>Big Data</strong> (storage &amp; preparation across the 4 Vs), and <strong>Cloud</strong> (computing power).')}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 04: Lifecycle Impact, Benefits, Math & Sustainability (pp. 7–10)
   -------------------------------------------------------------------------- */
function renderLesson04() {
  return `
    <p class="lesson-intro">Sections 3.6–4.4 (pp. 7–10) map how technologies transform <strong>Design, Production, and Delivery</strong>, quantify supply-chain &amp; maintenance gains, and connect Industry 4.0 to <strong>6 sustainability themes</strong> and <strong>6 direct UN SDGs</strong>.</p>

    ${figure(
      'assets/design-to-delivery.webp',
      'Three-stage isometric workflow from CAD/3D-printed custom gearbox prototype to flexible robotic optical-inspection cell and smart RFID warehouse loading a delivery truck',
      'Technologies & Impact Across Design, Production and Delivery',
      'Figure 5 · pp. 7–8'
    )}

    <h3 class="block-title"><span class="block-num">4.1</span> Three Product Lifecycle Stages (Figure 5 · p. 8)</h3>
    <div class="story-stack">
      <div class="story-row">
        <div class="story-badge tone-cobalt"><span>01</span><span>DESIGN</span></div>
        <div class="story-body">
          <h4>Additive Manufacturing · AI Design · Digital Twin · AR</h4>
          <p><strong>Impact:</strong> Faster prototyping, complex single-piece shapes without assembly, virtual testing before production, and customer co-creation.</p>
        </div>
      </div>
      <div class="story-row">
        <div class="story-badge tone-teal"><span>02</span><span>PRODUCE</span></div>
        <div class="story-body">
          <h4>IIoT · Cobots &amp; Robots · Big Data/AI Quality · Asynchronous Lines</h4>
          <p><strong>Impact:</strong> Unlike rigid <em>synchronous</em> lines, <strong>asynchronous production</strong> lets components communicate independently for profitable mass customisation, fewer defects, and less downtime.</p>
        </div>
      </div>
      <div class="story-row">
        <div class="story-badge tone-terracotta"><span>03</span><span>DELIVER</span></div>
        <div class="story-body">
          <h4>IoT &amp; RFID Tracking · Predictive Demand · Route Optimisation · Cloud</h4>
          <p><strong>Impact:</strong> End-to-end traceability, reliable delivery, lower logistics cost, and customer feedback (reviews/social data) shortening development cycles.</p>
        </div>
      </div>
    </div>

    ${renderMotionAsyncFactory()}

    <h3 class="block-title"><span class="block-num">4.2</span> Reported Literature Benchmarks (Figure 6 · p. 8)</h3>
    <div class="kpi-strip" aria-label="Measured Industry 4.0 benchmarks from Figure 6">
      <div class="kpi-tile">
        <div class="kpi-num">+13%</div>
        <div class="kpi-bar"><span style="width:26%"></span></div>
        <div class="kpi-desc">Delivery reliability (supply chain)</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-num">−12%</div>
        <div class="kpi-bar"><span style="width:24%"></span></div>
        <div class="kpi-desc">Logistics cost reduction</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-num">−50%</div>
        <div class="kpi-bar"><span style="width:100%;background:var(--c-terracotta)"></span></div>
        <div class="kpi-desc">Machine downtime reduction (max.)</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-num">+40%</div>
        <div class="kpi-bar"><span style="width:80%;background:var(--c-amber)"></span></div>
        <div class="kpi-desc">Asset lifespan extension (max.)</div>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">4.3</span> Three Core Business Benefits (Sec. 4.1–4.3 · p. 9)</h3>
    <div class="compare-grid compare-grid-3">
      <div class="concept-card accent-teal">
        <span class="concept-chip">4.1 Efficiency</span>
        <h4>Fewer Resources / Unit</h4>
        <p>Automation + live shop-floor data elevate <strong>ERP</strong> and <strong>MES</strong>, cut waste &amp; downtime, and enable remote supervision.</p>
      </div>
      <div class="concept-card accent-blue">
        <span class="concept-chip">4.2 Productivity</span>
        <h4>More Output / Input</h4>
        <p>Driven by higher <strong>asset utilisation</strong>, operational continuity (fewer costly stops), and AI supply-chain visibility.</p>
      </div>
      <div class="concept-card accent-amber">
        <span class="concept-chip">4.3 Customisation</span>
        <h4>Tailored + Smart in Use</h4>
        <p>3D printing &amp; software-driven models produce tailored goods on demand—and monitor smart products <em>while in use</em> to optimise performance.</p>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">4.4</span> Exam Formula Cards &amp; Interactive KPI Checker</h3>
    <div class="formula-grid">
      <div class="formula-card f-blue">
        <span class="formula-tag">A · Productivity Gain (%)</span>
        <div class="formula-expr">(P_new − P_old) ÷ P_old × 100</div>
        <div class="formula-example-line">100 parts/5h (20/h) → 120 parts/5h (24/h)</div>
        <div class="formula-calc"><span>(24 − 20) ÷ 20 =</span><span class="answer-box">+20%</span></div>
      </div>
      <div class="formula-card f-emerald">
        <span class="formula-tag">B · Energy per Part Reduction (%)</span>
        <div class="formula-expr">(E_old − E_new) ÷ E_old × 100</div>
        <div class="formula-example-line">200 kWh/100 (2.0) → 180 kWh/120 (1.5 kWh/part)</div>
        <div class="formula-calc"><span>(2.0 − 1.5) ÷ 2.0 =</span><span class="answer-box">−25%</span></div>
      </div>
    </div>

    <div class="calc-panel" id="kpiCalc">
      <h4>Interactive Exam Math Checker</h4>
      <p style="font-size:14px;color:var(--ink-secondary);margin-bottom:8px">Test any exam problem numbers live (values stay intact while you study!):</p>
      <div class="calc-inputs">
        <div class="calc-field"><label for="cPartsOld">Parts (Before)</label><input id="cPartsOld" type="number" min="1" value="80"></div>
        <div class="calc-field"><label for="cPartsNew">Parts (After)</label><input id="cPartsNew" type="number" min="1" value="100"></div>
        <div class="calc-field"><label for="cHours">Hours</label><input id="cHours" type="number" min="1" value="4"></div>
        <div class="calc-field"><label for="cKwhOld">kWh (Before)</label><input id="cKwhOld" type="number" min="1" value="160"></div>
        <div class="calc-field"><label for="cKwhNew">kWh (After)</label><input id="cKwhNew" type="number" min="1" value="160"></div>
      </div>
      <div class="calc-outputs" id="calcOutputs" aria-live="polite"></div>
    </div>

    <h3 class="block-title"><span class="block-num">4.5</span> 6 Sustainability Themes (Table 5 · p. 9) &amp; 6 Direct UN SDGs (Table 6 · p. 10)</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Theme</th><th>What Industry 4.0 brings</th><th>Concrete examples</th></tr></thead>
        <tbody>
          ${SUSTAINABILITY_THEMES.map(([t, w, e]) => `<tr><td>${t}</td><td>${w}</td><td>${e}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="sdg-grid" id="sdgGrid">
      ${DIRECT_SDGS.map(s => `
        <div class="sdg-card">
          <div class="sdg-code">${s.code}</div>
          <strong>${s.name}</strong>
          <p>${s.desc}</p>
        </div>
      `).join('')}
    </div>

    ${darija('في النسخة الجديدة 2026–2027، الأستاذة سهّلتلك الحفظ بزاف: لخّصت تطبيقات الاستدامة في <strong>6 محاور (Table 5)</strong> واختارت أهم <strong>6 أهداف للتنمية المستدامة UN SDGs (Table 6)</strong>: 9، 8، 12، 13، 7، 3.')}

    <section class="recall-box">
      <div class="callout-label">Try it from memory</div>
      <p><strong>Prompt:</strong> Contrast synchronous vs. asynchronous production (Sec. 3.7), and state the 4 literature improvement percentages from Figure 6 (p. 8).</p>
      ${fold('Check model answer', '<strong>Synchronous vs. Asynchronous:</strong> Synchronous lines lock every station to one fixed rhythm; asynchronous production lets smart components communicate independently to adapt steps for mass customisation.<br><strong>Figure 6 Benchmarks:</strong> +13% delivery reliability, −12% logistics costs, up to −50% machine downtime, up to +40% asset lifespan.')}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 05: Barriers, Industry 5.0, Case Studies & Roadmap (pp. 11–15)
   -------------------------------------------------------------------------- */
const PILOT_OPTIONS = [
  {
    label: 'Replace every legacy motor across the plant immediately',
    feedback: '<strong>Too risky &amp; costly (Economic barrier):</strong> High initial investment with uncertain ROI. Table 7 recommends starting with small pilots and retrofitting legacy machines using sensors + open standards (OPC UA).'
  },
  {
    label: 'Prepare KPIs & security (Phase 1), then pilot predictive maintenance on ONE line (Phase 2)',
    feedback: '<strong>Matches Figure 8 &amp; Table 7!</strong> Establish cybersecurity &amp; baseline KPIs (12h/month), retrofit one critical line with a tech/university partner, measure MTBF &amp; downtime, and scale only when ROI is proven.'
  },
  {
    label: 'Buy cloud storage and log every reading without an AI model or training',
    feedback: '<strong>Missing intelligence &amp; people:</strong> Raw storage creates no maintenance decision and ignores the Skills Gap &amp; Organisational barriers (no roadmap, IT/OT silos).'
  }
];

function renderLesson05() {
  return `
    <p class="lesson-intro">Sections 5–9 (pp. 11–15) shift from technology to <strong>real-world execution</strong>: four barrier families, Table 7 mitigations, the human-centric leap to <strong>Industry 5.0</strong>, three landmark case studies, and the <strong>5-phase adoption roadmap</strong>.</p>

    ${renderHotspotExplorer('i5')}

    <h3 class="block-title"><span class="block-num">5.1</span> Interactive Decision: Choosing an SME Strategy</h3>
    <p style="color:var(--ink-secondary);margin-bottom:10px">A plant loses <strong>12 hours/month</strong> to unexpected motor failures (4,000 DZD/h) on older machines. What should management fund first?</p>
    <div class="choices" id="pilotChoices">
      ${PILOT_OPTIONS.map((opt, idx) => `
        <button type="button" class="choice-btn${state.pilotChoice === idx ? (idx === 1 ? ' is-correct' : ' is-wrong') : ''}" data-pilot="${idx}">
          <span class="choice-key">${['A', 'B', 'C'][idx]}</span>
          <span>${opt.label}</span>
        </button>
      `).join('')}
    </div>
    <div class="pilot-feedback" id="pilotFeedback" aria-live="polite">
      ${state.pilotChoice === null ? 'Choose an option above to test your strategic judgment.' : PILOT_OPTIONS[state.pilotChoice].feedback}
    </div>

    <h3 class="block-title"><span class="block-num">5.2</span> Four Families of Barriers (Figure 7) &amp; Mitigations (Table 7 · p. 11)</h3>
    <div class="compare-grid">
      <div class="concept-card accent-blue">
        <span class="concept-chip">1 · TECHNICAL</span>
        <h4>Cyber, Legacy &amp; Standards</h4>
        <ul class="concept-list">
          <li>Growing cyber-attack surface → <em>security by design, network segmentation, incident plan</em></li>
          <li>Legacy machines &amp; interoperability → <em>retrofit sensors/gateways, open standards (OPC UA)</em></li>
          <li>Data quality &amp; volume</li>
        </ul>
      </div>
      <div class="concept-card accent-amber">
        <span class="concept-chip">2 · ECONOMIC</span>
        <h4>Cost, ROI &amp; SME Gap</h4>
        <ul class="concept-list">
          <li>High upfront cost &amp; uncertain ROI → <em>start with pilots, measure KPIs, public funding</em></li>
          <li>SME gap vs. large firms → <em>shared platforms, modular solutions, regional innovation hubs</em></li>
        </ul>
      </div>
      <div class="concept-card accent-teal">
        <span class="concept-chip">3 · ORGANISATIONAL</span>
        <h4>Strategy &amp; Silos</h4>
        <ul class="concept-list">
          <li>No digital strategy / roadmap</li>
          <li>Silos between IT and OT teams</li>
          <li>Weak data governance &amp; unclear project ownership</li>
        </ul>
      </div>
      <div class="concept-card accent-crimson">
        <span class="concept-chip">4 · HUMAN &amp; CULTURAL</span>
        <h4>Skills &amp; Resistance</h4>
        <ul class="concept-list">
          <li>Skills gap → <em>training, upskilling &amp; university partnerships</em></li>
          <li>Fear of job loss &amp; resistance → <em>involve staff early, communicate clearly, redesign jobs</em></li>
        </ul>
      </div>
    </div>

    <h3 class="block-title"><span class="block-num">5.3</span> Industry 4.0 vs. Industry 5.0 (Table 8 · p. 12)</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Dimension</th><th>Industry 4.0</th><th>Industry 5.0</th></tr></thead>
        <tbody>
          <tr><td>Main focus</td><td>Efficiency, automation, connectivity</td><td>Human-centricity, sustainability, resilience</td></tr>
          <tr><td>Role of humans</td><td>Supervisors of automated systems</td><td>Partners of intelligent machines (cobots, AI assistants)</td></tr>
          <tr><td>Technology emphasis</td><td>CPS, IoT, cloud, big data, AI</td><td>Same technologies + human-machine collaboration &amp; green tech</td></tr>
          <tr><td>Success measure</td><td>Productivity and cost</td><td>Productivity, worker well-being and environmental impact</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="block-title"><span class="block-num">5.4</span> Three Landmark Case Studies (Table 9 · p. 13)</h3>
    <div class="compare-grid compare-grid-3">
      <div class="concept-card accent-teal">
        <span class="concept-chip">Germany · Hannover Messe</span>
        <h4>SmartFactoryKL + DFKI + 18 Partners</h4>
        <p><strong>Tech:</strong> Plug-and-play modules, standard interfaces, IIoT.<br><strong>Lesson:</strong> Interoperability &amp; open standards are key to multi-vendor factories.</p>
      </div>
      <div class="concept-card accent-crimson">
        <span class="concept-chip">Germany &amp; USA · Crucial Lesson</span>
        <h4>Adidas Speedfactory</h4>
        <p><strong>Tech:</strong> Robotics, additive manufacturing (3D printing), digital design.<br><strong>Lesson:</strong> Technical success is not enough—<strong>scale &amp; cost decide viability (closed 2019–2020)</strong>.</p>
      </div>
      <div class="concept-card accent-blue">
        <span class="concept-chip">Global Leaders</span>
        <h4>Siemens &amp; General Electric</h4>
        <p><strong>Tech:</strong> AI, IIoT, analytics, digital twins reducing defect rates.<br><strong>Lesson:</strong> Large industrial groups use their own factories as showcases and testbeds.</p>
      </div>
    </div>

    ${callout('prof', 'Global Survey & National Initiatives · p. 13', `
      <p><strong>PwC 2016 Survey (2,000+ firms, 26 countries):</strong> <strong>33%</strong> adoption rising to a projected <strong>72%</strong> within five years.<br>
      <strong>National Programmes:</strong> <em>Manufacturing USA</em> (USA), <em>Industrie du Futur</em> (France), <em>Industria 4.0</em> (Italy), and <em>Industrie 4.0</em> (Germany).</p>
    `)}

    <h3 class="block-title"><span class="block-num">5.5</span> Five-Phase Adoption Roadmap (Figure 8) &amp; 9 Tips + KPIs (Table 10 · p. 14)</h3>
    <div class="roadmap-grid" aria-label="Five-phase adoption roadmap">
      <div class="roadmap-col p1"><span class="roadmap-phase">Phase 1</span><h4>PREPARE</h4><p>Data culture, cybersecurity first, baseline KPIs.</p></div>
      <div class="roadmap-col p2"><span class="roadmap-phase">Phase 2</span><h4>PILOT</h4><p>One small high-value use case with a tech partner.</p></div>
      <div class="roadmap-col p3"><span class="roadmap-phase">Phase 3</span><h4>SCALE</h4><p>Extend to more lines, agile production &amp; staff training.</p></div>
      <div class="roadmap-col p4"><span class="roadmap-phase">Phase 4</span><h4>OPTIMISE</h4><p>Digital twin, AI optimisation &amp; regular KPI reviews.</p></div>
      <div class="roadmap-col p5"><span class="roadmap-phase">Phase 5</span><h4>INNOVATE</h4><p>New business models, 5G, edge AI &amp; Industry 5.0.</p></div>
    </div>

    <div class="tips-grid">
      ${NINE_TIPS.map(([num, title, action, kpi]) => `
        <div class="tip-card">
          <div class="tip-num">TIP ${num}</div>
          <h4>${title}</h4>
          <p>${action}</p>
          <div class="tip-kpi">KPI: ${kpi}</div>
        </div>
      `).join('')}
    </div>
    <p style="font-size:13px;color:var(--ink-muted);margin-top:-6px"><em>Note (Table 10, p. 14): <strong>OEE</strong> = Overall Equipment Effectiveness; <strong>MTBF</strong> = Mean Time Between Failures.</em></p>

    ${darija('ملاحظة ذهبية من الجدول 9 (p. 13): مشروع <strong>Adidas Speedfactory</strong> نجح تقنياً بالروبوت والـ 3D Printing، لكنه أُغلق في 2019–2020 لأن التكلفة وحجم الإنتاج ماكانوش مربحين! يعني التكنولوجيا وحدها ما تكفيش—لازم استراتيجية واضحة، <strong>Pilot</strong> صغير، ومؤشرات أداء كيما <strong>OEE</strong> و<strong>MTBF</strong>.')}

    <section class="recall-box">
      <div class="callout-label">Try it from memory</div>
      <p><strong>Prompt:</strong> What are the 5 phases of Figure 8’s adoption roadmap, and how does Industry 5.0 change the "Success measure" compared to Industry 4.0 (Table 8)?</p>
      ${fold('Check model answer', '<strong>5 Phases (Fig. 8):</strong> 1 PREPARE → 2 PILOT → 3 SCALE → 4 OPTIMISE → 5 INNOVATE.<br><strong>Success Measure (Table 8):</strong> Industry 4.0 focuses on <em>productivity and cost</em>; Industry 5.0 adds <em>worker well-being and environmental impact</em>.')}
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Lesson 06: 15-Question Exam Challenge
   -------------------------------------------------------------------------- */
let currentOptionOrder = [];

function renderQuiz() {
  const n = state.answers.length;

  if (n >= QUIZ.length) {
    const correctCount = state.answers.filter(Boolean).length;
    const score20 = Math.round((correctCount / QUIZ.length) * 20 * 10) / 10;
    const missed = QUIZ.map((item, idx) => ({ item, idx })).filter(({ idx }) => !state.answers[idx]);

    return `
      <div class="view-enter">
        <article class="lesson-shell">
          <div class="lesson-meta-bar">
            <span class="lesson-kicker">Lesson 06 · Exam Challenge Complete</span>
            <span class="lesson-pages">Best: ${state.best}/20</span>
          </div>

          <div class="score-hero">
            <div>
              <div class="eyebrow">Your 2026–2027 Chapter 01 Exam Score</div>
              <div class="score-big">${score20} / 20</div>
              <p style="margin:8px 0 0;color:#cbd8e3">${correctCount} of ${QUIZ.length} correct. ${correctCount === QUIZ.length ? 'Flawless mastery! Try the written practice prompts next.' : 'Review every missed question below, then retry to lock in 20/20.'}</p>
            </div>
            <button type="button" class="btn-cta" id="retryQuizBtn">Retry Exam Challenge</button>
          </div>

          ${missed.length > 0 ? `
            <h3 class="block-title"><span class="block-num">Review</span> Missed Questions (${missed.length})</h3>
            ${missed.map(({ item }) => fold(
              item.q,
              `<p><strong>Correct Answer:</strong> ${item.options[item.answer]}</p><p>${item.why}</p>`,
              true
            )).join('')}
          ` : callout('example', 'Perfect 15/15!', '<p>You mastered every concept, architecture layer, 2026–2027 Table 3 update, KPI formula, barrier family, and case study in Chapter 1.</p>')}

          <div class="lesson-nav">
            <button type="button" class="btn-secondary" data-nav="-1">← Chapter Overview</button>
            <button type="button" class="btn-primary" data-nav="6">Try Written Practice (6 Qs) →</button>
          </div>
        </article>
      </div>
    `;
  }

  const item = QUIZ[n];
  currentOptionOrder = item.options.map((_, i) => i);
  for (let i = currentOptionOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentOptionOrder[i], currentOptionOrder[j]] = [currentOptionOrder[j], currentOptionOrder[i]];
  }

  return `
    <div class="view-enter">
      <article class="lesson-shell">
        <div class="lesson-meta-bar">
          <span class="lesson-kicker">Exam Challenge · Question ${n + 1} of ${QUIZ.length}</span>
          <span class="lesson-pages">From Lesson 0${item.lesson + 1}</span>
        </div>
        <h2 tabindex="-1" style="font-size:clamp(1.3rem,3vw,1.8rem);margin-bottom:18px">${item.q}</h2>

        <div class="choices" id="quizChoices">
          ${currentOptionOrder.map((optIdx, pos) => `
            <button type="button" class="choice-btn" data-quiz-choice="${optIdx}">
              <span class="choice-key">${['A', 'B', 'C'][pos]}</span>
              <span>${item.options[optIdx]}</span>
            </button>
          `).join('')}
        </div>

        <div id="quizFeedback" aria-live="polite"></div>

        <div class="lesson-nav">
          <button type="button" class="btn-secondary" data-nav="-1">← Chapter Overview</button>
          <button type="button" class="btn-primary" id="quizNextBtn" hidden>${n + 1 === QUIZ.length ? 'See My /20 Score →' : 'Next Question →'}</button>
        </div>
      </article>
    </div>
  `;
}

function handleQuizAnswer(chosenIdx) {
  const n = state.answers.length;
  if (n >= QUIZ.length) return;
  const nextBtn = document.getElementById('quizNextBtn');
  if (!nextBtn || !nextBtn.hidden) return;

  const item = QUIZ[n];
  const isRight = chosenIdx === item.answer;
  state.answers.push(isRight);

  if (state.answers.length === QUIZ.length) {
    const correctCount = state.answers.filter(Boolean).length;
    const score20 = Math.round((correctCount / QUIZ.length) * 20 * 10) / 10;
    state.best = state.best === null ? score20 : Math.max(state.best, score20);
  }

  document.querySelectorAll('[data-quiz-choice]').forEach(btn => {
    const idx = Number(btn.dataset.quizChoice);
    btn.disabled = true;
    if (idx === item.answer) btn.classList.add('is-correct');
    else if (idx === chosenIdx) btn.classList.add('is-wrong');
  });

  const fb = document.getElementById('quizFeedback');
  if (fb) {
    fb.innerHTML = callout(
      isRight ? 'example' : 'trap',
      isRight ? 'Correct!' : `Correct Answer · ${item.options[item.answer]}`,
      `<p>${item.why}</p>`
    );
  }

  nextBtn.hidden = false;
  saveState();
  nextBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* --------------------------------------------------------------------------
   Written Practice (Page 6)
   -------------------------------------------------------------------------- */
function renderWrittenPractice() {
  return `
    <div class="view-enter">
      <article class="lesson-shell">
        <div class="lesson-meta-bar">
          <span class="lesson-kicker">07 · Written Exam Practice (2026–2027)</span>
          <span class="lesson-pages">6 Questions · 12 Practice Points</span>
        </div>
        <h2 tabindex="-1">Written Practice</h2>
        <p class="lesson-intro">Answer each prompt in your own words before revealing the model solution. Every rubric matches Prof. Karima Saidi’s 2026–2027 Chapter 1 handout.</p>

        ${WRITTEN_PRACTICE.map((item, idx) => `
          <div class="prompt-card">
            <div class="prompt-head">
              <h4>${idx + 1}. ${item.q}</h4>
              <span class="prompt-pts">2 pts</span>
            </div>
            ${fold('Reveal model answer &amp; grading tip', `<p>${item.model}</p><p style="margin-top:10px;color:var(--text-teal)"><strong>Grading tip:</strong> ${item.tip}</p>`)}
          </div>
        `).join('')}

        <div class="lesson-nav">
          <button type="button" class="btn-secondary" data-nav="-1">← Chapter Overview</button>
          <button type="button" class="btn-primary" data-nav="5">Take 15-Q Exam Challenge →</button>
        </div>
      </article>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   In-Place Updaters (Zero Full-Page Re-Renders on Interactive Controls!)
   -------------------------------------------------------------------------- */
function updateCalculator() {
  const out = document.getElementById('calcOutputs');
  if (!out) return;

  const pOld = Math.max(1, Number(document.getElementById('cPartsOld')?.value) || 1);
  const pNew = Math.max(1, Number(document.getElementById('cPartsNew')?.value) || 1);
  const hrs = Math.max(0.1, Number(document.getElementById('cHours')?.value) || 1);
  const kOld = Math.max(0.1, Number(document.getElementById('cKwhOld')?.value) || 1);
  const kNew = Math.max(0.1, Number(document.getElementById('cKwhNew')?.value) || 1);

  const rateOld = pOld / hrs;
  const rateNew = pNew / hrs;
  const prodPct = ((rateNew - rateOld) / rateOld) * 100;

  const eOld = kOld / pOld;
  const eNew = kNew / pNew;
  const ePct = ((eOld - eNew) / eOld) * 100;

  out.innerHTML = `
    <div class="calc-out-box">
      <strong>${prodPct >= 0 ? '+' : ''}${prodPct.toFixed(1)}% productivity</strong>
      <span>${rateOld.toFixed(1)} → ${rateNew.toFixed(1)} parts/hour</span>
    </div>
    <div class="calc-out-box">
      <strong>${ePct >= 0 ? '−' : '+'}${Math.abs(ePct).toFixed(1)}% energy / part</strong>
      <span>${eOld.toFixed(2)} → ${eNew.toFixed(2)} kWh/part</span>
    </div>
  `;
}

function updateMotorSimInPlace(rebuildWholeSim = false) {
  const sim = document.getElementById('motorSim');
  if (!sim) return;
  if (rebuildWholeSim) {
    sim.innerHTML = renderSimInnerHtml();
    return;
  }
  const stage = sim.querySelector('.sim-svg-stage');
  const statusEl = document.getElementById('simStatus');

  if (state.simMode === 'reactive') {
    const temp = state.motorTemp;
    const isHot = temp >= 80;
    const valEl = document.getElementById('tempValue');
    if (stage) {
      stage.innerHTML = `
        <svg viewBox="0 0 360 124" role="img" aria-label="Conveyor motor, thermal sensor, PLC controller and feedback loop">
          <rect x="14" y="34" width="110" height="62" rx="12" fill="${isHot ? '#ea580c' : '#14b8a6'}" opacity="0.92"/>
          <path stroke="#0b1a22" stroke-width="5" d="M36 44V86M52 44V86M68 44V86M84 44V86M100 44V86"/>
          <rect x="124" y="56" width="28" height="16" rx="4" fill="#94a3b8"/>
          <circle cx="102" cy="24" r="11" fill="${isHot ? '#fb923c' : '#d9fa82'}"/>
          <text x="69" y="114" fill="#cbd5e1" font-size="11" font-family="JetBrains Mono, monospace" text-anchor="middle">PHYSICAL OT (LAYER 1)</text>
          <path d="M114 24 H214 V48 H234" fill="none" stroke="${isHot ? '#fb923c' : '#2dd4bf'}" stroke-width="3" stroke-dasharray="6 5"/>
          <text x="172" y="17" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${temp}°C via OPC UA →</text>
          <rect x="234" y="24" width="108" height="68" rx="10" fill="#1e293b" stroke="${isHot ? '#fb923c' : '#2dd4bf'}" stroke-width="2"/>
          <text x="288" y="54" fill="#f8fafc" font-size="18" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="middle">PLC / EDGE</text>
          <text x="288" y="74" fill="${isHot ? '#fb923c' : '#34d399'}" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${isHot ? 'SLOW DRIVE' : 'RUN 100%'}</text>
          <path d="M288 92 V112 H152 V96" fill="none" stroke="#f59e0b" stroke-width="3"/>
          <polygon points="152,92 146,101 158,101" fill="#f59e0b"/>
          <text x="220" y="108" fill="#fbbf24" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">← ACTUATE + SENSE AGAIN (CLOSED LOOP)</text>
        </svg>
      `;
    }
    if (valEl) valEl.textContent = `${temp}°C`;
    if (statusEl) {
      statusEl.className = `sim-status${isHot ? ' is-alert' : ''}`;
      statusEl.innerHTML = isHot
        ? '<strong>THRESHOLD REACHED (≥ 80°C):</strong> Edge/PLC commands the drive to slow the conveyor (OT), alerts the technician, and sends events upward to MES/ERP (IT) to rebalance orders. The sensor then senses again.'
        : '<strong>NORMAL OPERATION (&lt; 80°C):</strong> Sensor continuously streams readings upward through the Connectivity layer. Conveyor runs at standard speed.';
    }
  } else {
    const shifts = [
      { label: 'Shift 1', vib: '1.8 mm/s', risk: '6%', status: 'Baseline normal vibration — healthy bearings.' },
      { label: 'Shift 2', vib: '2.2 mm/s', risk: '11%', status: 'Normal operating range — AI logs baseline.' },
      { label: 'Shift 3', vib: '3.1 mm/s', risk: '24%', status: 'Slight upward drift detected by analytics.' },
      { label: 'Shift 4', vib: '4.6 mm/s', risk: '52%', status: 'Rising wear trend — AI flags early bearing fatigue.' },
      { label: 'Shift 5', vib: '6.1 mm/s', risk: '79%', status: 'PREDICTIVE ALERT · Failure predicted within 36h! Schedule inspection during next planned stop.' },
      { label: 'Shift 6', vib: '7.4 mm/s', risk: '94%', status: 'CRITICAL TREND · Immediate planned maintenance prevents unplanned 12-hour line breakdown.' }
    ];
    const curShift = shifts[state.simShift - 1];
    const readout = document.getElementById('shiftValue');
    if (stage) {
      stage.innerHTML = `
        <svg viewBox="0 0 360 124" role="img" aria-label="Vibration trend graph across 6 shifts showing predictive maintenance alert">
          <line x1="34" y1="98" x2="338" y2="98" stroke="#475569" stroke-width="1.5"/>
          <line x1="34" y1="36" x2="338" y2="36" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 5"/>
          <text x="336" y="30" fill="#fbbf24" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="end">AI ALERT THRESHOLD (5.5 mm/s)</text>
          <polyline fill="none" stroke="#2dd4bf" stroke-width="3.5" points="${['54,84', '108,80', '162,70', '216,54', '270,34', '324,18'].slice(0, state.simShift).join(' ')}"/>
          ${[[54, 84, 'S1'], [108, 80, 'S2'], [162, 70, 'S3'], [216, 54, 'S4'], [270, 34, 'S5'], [324, 18, 'S6']].map(([x, y, lbl], idx) => `
            <circle cx="${x}" cy="${y}" r="${idx + 1 === state.simShift ? 7 : 4.5}" fill="${idx + 1 <= state.simShift ? (idx >= 4 ? '#fb923c' : '#2dd4bf') : '#334155'}"/>
            <text x="${x}" y="114" fill="#94a3b8" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">${lbl}</text>
          `).join('')}
        </svg>
      `;
    }
    if (readout) readout.textContent = `${curShift.label} · ${curShift.vib} (Risk ${curShift.risk})`;
    if (statusEl) {
      statusEl.className = `sim-status ${state.simShift >= 5 ? 'is-alert' : 'is-predictive'}`;
      statusEl.innerHTML = `<strong>${curShift.label}:</strong> ${curShift.status}`;
    }
  }
}

/* --------------------------------------------------------------------------
   Main Page Router
   -------------------------------------------------------------------------- */
function openPage(pageId) {
  state.page = pageId;
  toggleQuickNav(true);
  const app = document.getElementById('app');
  if (!app) return;

  if (pageId === -1) {
    app.innerHTML = renderHome();
  } else if (pageId === 5) {
    app.innerHTML = renderQuiz();
  } else if (pageId === 6) {
    app.innerHTML = renderWrittenPractice();
  } else {
    const meta = LESSONS[pageId];
    const builders = [renderLesson01, renderLesson02, renderLesson03, renderLesson04, renderLesson05];
    const nextLabel = pageId === 4 ? 'Take 15-Q Exam Challenge →' : `Complete & Next · Lesson 0${pageId + 2} →`;

    app.innerHTML = `
      <div class="view-enter">
        <article class="lesson-shell">
          <div class="lesson-meta-bar">
            <span class="lesson-kicker">Lesson ${meta.num} of 05 · ${meta.minutes} min</span>
            <span class="lesson-pages">${meta.pages}</span>
          </div>
          <h2 tabindex="-1">${meta.title}</h2>
          ${builders[pageId]()}
          <div class="lesson-nav">
            <button type="button" class="btn-secondary" data-nav="${pageId === 0 ? -1 : pageId - 1}">← ${pageId === 0 ? 'Overview' : `Lesson 0${pageId}`}</button>
            <button type="button" class="btn-primary" data-complete="${pageId}">${nextLabel}</button>
          </div>
        </article>
      </div>
    `;

    if (pageId === 3) updateCalculator();
  }

  saveState();
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.querySelector('h1, h2')?.focus({ preventScroll: true });
}

/* --------------------------------------------------------------------------
   Delegated Events (All In-Page Interactions Update In Place)
   -------------------------------------------------------------------------- */
document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    openPage(Number(navBtn.dataset.nav));
    return;
  }

  const completeBtn = e.target.closest('[data-complete]');
  if (completeBtn) {
    const id = Number(completeBtn.dataset.complete);
    if (!state.done.includes(id)) state.done.push(id);
    openPage(id + 1);
    return;
  }

  const eraBtn = e.target.closest('[data-era]');
  if (eraBtn) {
    state.eraIdx = Number(eraBtn.dataset.era);
    document.querySelectorAll('[data-era]').forEach(btn => {
      const active = Number(btn.dataset.era) === state.eraIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const panel = document.getElementById('eraPanel');
    if (panel) panel.innerHTML = renderEraPanelHtml(state.eraIdx);
    return;
  }

  const simModeBtn = e.target.closest('[data-sim-mode]');
  if (simModeBtn) {
    state.simMode = simModeBtn.dataset.simMode;
    updateMotorSimInPlace(true);
    return;
  }

  const techFilterBtn = e.target.closest('[data-tech-filter]');
  if (techFilterBtn) {
    state.techFilter = techFilterBtn.dataset.techFilter;
    document.querySelectorAll('[data-tech-filter]').forEach(btn => {
      const active = btn.dataset.techFilter === state.techFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const grid = document.getElementById('techGrid');
    if (grid) grid.innerHTML = renderPillarCardsHtml(state.techFilter);
    return;
  }

  const hotspotBtn = e.target.closest('[data-hotspot-key]');
  if (hotspotBtn) {
    updateHotspotInPlace(hotspotBtn.dataset.hotspotKey, Number(hotspotBtn.dataset.hotspotIdx));
    return;
  }

  const pilotBtn = e.target.closest('[data-pilot]');
  if (pilotBtn) {
    state.pilotChoice = Number(pilotBtn.dataset.pilot);
    document.querySelectorAll('[data-pilot]').forEach(btn => {
      const idx = Number(btn.dataset.pilot);
      btn.classList.remove('is-correct', 'is-wrong');
      if (idx === state.pilotChoice) btn.classList.add(idx === 1 ? 'is-correct' : 'is-wrong');
    });
    const fb = document.getElementById('pilotFeedback');
    if (fb) fb.innerHTML = PILOT_OPTIONS[state.pilotChoice].feedback;
    return;
  }

  const quizChoiceBtn = e.target.closest('[data-quiz-choice]');
  if (quizChoiceBtn) {
    handleQuizAnswer(Number(quizChoiceBtn.dataset.quizChoice));
    return;
  }

  if (e.target.closest('#quizNextBtn')) {
    openPage(5);
    return;
  }

  if (e.target.closest('#retryQuizBtn')) {
    state.answers = [];
    openPage(5);
    return;
  }
});

document.addEventListener('toggle', (e) => {
  if (e.target.matches('details.fold')) {
    const summary = e.target.querySelector('summary');
    if (summary) summary.setAttribute('aria-expanded', String(e.target.open));
  }
}, true);

document.addEventListener('input', (e) => {
  if (e.target.id === 'heatSlider') {
    state.motorTemp = Number(e.target.value);
    updateMotorSimInPlace(false);
    return;
  }
  if (e.target.id === 'shiftSlider') {
    state.simShift = Number(e.target.value);
    updateMotorSimInPlace(false);
    return;
  }
  if (e.target.closest('#kpiCalc')) {
    updateCalculator();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadState();

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => openPage(-1));
  document.getElementById('jumpMenuBtn')?.addEventListener('click', () => toggleQuickNav());
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  openPage(-1);
});
