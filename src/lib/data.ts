export const profile = {
  name: 'Masab Hassan',
  title: 'Software Engineer · Product Builder · IT Leader',
  tagline: 'I build production software for businesses — and I am open to high-impact remote or onsite engineering roles',
  email: 'mmmasabhassan@gmail.com',
  phone: '+92 346 5689094',
  whatsapp: 'https://wa.me/923465689094',
  location: 'Islamabad, Pakistan',
  linkedIn: 'https://www.linkedin.com/in/masab-hassan-07240a351',
  linkedInServices: 'https://www.linkedin.com/services/page/595a353380154621b3/',
  github: 'https://github.com/mmmasabhassan-stack',
  cvPath: '/Profile.pdf',
  availabilityProjects: 'Accepting new client projects',
  availabilityJobs: 'Open to remote & onsite roles',
  about: `I am a software engineer who builds real business systems — not just demos. From airport e-auction and billing platforms to logistics automation for US trucking, I deliver production software that teams rely on every day.

I work in two modes: as a product builder for clients who need custom web apps, dashboards, and automation — and as an engineer seeking high-paying remote or onsite roles where I can ship at scale.

Educated at Capital University of Science & Technology (BS Software Engineering, 2020–2024, degree conferred July 18, 2025). Completed intensive on-site AI training at Corvit Networks Rawalpindi under NAVTTC (Prime Minister’s Youth Skills Development Program) — Python, Machine Learning, and Deep Learning — Grade A. Also certified by EC-Council (CHFI), Microsoft (Azure Administrator Associate, DevOps Engineer Expert, Azure AI), Stanford Online / DeepLearning.AI, and AWS.`,
  achievements: [
    'Senior Application Developer at Islamabad International Airport — automated the IT Section’s entire billing system',
    'Worked on a marketplace app with 10K+ downloads and e-commerce platforms',
    'Led IT & software for US logistics operations (Mile Makers LLC)',
    'Driving digital transformation at Techno Plastic (factory software, web & socials)',
    'NAVTTC AI Certificate — Corvit Rawalpindi (Grade A, on-site Sep–Dec 2025)',
    'EC-Council CHFI · Azure Administrator · DevOps Engineer Expert',
    'Microsoft Azure AI · Stanford ML · AWS AI certified',
    'BS Software Engineering — CUST Islamabad',
  ],
  recruiterFocus: [
    'Full-stack: Next.js, React, Node.js, TypeScript, Java, Python',
    'AI / ML: Machine Learning, Deep Learning, Azure AI',
    'Databases: PostgreSQL, Prisma',
    'Roles: Software Engineer, Full-Stack, AI-aware Engineer',
    'Work type: Remote, hybrid, or onsite (Islamabad / global)',
  ],
} as const

export const stats = [
  { label: 'Years Experience', value: 4, suffix: '+' },
  { label: 'Projects Delivered', value: 12, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Certifications', value: 9, suffix: '+' },
] as const

export const orbitTech = [
  'Next.js',
  'React',
  'Node.js',
  'TypeScript',
  'Java',
  'PostgreSQL',
  'Tailwind CSS',
  'Git',
  'Docker',
] as const

/** Headline skills from LinkedIn and this portfolio, shown as tags on the homepage. */
export const topSkills = [
  'Next.js',
  'React',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'Java',
  'Python',
  'PHP',
  'C#',
  'Flutter',
  'PostgreSQL',
  'Microsoft Azure',
  'DevOps',
  'Docker',
  'Linux',
  'Machine Learning',
  'Deep Learning',
  'Power BI',
  'Digital Forensics',
  'CRM & TMS',
] as const

export type SkillLevel = 'Advanced' | 'Intermediate' | 'Proficient'

export type Skill = {
  name: string
  description: string
  level: SkillLevel
  category: 'Frontend' | 'Backend' | 'Languages' | 'Database' | 'Cloud' | 'Tools' | 'AI / ML'
}

export const skills: Skill[] = [
  { name: 'Next.js', description: 'Full-stack web apps & dashboards', level: 'Advanced', category: 'Frontend' },
  { name: 'React', description: 'Interactive product UIs', level: 'Advanced', category: 'Frontend' },
  { name: 'TypeScript', description: 'Safer, maintainable codebases', level: 'Advanced', category: 'Languages' },
  { name: 'Tailwind CSS', description: 'Modern, responsive design systems', level: 'Advanced', category: 'Frontend' },
  { name: 'Node.js', description: 'APIs & backend services', level: 'Advanced', category: 'Backend' },
  { name: 'Java', description: 'Enterprise backend systems', level: 'Proficient', category: 'Languages' },
  { name: 'Python', description: 'AI, ML scripts & automation', level: 'Proficient', category: 'Languages' },
  { name: 'PostgreSQL', description: 'Reliable business data storage', level: 'Advanced', category: 'Database' },
  { name: 'Prisma', description: 'Type-safe database access', level: 'Advanced', category: 'Database' },
  { name: 'Docker', description: 'Consistent deploy environments', level: 'Intermediate', category: 'Tools' },
  { name: 'Git', description: 'Version control & collaboration', level: 'Advanced', category: 'Tools' },
  { name: 'Vercel', description: 'Fast production deployments', level: 'Advanced', category: 'Cloud' },
  { name: 'Firebase', description: 'Auth, realtime & hosting', level: 'Intermediate', category: 'Cloud' },
  { name: 'Azure AI', description: 'Cloud AI features in products', level: 'Proficient', category: 'AI / ML' },
  { name: 'Machine Learning', description: 'Models, training & evaluation', level: 'Proficient', category: 'AI / ML' },
  { name: 'Deep Learning', description: 'Neural nets & applied AI', level: 'Intermediate', category: 'AI / ML' },
]

export const skillCategories = [
  'Frontend',
  'Backend',
  'Languages',
  'Database',
  'Cloud',
  'Tools',
  'AI / ML',
] as const

export const services = [
  {
    title: 'Custom Web Applications',
    description:
      'Role-based portals, admin dashboards, and business platforms built with Next.js, TypeScript, and PostgreSQL.',
    icon: 'app' as const,
    deliverables: ['Auth & roles', 'Admin panels', 'Responsive UI', 'Deployment'],
  },
  {
    title: 'Mobile Apps — Android & iOS',
    description:
      'Android and iOS apps for your customers and teams, connected to your web platform and APIs. I have worked on a marketplace app with 10K+ downloads.',
    icon: 'app' as const,
    deliverables: ['Android', 'iOS', 'API integration', 'Store release'],
  },
  {
    title: 'Billing & Invoicing Systems',
    description:
      'Automate invoices, payments tracking, customer records, and reporting — like the airport billing platform I built.',
    icon: 'billing' as const,
    deliverables: ['Invoices', 'Reports', 'PDF exports', 'Payment status'],
  },
  {
    title: 'Auction & Marketplace Platforms',
    description:
      'Live bidding, lot management, bidder approval, and secure dashboards for digital auctions and sales.',
    icon: 'auction' as const,
    deliverables: ['Live auctions', 'Bidder flows', 'Lots & items', 'Reports'],
  },
  {
    title: 'CRM & Logistics Tools',
    description:
      'Internal tools for dispatch, load tracking, CRM workflows, and operations automation for logistics teams.',
    icon: 'logistics' as const,
    deliverables: ['CRM workflows', 'Dispatch tools', 'Load tracking', 'Integrations'],
  },
  {
    title: 'AI-Enhanced Features',
    description:
      'Smart search, document helpers, chat assistants, and predictive insights powered by Azure AI / ML.',
    icon: 'ai' as const,
    deliverables: ['Smart search', 'Assistants', 'Document AI', 'Analytics'],
  },
  {
    title: 'Maintenance & Support',
    description:
      'Ongoing feature work, bug fixes, performance tuning, and production support after launch.',
    icon: 'support' as const,
    deliverables: ['Bug fixes', 'New features', 'Monitoring', 'Handover docs'],
  },
] as const

export const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We clarify goals, users, scope, timeline, and budget so expectations are clear from day one.',
  },
  {
    step: '02',
    title: 'Design & Plan',
    description: 'Wireframes, tech stack, and milestones — you approve the plan before heavy build starts.',
  },
  {
    step: '03',
    title: 'Build & Iterate',
    description: 'I ship in milestones with demos, so you see progress and can give feedback early.',
  },
  {
    step: '04',
    title: 'Test & Deploy',
    description: 'QA, polish, secure deployment, and handover docs so your team can run the system.',
  },
  {
    step: '05',
    title: 'Support',
    description: 'Optional maintenance for fixes, improvements, and new features after go-live.',
  },
] as const

export const projects = [
  {
    title: 'Techno Plastic — Factory Automation & Digital Presence',
    client: 'Techno Plastic',
    problem:
      'The business needed stronger online presence and factory software to improve production visibility and day-to-day operations.',
    solution:
      'Leading digital transformation across business enhancement, a public website for online presence, social channels for brand projection, and factory software to increase production and keep operations running smoothly.',
    description:
      'Working with Techno Plastic on factory automation and digital presence — website, socials, and operations software that support production and smoother workflows.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Automation'],
    image: '/images/projects/techno-plastic.png',
    stats: { channels: '3+', systems: '1+', focus: 'Ops' },
    github: '#',
    demo: '#',
  },
  {
    title: 'Online E-Auction System',
    client: 'Islamabad International Airport',
    problem: 'Lost & found auctions needed a digital, secure workflow instead of manual processes.',
    solution:
      'Built a full e-auction platform for admins to create auctions, manage lots, approve bidders, run live auctions, and generate reports with role-based access.',
    description:
      'Designed and developed an Online E-Auction System for Islamabad International Airport to digitally manage lost & found item auctions. The platform allows administrators to create auctions, manage lots and items, approve bidders, conduct live auctions, and generate reports with a secure role-based dashboard.',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
    image: '/images/projects/e-auction.png',
    stats: { users: '500+', uptime: '99.9%', modules: '8' },
    github: '#',
    demo: '#',
  },
  {
    title: 'Billing Management System',
    client: 'IT Section – Islamabad International Airport',
    problem: 'ICT billing and invoicing were slow and hard to track across customers and services.',
    solution:
      'Delivered a billing system to automate invoices, manage customers and services, track payments, and generate reports with secure role-based access.',
    description:
      'Developed a Billing Management System to automate ICT service billing, manage customer records, generate invoices, track services, and simplify the complete billing workflow with role-based authentication and reporting.',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind', 'Prisma'],
    image: '/images/projects/billing-management.png',
    stats: { invoices: '2K+', orgs: '50+', reports: '12' },
    github: '#',
    demo: '#',
  },
  {
    title: 'Mile Makers LLC',
    client: 'US Trucking Operations',
    problem: 'US trucking operations needed better software, CRM, and logistics automation.',
    solution:
      'As IT Director, built and improved internal tools for CRM, dispatch, load management, and technology infrastructure.',
    description:
      'Worked as IT Director, developing internal software solutions, CRM improvements, logistics automation, dispatch workflows, load management tools, and technology infrastructure for US trucking operations.',
    technologies: ['CRM', 'TMS', 'SaaS', 'Node.js'],
    image: '/images/projects/mile-makers.png',
    stats: { loads: '10K+', teams: '5', systems: '6' },
    github: '#',
    demo: '#',
  },
] as const

/** Current role, shown near the top of the homepage. */
export const currentRole = {
  title: 'Senior Application Developer',
  org: 'Islamabad International Airport',
  since: 'Dec 2025',
  highlights: [
    {
      title: 'Billing system, fully automated',
      description:
        'Automated the IT Section’s entire billing system: invoices, customer records, service tracking and reports, with role-based access.',
      biggest: true,
    },
    {
      title: 'Auction event, digitised',
      description:
        'Took the airport’s lost-and-found auction event online: admins create auctions and lots, approve bidders and run live bidding.',
      biggest: false,
    },
    {
      title: 'Internal apps, better UI',
      description: 'Improved the UI of several internal applications used across the airport.',
      biggest: false,
    },
  ],
} as const

export const timeline = [
  {
    title: 'Senior Application Developer',
    org: 'NDS Technologies · On-site at Islamabad International Airport',
    period: 'Dec 2025 – Present',
    description:
      'Builds and improves the airport’s own software: digitised the lost-and-found auction event, improved the UI of several internal applications, and automated the IT Section’s entire billing system.',
    icon: 'airport' as const,
  },
  {
    title: 'Digital Transformation Lead',
    org: 'Techno Plastic',
    period: 'Oct 2026 – Present',
    description:
      'Driving business enhancement with a public website for online presence, social channels for brand projection, and factory software to increase production and ensure smooth operations.',
    icon: 'factory' as const,
  },
  {
    title: 'Director of Information Technology',
    org: "Mile Maker's LLC · Remote support to the US trucking industry · Hybrid",
    period: 'Apr 2026 – Present',
    description:
      'Leads IT strategy and infrastructure across departments: SaaS platforms, CRM for sales and client communication, and TMS for dispatch and load tracking. Integrates systems for LTL shipment planning and cost control, and automates workflows to cut manual work while keeping data secure.',
    icon: 'truck' as const,
  },
  {
    title: 'AI Development Training (On-site)',
    org: 'NAVTTC · Corvit Networks Pvt. Ltd. Rawalpindi',
    period: 'Sep 2025 – Dec 2025',
    description:
      'Intensive on-site training (Mon–Fri, 5PM–9PM) under the Prime Minister’s Youth Skills Development Program. Artificial Intelligence covering Machine Learning, Deep Learning & Communication — Grade A, certificate awarded Jan 21, 2026. Built strong foundations in Python and applied ML.',
    icon: 'ai' as const,
    proof: { image: '/certificates/navttc-ai-corvit.png', label: 'Certificate' },
  },
  {
    title: 'Project Intern — PK Data Analytics',
    org: 'Systems Limited',
    period: 'May 2025 – Jul 2025',
    description:
      'Worked with the PK Data Analytics team using modern methodologies, software development tools, and company processes. Also hosted Systems Limited Qawali Night 2025 — a standout culture & leadership moment.',
    icon: 'software' as const,
    proof: { image: '/certificates/systems-limited-letter.png', label: 'Internship letter' },
  },
  {
    title: 'Internship Trainee',
    org: 'Pakistan Airports Authority',
    period: 'Mar 2025 – Apr 2025',
    description:
      'Eight-week internship (Mar 3 – Apr 25, 2025) in the IT Section of Islamabad International Airport, with hands-on experience supporting the critical systems and applications behind airport operations.',
    icon: 'airport' as const,
    proof: { image: '/certificates/paa-internship-iiap.jpg', label: 'Internship certificate' },
  },
  {
    title: 'Sales Specialist · Floor Manager',
    org: 'Call Drives Tech',
    period: 'Oct 2020 – Jan 2025',
    description:
      'Started in sales, then ran the floor as Floor Manager from Jan 1, 2021 to Jan 23, 2025: led the team, maintained financial records and helped grow the business, all while completing a software engineering degree.',
    icon: 'leadership' as const,
    proof: { image: '/certificates/call-drives-tech-letter.jpg', label: 'Experience letter' },
  },
] as const

/** Degree details, as printed on the CUST degree. */
export const education = {
  degree: 'BS Software Engineering',
  school: 'Capital University of Science & Technology (CUST), Islamabad',
  period: '2020 – 2024',
  conferred: 'July 18, 2025',
  proof: { image: '/certificates/bsse-degree-cust.jpg', label: 'Degree' },
} as const

export const certifications = [
  {
    title: 'Computer Hacking Forensic Investigator (CHFI)',
    issuer: 'EC-Council',
    badge: 'CHFI',
    color: 'from-violet-600 to-amber-400',
    image: '/certificates/chfi-ec-council.png',
    file: '/certificates/chfi-ec-council.pdf',
    verifyUrl: null as string | null,
    meta: 'Cert #ECC7381045962 · Issued Oct 31, 2026 · Renewable Nov 1, 2027',
  },
  {
    title: 'Microsoft Certified: DevOps Engineer Expert',
    issuer: 'Microsoft',
    badge: 'DevOps',
    color: 'from-indigo-500 to-blue-400',
    image: '/certificates/devops-engineer-expert.png',
    file: '/certificates/devops-engineer-expert.pdf',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/MuhammadMasabHassanRajput-0536/CA73CD6653D88AB4?sharingId=1AE79EFD89176D0' as string | null,
    meta: 'Credential ID CA73CD6653D88AB4 · Earned Oct 21, 2026 · Expires Oct 22, 2027',
  },
  {
    title: 'Microsoft Certified: Azure Administrator Associate',
    issuer: 'Microsoft',
    badge: 'Azure',
    color: 'from-sky-500 to-blue-400',
    image: '/certificates/azure-administrator-associate.png',
    file: '/certificates/azure-administrator-associate.pdf',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/MuhammadMasabHassanRajput-0536/9F91C51E4799C26E?sharingId=1AE79EFD89176D0' as string | null,
    meta: 'Credential ID 9F91C51E4799C26E · Earned Oct 21, 2026 · Expires Oct 22, 2027',
  },
  {
    title: 'Artificial Intelligence (ML · DL · Communication)',
    issuer: 'NAVTTC · Corvit Networks Rawalpindi',
    badge: 'NAVTTC',
    color: 'from-emerald-500 to-green-400',
    image: '/certificates/navttc-ai-corvit.png',
    file: '/certificates/navttc-ai-corvit.pdf',
    verifyUrl: null as string | null,
    meta: 'Grade A · Sep 1 – Dec 30, 2025 · Awarded Jan 21, 2026 · Reg I-25-1083741',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    badge: 'Azure',
    color: 'from-blue-500 to-cyan-400',
    image: '/certificates/azure-ai-fundamentals.png',
    file: null as string | null,
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-gb/MuhammadMasabHassanRajput-0536/61A17056C1D2A79B?sharingId=1AE79EFD89176D0' as string | null,
    meta: 'Credential ID 61A17056C1D2A79B · Earned Dec 30, 2025',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI · Stanford Online · Coursera',
    badge: 'Stanford',
    color: 'from-red-500 to-rose-400',
    image: '/certificates/coursera-ml-stanford.png',
    file: null as string | null,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/GZ1QNTHLDVUX',
    meta: '3 courses · Verified Jul 21, 2025 · ID GZ1QNTHLDVUX',
  },
  {
    title: 'Fundamentals of Machine Learning and AI',
    issuer: 'AWS Training & Certification',
    badge: 'AWS',
    color: 'from-royal to-gold',
    image: '/certificates/aws-ml-ai.png',
    file: null as string | null,
    verifyUrl: 'https://skillbuilder.aws/learn/16ASDUHF86/fundamentals-of-machine-learning-and-artificial-intelligence/M7JZCTA94N' as string | null,
    meta: 'Completed Nov 24, 2025 · Valid until Nov 2035',
  },
  {
    title: 'Internship Completion — PK Data Analytics',
    issuer: 'Systems Limited',
    badge: 'Systems',
    color: 'from-teal-500 to-cyan-400',
    image: '/certificates/systems-limited-letter.png',
    file: null as string | null,
    verifyUrl: null as string | null,
    meta: 'May 19 – Jul 13, 2025 · Ref SL/PERS/Intern/34813',
  },
]

export const faq = [
  {
    q: 'Do you take freelance projects and full-time jobs?',
    a: 'Yes. I accept client software projects and I am also open to high-impact remote or onsite engineering roles.',
  },
  {
    q: 'What kind of projects do you build?',
    a: 'Custom web apps, billing systems, auction platforms, CRM/logistics tools, dashboards, and AI-enhanced features — primarily with Next.js, Node.js, TypeScript, and PostgreSQL.',
  },
  {
    q: 'How does a project start?',
    a: 'You share goals and constraints → I propose scope and timeline → we agree on milestones and deposit → I build and demo in stages → final handover and optional support.',
  },
  {
    q: 'Can you work with international clients or remote employers?',
    a: 'Yes. I already support US trucking operations remotely and can collaborate across time zones.',
  },
  {
    q: 'Are your credentials verified?',
    a: 'Yes — CUST degree, EC-Council CHFI, Microsoft Azure Administrator Associate & DevOps Engineer Expert, NAVTTC AI certificate from Corvit Rawalpindi (Grade A, on-site Python/ML/DL, Sep–Dec 2025), Microsoft Azure AI, Coursera/Stanford ML (online verify), AWS ML & AI, plus internship and experience letters from Systems Limited, Pakistan Airports Authority and Call Drives Tech.',
  },
] as const

export const personalLife = {
  headline: 'Life Beyond the Code',
  intro:
    'I am a fun-loving, confident person who socializes easily in new environments and brings positive energy into every room. From university stages to corporate nights — I show up, connect people, and make the vibe better.',
  traits: [
    'Fun-loving & confident',
    'Easy to socialize with',
    'Positive energy in the room',
    'Natural networker',
    'Event & culture builder',
    'Always ready to travel',
  ],
  stories: [
    {
      title: 'Host — Qawali Night 2025',
      place: 'Systems Limited',
      description:
        'During my internship at Systems Limited I got the opportunity to host Qawali Night 2025 — a highlight experience that combined stage confidence, crowd energy, and corporate culture.',
      images: ['/images/life/qawali-host.png', '/images/life/qawali-stage.png'],
    },
  ],
  highlights: [
    {
      title: 'Event Host · School to Corporate',
      description:
        'I host events: school, college and university stages, and now corporate events too. I hosted Systems Limited’s Qawali Night 2025, and I have been on management committees for car shows, dog shows and university trips.',
      icon: 'events' as const,
    },
    {
      title: 'Bikes · Honda CB150F (2026)',
      description:
        'Bikes are my passion. I ride a 2026 Honda CB150F and can reach anywhere in Islamabad for jobs, meetings and client visits. New places and new people always excite me — networking is my thing.',
      icon: 'travel' as const,
      image: '/images/life/bike.png',
    },
    {
      title: 'Cane Corso Breeder',
      description:
        'Royal-breed dogs have long been my passion. I breed Cane Corsos and imported them into Pakistan myself. I also keep hens and maintain a garden at home — hands-on hobbies that keep me grounded and responsible.',
      icon: 'pets' as const,
      image: '/images/life/cane-corso.png',
    },
  ],
} as const

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certs' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
] as const

export const inquiryTypes = [
  { value: 'project', label: 'Software Project / Client Work' },
  { value: 'job', label: 'Job Opportunity (Remote / Onsite)' },
  { value: 'other', label: 'Other Inquiry' },
] as const

export const codeToType = `const developer = {
  name: "Masab Hassan",
  role: "Software Engineer",
  offers: ["Client projects", "Remote roles"],
    skills: [
    "Next.js",
    "Node.js",
    "Python",
    "TypeScript",
    "Machine Learning"
  ],
  passion: "Building scalable software",
  location: "Islamabad, Pakistan"
}`
