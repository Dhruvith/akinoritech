export const BRAND = {
  name: 'Akinori Technologies',
  shortName: 'AKINORITECH',
  tagline: 'Empowering Innovation. Accelerating Transformation.',
  pillars: ['People', 'Strategy', 'Solutions', 'A Brighter Tomorrow'],
  pillarsLine: 'People | Strategy | Solutions | A Brighter Tomorrow',
  address: '784 Summer Palm Ct, Sanford, Florida, 32771',
  addressUpper: '784 SUMMER PALM CT, SANFORD FLORIDA, 32771',
  phone: '+1 469 999 6855',
  phoneHref: 'tel:+14699996855',
  email: 'hr@akinoritech.com',
  emailHref: 'mailto:hr@akinoritech.com',
  copyright: 'Copyright © 2026 AKINORITECH',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=784+Summer+Palm+Ct,+Sanford,+FL+32771',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=784%20SUMMER%20PALM%20CT%2C%20SANFORD%20FLORIDA%2C%2032771&t=m&z=14&output=embed&iwloc=near',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Who We Are', to: '/about' },
  { label: 'What We Do', to: '/services' },
  { label: 'Careers', to: '/careers' },
];

export const HOME_CONTENT = {
  heroIntro:
    'At Akinori Technologies, we help organizations transform challenges into opportunities through innovative technology, strategic consulting, and intelligent solutions. By combining deep industry expertise with modern cloud, AI, data, and automation capabilities, we enable businesses to accelerate growth, improve operational efficiency, and create lasting competitive advantage.',
  heroSecondary:
    'Whether it’s a financial institution modernizing customer experiences, a healthcare provider enhancing patient outcomes, or a manufacturer optimizing operations through digital innovation, we deliver practical solutions that generate measurable results. Our collaborative approach, technical excellence, and commitment to client success ensure that every engagement creates value today while building resilience for tomorrow.',
  heroStatement:
    'At Akinori, we don’t just implement technology. We help businesses reimagine what’s possible.',
  partnerTitle: 'Your Partner in Technology, Innovation & Growth',
  partnerParagraphs: [
    'Akinori Technologies is a U.S.-based IT consulting and professional services company focused on helping organizations transform business challenges into opportunities through technology.',
    'We combine strategic thinking, industry knowledge, and technical expertise to deliver practical, scalable, and future-ready solutions.',
    'From technology advisory and enterprise applications to digital transformation and specialized consulting services, we support organizations in modernizing their operations, optimizing business processes, and achieving long-term success.',
  ],
  solutionsHeading: 'Technology Solutions That Drive Business Forward',
  solutionsSubheading:
    'We provide comprehensive technology consulting and professional services designed to help businesses innovate, modernize, and grow.',
  industriesHeading: 'Industry Expertise. Technology Innovation. Business Impact.',
  industriesSubheading:
    'Every industry faces unique challenges. At Akinori Technologies, we focus on understanding industry-specific requirements and delivering technology solutions that support innovation, operational excellence, and business growth.',
  industriesClosing:
    'Our industry-focused approach enables us to align technology capabilities with real-world business needs.',
};

export interface CoreSolution {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: 'compass' | 'sparkles' | 'layers' | 'cpu' | 'gitBranch' | 'users';
  capabilities: string[];
}

export const CORE_SOLUTIONS: CoreSolution[] = [
  {
    id: 'it-consulting-advisory',
    index: '01',
    title: 'IT Consulting & Advisory',
    shortTitle: 'Consulting & Advisory',
    description:
      'Helping organizations align technology strategies with business objectives through expert advisory, architecture, and technology planning.',
    icon: 'compass',
    capabilities: ['Strategic Advisory', 'Enterprise Architecture', 'Technology Planning'],
  },
  {
    id: 'digital-transformation',
    index: '02',
    title: 'Digital Transformation',
    shortTitle: 'Digital Transformation',
    description:
      'Enabling businesses to modernize processes, embrace emerging technologies, and improve operational efficiency.',
    icon: 'sparkles',
    capabilities: ['Process Modernization', 'Cloud, AI & Automation', 'Operational Efficiency'],
  },
  {
    id: 'enterprise-applications',
    index: '03',
    title: 'Enterprise Applications',
    shortTitle: 'Enterprise Apps',
    description:
      'Supporting enterprise application strategy, implementation, optimization, and modernization to improve business performance.',
    icon: 'layers',
    capabilities: ['Strategy & Implementation', 'Optimization', 'Modernization'],
  },
  {
    id: 'plm',
    index: '04',
    title: 'Product Lifecycle Management (PLM)',
    shortTitle: 'PLM Consulting',
    description:
      'Delivering specialized consulting solutions to streamline product development, improve engineering collaboration, and optimize product lifecycle processes.',
    icon: 'cpu',
    capabilities: ['Engineering Collaboration', 'Lifecycle Optimization', 'Enterprise PLM'],
  },
  {
    id: 'systems-integration',
    index: '05',
    title: 'Systems Integration',
    shortTitle: 'Systems Integration',
    description:
      'Connecting enterprise platforms, applications, and business processes to enable seamless data exchange and operational efficiency.',
    icon: 'gitBranch',
    capabilities: ['Platform Connectivity', 'Seamless Data Exchange', 'Process Alignment'],
  },
  {
    id: 'it-professional-services',
    index: '06',
    title: 'IT Professional Services',
    shortTitle: 'Professional Services',
    description:
      'Providing access to skilled technology professionals and consulting expertise to support evolving business and project requirements.',
    icon: 'users',
    capabilities: ['Specialized Talent', 'Consulting Expertise', 'Flexible Delivery'],
  },
];

export interface TransformationService {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  imageKey: 'restructuring' | 'ai' | 'modernization';
}

export const SERVICES_CONTENT = {
  heading: 'How We Enhance Customer Experience Through Digital Transformation Services',
  intro:
    'Akinori Technologies is a digital transformation company specializing in strategic and tactical consulting services, professional development and executive coaching.',
};

export const TRANSFORMATION_SERVICES: TransformationService[] = [
  {
    id: 'business-restructuring',
    index: '01',
    eyebrow: 'Strategic Alignment',
    title: 'Business Restructuring Services',
    description:
      'Inconsistency between technology and essential business processes is the most typical obstacle faced by all industries. Now, "Business Restructuring" is vital, as it assists businesses in modernising and making their business processes and critical infrastructure more responsive than ever before!',
    highlights: [
      'Aligning technology with essential business processes',
      'Modernising critical enterprise infrastructure',
      'Building agile, responsive operating models',
    ],
    imageKey: 'restructuring',
  },
  {
    id: 'ai-robotics',
    index: '02',
    eyebrow: 'Intelligent Automation',
    title: 'AI & Robotics',
    description:
      'By incorporating clever artificial intelligence systems and automating processes, we expedite your digital business transformation journey and help your organisation scale. We assist you in drastically reducing time spent on monotonous tasks, developing new capabilities, gaining fresh insights, and increasing overall productivity.',
    highlights: [
      'Intelligent AI systems and process automation',
      'Drastically reducing repetitive manual workloads',
      'New capabilities, fresh insights, and higher productivity',
    ],
    imageKey: 'ai',
  },
  {
    id: 'legacy-modernization',
    index: '03',
    eyebrow: 'Future-Ready Platforms',
    title: 'Legacy Modernization',
    description:
      'One of the greatest problems firms face today is ensuring that their business processes are prepared for the future. Our comprehensive legacy modernization services enable you to re-engineer business processes, replace obsolete systems, troubleshoot issues in real-time, and increase operational efficiency to increase ROI.',
    highlights: [
      'Re-engineering business processes for the future',
      'Replacing obsolete systems with modern architecture',
      'Real-time troubleshooting and stronger ROI',
    ],
    imageKey: 'modernization',
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  description: string;
  focus: string[];
  imageKey: 'automotive' | 'manufacturing' | 'medical' | 'hightech' | 'telecom';
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'automotive',
    index: '01',
    name: 'Automotive',
    description: 'Engineering transformation, product development, and enterprise systems.',
    focus: ['Engineering Transformation', 'Product Development', 'Enterprise Systems'],
    imageKey: 'automotive',
  },
  {
    id: 'manufacturing',
    index: '02',
    name: 'Manufacturing',
    description: 'Process optimization, digital modernization, and enterprise integration.',
    focus: ['Process Optimization', 'Digital Modernization', 'Enterprise Integration'],
    imageKey: 'manufacturing',
  },
  {
    id: 'medical-devices',
    index: '03',
    name: 'Medical Devices',
    description: 'Product lifecycle processes, technology modernization, and data management.',
    focus: ['Product Lifecycle Processes', 'Technology Modernization', 'Data Management'],
    imageKey: 'medical',
  },
  {
    id: 'high-technology',
    index: '04',
    name: 'High Technology',
    description: 'Product innovation, enterprise solutions, and digital transformation.',
    focus: ['Product Innovation', 'Enterprise Solutions', 'Digital Transformation'],
    imageKey: 'hightech',
  },
  {
    id: 'telecommunications',
    index: '05',
    name: 'Telecommunications & Networking',
    description: 'Enterprise technology solutions, systems integration, and process improvement.',
    focus: ['Enterprise Technology Solutions', 'Systems Integration', 'Process Improvement'],
    imageKey: 'telecom',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'Who We Are',
  heading: 'Empowering Businesses Through Technology and Innovation',
  paragraphs: [
    'Akinori Technologies is a U.S.-based IT consulting and professional services company dedicated to helping organizations navigate complex business challenges through innovative technology solutions and strategic expertise.',
    'We specialize in delivering end-to-end consulting services across enterprise technology, digital transformation, Product Lifecycle Management (PLM), enterprise applications, systems integration, and IT professional services.',
    'Our approach combines deep industry knowledge, technical expertise, and a customer-centric mindset to develop practical, scalable, and future-ready solutions that drive operational efficiency, accelerate innovation, and create measurable business value.',
    'At Akinori Technologies, we believe successful transformation begins with the right people, a clear strategy, and effective solutions. We work collaboratively with our clients to understand their unique challenges, align technology with business objectives, and deliver solutions that support sustainable growth.',
    'Serving industries including automotive, manufacturing, medical devices, telecommunications, and high technology, we are committed to building long-term partnerships founded on trust, integrity, quality, and excellence.',
  ],
  missionHighlight:
    'Our mission is simple: To connect people, strategy, and technology to create a brighter tomorrow.',
  vision:
    'To become a trusted technology consulting partner, empowering organizations to innovate, transform, and achieve sustainable growth through intelligent and future-ready solutions.',
  mission:
    'To deliver innovative, reliable, and value-driven technology consulting and professional services that help businesses overcome challenges, optimize operations, and achieve their strategic objectives.',
  coreValues: [
    {
      index: '01',
      title: 'Integrity',
      description: 'Building trust through transparency, honesty, and accountability.',
      icon: 'shieldCheck' as const,
    },
    {
      index: '02',
      title: 'Customer Success',
      description: 'Putting our clients’ goals and business outcomes at the center of everything we do.',
      icon: 'target' as const,
    },
    {
      index: '03',
      title: 'Innovation',
      description: 'Embracing emerging technologies and creative thinking to solve complex challenges.',
      icon: 'lightbulb' as const,
    },
    {
      index: '04',
      title: 'Excellence',
      description: 'Delivering high-quality solutions through expertise, commitment, and continuous improvement.',
      icon: 'award' as const,
    },
    {
      index: '05',
      title: 'Collaboration',
      description: 'Bringing together talented people, diverse perspectives, and shared expertise to achieve meaningful results.',
      icon: 'handshake' as const,
    },
    {
      index: '06',
      title: 'Agility',
      description: 'Adapting to evolving business needs with flexibility, responsiveness, and forward-thinking solutions.',
      icon: 'zap' as const,
    },
  ],
  whyHeading: 'Why Akinori Technologies?',
  whySubheading: 'The Right People. The Right Strategy. The Right Solutions.',
  whyParagraphs: [
    'We bring together experienced technology professionals, industry expertise, and a results-oriented approach to help organizations turn business challenges into opportunities.',
    'Whether you are modernizing enterprise systems, accelerating digital transformation, optimizing business processes, or expanding your technology capabilities, Akinori Technologies is committed to supporting your journey.',
  ],
  whyClosing: 'Let’s Build a Brighter Tomorrow, Together.',
};

export const CAREERS_CONTENT = {
  heading: 'Build your future with Akinori Technologies',
  subheading: 'Explore Opportunities. Unlock Potential. Shape Tomorrow.',
  paragraphs: [
    'At Akinori Technologies, we bring talented professionals and exciting opportunities together. Whether you’re an experienced IT consultant, a technology specialist, or an aspiring professional, we provide opportunities to grow, innovate, and contribute to meaningful business transformation.',
    'Our focus on people, collaboration, and technology creates an environment where talent thrives and careers move forward.',
  ],
  closing: 'Discover new possibilities. Advance your career. Build a brighter tomorrow with Akinori Technologies.',
};

export const OPEN_ROLES = [
  {
    id: 'plm-engineer-practice-lead',
    title: 'PLM Engineer',
    subtitle: 'Part-Time PLM Practice Lead',
    location: 'USA | Remote / Hybrid',
    experience: '15+ Years',
    employmentType: 'Part-Time / Contract',
    compensation: '$70 per hour',
    applyUrl:
      'https://www.accenture.com/us-en/careers/jobdetails?id=R00352552_en&utm_campaign=google_jobs_apply&utm_source=google_jobs_apply&utm_medium=organic',
    overview:
      'Akinori Technologies is seeking an experienced Part-Time PLM Practice Lead to establish, lead, and grow our Product Lifecycle Management (PLM) consulting practice. The ideal candidate will bring strong technical expertise, strategic leadership, business development capabilities, and experience delivering enterprise PLM transformation programs.',
    responsibilities: [
      'Define and execute the PLM practice strategy and growth roadmap.',
      'Drive business development, client acquisition, and strategic partnerships.',
      'Lead PLM consulting, solution architecture, and digital transformation initiatives.',
      'Build and mentor a network of PLM consultants and technical specialists.',
      'Oversee client engagements, project delivery, and practice growth.',
    ],
    qualifications: [
      '15+ years of experience in PLM consulting, architecture, and implementation.',
      'Expertise in Siemens Teamcenter, PTC Windchill, Dassault Systèmes ENOVIA, Oracle Agile PLM, or SAP PLM.',
      'Proven experience in business development, practice leadership, and enterprise PLM solutions.',
      'Strong leadership, communication, and client relationship management skills.',
    ],
    platforms: [
      'Siemens Teamcenter',
      'PTC Windchill',
      'Dassault Systèmes ENOVIA',
      'Oracle Agile PLM',
      'SAP PLM',
    ],
    whyJoin:
      'Join Akinori Technologies in a flexible, part-time leadership role where you can leverage your expertise, build strategic client relationships, and play a key role in growing our PLM consulting practice.',
  },
];

export const MANIFESTO_SENTENCES = [
  'Whether it’s a financial institution modernizing customer experiences, a healthcare provider enhancing patient outcomes, or a manufacturer optimizing operations through digital innovation, we deliver practical solutions that generate measurable results.',
  'Our collaborative approach, technical excellence, and commitment to client success ensure that every engagement creates value today while building resilience for tomorrow.',
  'At Akinori, we don’t just implement technology.',
  'We help businesses reimagine what’s possible.',
];

// Real focus sectors & PLM platforms referenced on akinoritech.com
export const MARQUEE_ITEMS = [
  'Automotive',
  'Manufacturing',
  'Medical Devices',
  'High Technology',
  'Telecommunications & Networking',
  'Siemens Teamcenter',
  'PTC Windchill',
  'Dassault Systèmes ENOVIA',
  'Oracle Agile PLM',
  'SAP PLM',
];

// Process steps derived strictly from akinoritech.com's stated consulting approach.
export const PROCESS_STEPS = [
  {
    title: 'Align Strategy & Business Goals',
    detail: 'Advisory',
    text: 'We work collaboratively with your organization to understand unique operational challenges and align technology strategy, architecture, and planning with business objectives.',
  },
  {
    title: 'Modernize Processes & Operations',
    detail: 'Transformation',
    text: 'By combining industry expertise with modern cloud, AI, data, and automation capabilities, we help modernize essential processes and strengthen operational efficiency.',
  },
  {
    title: 'Connect Platforms & Engineering',
    detail: 'Integration',
    text: 'From enterprise applications and Product Lifecycle Management (PLM) to systems integration, we connect platforms and engineering workflows for dependable data exchange.',
  },
  {
    title: 'Deliver Lasting Resilience',
    detail: 'Partnership',
    text: 'Every engagement is grounded in trust, integrity, quality, and excellence—creating practical value today while building resilience for long-term growth.',
  },
];

// Unified real capability rows powering the xevrion/ui-lab DataTable
export const CAPABILITY_ROWS = [
  {
    id: 'it-consulting-advisory',
    index: '01',
    name: 'IT Consulting & Advisory',
    track: 'Core Solution' as const,
    focus: 'Advisory & Architecture',
    primaryOutcome: 'Strategy alignment',
    summary:
      'Helping organizations align technology strategies with business objectives through expert advisory, architecture, and technology planning.',
    anchor: 'it-consulting-advisory',
  },
  {
    id: 'digital-transformation',
    index: '02',
    name: 'Digital Transformation',
    track: 'Core Solution' as const,
    focus: 'Process Modernization',
    primaryOutcome: 'Operational efficiency',
    summary:
      'Enabling businesses to modernize processes, embrace emerging technologies, and improve operational efficiency.',
    anchor: 'digital-transformation',
  },
  {
    id: 'enterprise-applications',
    index: '03',
    name: 'Enterprise Applications',
    track: 'Core Solution' as const,
    focus: 'Platform Strategy',
    primaryOutcome: 'Business performance',
    summary:
      'Supporting enterprise application strategy, implementation, optimization, and modernization to improve business performance.',
    anchor: 'enterprise-applications',
  },
  {
    id: 'plm',
    index: '04',
    name: 'Product Lifecycle Management (PLM)',
    track: 'Core Solution' as const,
    focus: 'Engineering Systems',
    primaryOutcome: 'Lifecycle optimization',
    summary:
      'Delivering specialized consulting solutions to streamline product development, improve engineering collaboration, and optimize product lifecycle processes.',
    anchor: 'plm',
  },
  {
    id: 'systems-integration',
    index: '05',
    name: 'Systems Integration',
    track: 'Core Solution' as const,
    focus: 'Platform Connectivity',
    primaryOutcome: 'Seamless data exchange',
    summary:
      'Connecting enterprise platforms, applications, and business processes to enable seamless data exchange and operational efficiency.',
    anchor: 'systems-integration',
  },
  {
    id: 'it-professional-services',
    index: '06',
    name: 'IT Professional Services',
    track: 'Core Solution' as const,
    focus: 'Consulting Talent',
    primaryOutcome: 'Project delivery',
    summary:
      'Providing access to skilled technology professionals and consulting expertise to support evolving business and project requirements.',
    anchor: 'it-professional-services',
  },
  {
    id: 'business-restructuring',
    index: '07',
    name: 'Business Restructuring Services',
    track: 'Transformation Practice' as const,
    focus: 'Infrastructure Alignment',
    primaryOutcome: 'Responsive operations',
    summary:
      'Modernising business processes and critical infrastructure so technology and essential operations move in lockstep.',
    anchor: 'business-restructuring',
  },
  {
    id: 'ai-robotics',
    index: '08',
    name: 'AI & Robotics',
    track: 'Transformation Practice' as const,
    focus: 'Intelligent Automation',
    primaryOutcome: 'Higher productivity',
    summary:
      'Incorporating clever artificial intelligence systems and process automation to reduce monotonous tasks and scale capabilities.',
    anchor: 'ai-robotics',
  },
  {
    id: 'legacy-modernization',
    index: '09',
    name: 'Legacy Modernization',
    track: 'Transformation Practice' as const,
    focus: 'Re-engineering Systems',
    primaryOutcome: 'Stronger ROI',
    summary:
      'Re-engineering business processes, replacing obsolete systems, troubleshooting in real-time, and increasing operational efficiency.',
    anchor: 'legacy-modernization',
  },
];

