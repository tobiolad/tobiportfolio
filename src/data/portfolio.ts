export type ProjectCategory =
  | 'Data Analytics & Business Intelligence'
  | 'Product Analytics & Experimentation'
  | 'AI & Intelligent Automation'
  | 'Data Engineering'
  | 'Software & Product Development'
  | 'Enterprise Transformation';
export type PublicationType = 'Article' | 'Profile' | 'Feature' | 'Recognition' | 'Video';

export interface Profile {
  name: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  x: string;
  headline: string;
  tagline: string;
  intro: string;
  /** Third-person summary for entity recognition (search/AI systems, not just human readers). */
  bio: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface CurrentWorkItem {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface ProgramLogo {
  name: string;
  /** Path to the program's real logo; omitted falls back to a plain text chip rather than a placeholder. */
  logo?: string;
  href?: string;
  /** True when the logo's own artwork (e.g. white text) only reads on a dark chip background. */
  dark?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
}

export interface FounderPrograms {
  summary: string;
  programs: ProgramLogo[];
}

export interface ProjectCaseStudy {
  context: string;
  problem: string;
  contribution: string;
  approach: string;
  outcome: string;
}

export interface Project {
  collection: string;
  title: string;
  category: ProjectCategory;
  blurb: string;
  image?: string;
  /** Square logo mark shown instead of the initials placeholder (e.g. for a company/product card). */
  logo?: string;
  /** Omitted when there's no public link for the work (e.g. internal employer projects); the card then has no "View project" link. */
  href?: string;
  tags: string[];
  /** Short label shown on the card, e.g. "Active Venture" or "Past Venture". */
  badge?: string;
  /** Full Context/Problem/Contribution/Approach/Outcome breakdown, shown only for significant projects. */
  caseStudy?: ProjectCaseStudy;
}

export interface Publication {
  type: PublicationType;
  title: string;
  source: string;
  date?: string;
  blurb: string;
  href: string;
  thumbnail?: string;
}

export interface NewsletterEdition {
  title: string;
  date: string;
  href?: string;
}

export interface Newsletter {
  title: string;
  description: string;
  cover: string;
  href: string;
  linkLabel: string;
  editions: NewsletterEdition[];
}

export interface CapabilityGroup {
  label: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  year: string;
  location: string;
}

export type RecommendationCategory = 'Managers & Senior Colleagues' | 'Teammates' | 'Educators & Mentors' | 'Clients & Collaborators';

export interface Recommendation {
  name: string;
  title: string;
  relationship: string;
  category: RecommendationCategory;
  date: string;
  quote: string;
  photo: string;
  /** True when the source screenshot cut the quote off mid-sentence and the full text could not be recovered. */
  isExcerpt?: boolean;
  /** True for the curated homepage selection. */
  featured?: boolean;
}

export const profile: Profile = {
  name: 'Tobi Oladimeji',
  location: 'Waterloo, Ontario, Canada',
  email: 'tobi@datafellowsai.com',
  linkedin: 'https://www.linkedin.com/in/tobioladimeji/',
  github: 'https://github.com/tobiolad',
  x: 'https://x.com/tobioladimeji_',
  headline: 'Data. AI. Product.',
  tagline: 'Exploring how technology solves real problems.',
  intro: 'I’m a Forward Deployed Product Manager at Conscia and a data, AI and product professional with experience across enterprise analytics, business intelligence, data engineering, applied AI, software product development and digital transformation. My experience spans PwC, ESGTree, Granted Technologies, AgroMall and Cohere, alongside independent product development and growing Data Fellows, a global, community-led technology initiative. I’m interested in how technology can solve real-world problems, improve decisions and create better products and systems. Based in Waterloo, Ontario, Canada.',
  bio: 'Tobi Oladimeji is a Forward Deployed Product Manager at Conscia and a data, AI and product professional with experience in enterprise analytics, business intelligence, data engineering, applied AI, software product development, and digital transformation. His experience spans PwC, ESGTree, Granted Technologies, AgroMall, and Cohere, alongside independent product development and growing Data Fellows, a global, community-led technology initiative connecting 1,600+ professionals across 33+ countries. He previously worked on Inscend, a Shopify-connected commerce product initiative that concluded in November 2026.',
};

/** Companies referenced in Tobi's professional experience, shown as a homepage reference strip, not as Data Fellows customers or partners. */
export const experienceLogos: ProgramLogo[] = [
  { name: 'Conscia', logo: '/images/experience-logos/conscia.png' },
  { name: 'PwC', logo: '/images/experience-logos/pwc.svg' },
  { name: 'Cohere', logo: '/images/experience-logos/cohere.svg' },
  { name: 'ESGTree', logo: '/images/experience-logos/esgtree.svg' },
  { name: 'Granted', logo: '/images/experience-logos/granted.png' },
  { name: 'AgroMall', logo: '/images/experience-logos/agromall.png' },
];

export const metrics: Metric[] = [
  { value: '5+', label: 'years across data & analytics' },
  { value: '1,600+', label: 'Data Fellows community members' },
  { value: '33+', label: 'countries reached' },
  { value: '30+', label: 'Python scripts delivered at PwC' },
  { value: '98%', label: 'data accuracy on enterprise migration' },
];

export const currentWork: CurrentWorkItem[] = [
  {
    eyebrow: 'Current role',
    title: 'Forward Deployed Product Manager at Conscia',
    description: 'Working across customer discovery, product management and enterprise technology, with a focus on data infrastructure and AI enablement.',
    href: '#experience',
    linkLabel: 'View experience',
  },
  {
    eyebrow: 'Alongside that',
    title: 'Data Fellows',
    description: 'Data Fellows is a global, community-led technology initiative connecting 1,600+ professionals across 33+ countries. Through practical learning, mentorship, product development and technical collaboration, we bring people together to build technology and solve real-world problems across software, data and AI.',
    href: 'https://datafellowsai.com/',
    linkLabel: 'Visit datafellowsai.com',
  },
];

export const experience: ExperienceItem[] = [
  {
    company: 'Conscia',
    role: 'Forward Deployed Product Manager',
    period: 'Nov 2026 – Present · Full-time',
    summary: 'Focused on understanding customer needs, translating business requirements into product and technical solutions, and collaborating with customers and engineering teams to support the adoption of enterprise data and AI technology.',
    tags: ['Product Management', 'AI', 'Enterprise Software', 'Data Architecture', 'Solutions Engineering'],
  },
  {
    company: 'Cohere',
    role: 'AI Data Trainer (Independent Contractor)',
    period: 'Oct 2026 – Present',
    summary: 'Supporting AI model evaluation and data quality through structured response ranking, annotation, quality assessment, error identification and evaluation feedback across English and multimodal tasks.',
    tags: ['Data Annotation', 'AI Evaluation', 'Quality'],
  },
  {
    company: 'Data Fellows',
    role: 'Product & Community Builder',
    period: 'August 2022 – Present',
    summary: 'Founded and grew Data Fellows into a global, community-led technology initiative connecting 1,600+ professionals across 33+ countries. Our focus spans practical learning, mentorship, product development, technical collaboration and community-driven innovation across software, data and AI. We bring people together to learn, build technology and solve real-world problems.',
    tags: ['Community Building', 'Product Development', 'Software, Data & AI'],
  },
  {
    company: 'Inscend',
    role: 'Product Manager, AI Commerce',
    period: 'Nov 2025 – Nov 2026 · Concluded',
    summary: 'Worked on an AI-powered, Shopify-connected B2B commerce product for ecommerce merchants. Led product discovery, engineering coordination and merchant pilots, engaged 50+ founders, built a merchant-focused audience of 3,000+ through a newsletter and articles shared with 19,000+ followers. Supported early paying customers and helped establish a development and referral agreement with SHOPLINE intended to support access to more than 600,000 merchants. Finalist at SAAS NORTH AI PitchFest and OBSIDI BFUTR 2026.',
    tags: ['Product Discovery', 'Ecommerce Technology', 'Team Leadership'],
  },
  {
    company: 'Granted Technologies Inc.',
    role: 'Strategic Advisor (Head of Data Ops)',
    period: 'Oct 2025 – Aug 2026 · Contract, part-time',
    summary: 'Advised on data strategy, operational systems, workflow design, data quality and automation for grant discovery, extraction and reporting, supporting large-scale grant intelligence.',
    tags: ['Data Strategy', 'Automation', 'Grant Intelligence'],
  },
  {
    company: 'Venture Learning Collective',
    role: 'Program & Community Builder',
    period: 'Feb 2026 – Jul 2026 · Concluded',
    summary: 'Helped establish Venture Learning Collective to support entrepreneurship education and funding readiness. Secured a C$2,800 micro-grant through Weston Frontlines and delivered the Youth Funding Readiness Lab with GRANTED. The program ran May 27 to June 25, 2026, with six virtual sessions and a final showcase, serving a core cohort of 10 participants, eight of whom remained active throughout. Final reporting took place in July 2026.',
    tags: ['Founder Education', 'Funding Readiness', 'Community'],
  },
  {
    company: 'ESGTree',
    role: 'Data Analyst & Machine Learning Engineer',
    period: 'Feb 2024 – Sep 2024',
    summary: 'Built Power BI reporting, supported SQL/Python workflows, and developed LLM-based document extraction that reduced manual data input by approximately 30%.',
    tags: ['Power BI', 'Python', 'SQL', 'LLMs'],
  },
  {
    company: 'PwC',
    role: 'Data Analyst',
    period: 'Sep 2022 – Nov 2023',
    summary: 'Supported a Dynamics AX to Dynamics 365 F&O transformation, led mapping sessions, built Python validation scripts, and delivered reporting.',
    tags: ['Data Migration', 'Python', 'SQL', 'Power BI'],
  },
  {
    company: 'Rollback Ally',
    role: 'Lead Data Analyst',
    period: 'Feb 2023 – Sep 2023',
    summary: 'Led data analysis and reporting work at Rollback Ally.',
    tags: ['Data Analysis', 'Reporting'],
  },
  {
    company: 'Metridash',
    role: 'Business Intelligence Analyst',
    period: 'Jan 2023 – May 2023',
    summary: 'Business intelligence and reporting work at Metridash.',
    tags: ['Business Intelligence', 'Reporting'],
  },
  {
    company: 'Analytic Company GmbH',
    role: 'Data Analyst',
    period: 'May 2022 – Nov 2022',
    summary: 'Data analysis work at Analytic Company GmbH.',
    tags: ['Data Analysis'],
  },
  {
    company: 'Quantum Analytics NG',
    role: 'Data Analyst Intern',
    period: 'Sep 2021 – Nov 2021',
    summary: 'Data analyst internship at Quantum Analytics NG.',
    tags: ['Data Analysis'],
  },
  {
    company: 'AgroMall',
    role: 'Business Intelligence Analyst Intern',
    period: 'Jun 2021 – Oct 2021',
    summary: 'Built operational dashboards and recurring reports across agricultural and financial workflows while improving validation and automation.',
    tags: ['Power BI', 'SQL', 'Excel', 'Python'],
  },
];

export const founderPrograms: FounderPrograms = {
  summary: 'Historical participation in global and Canadian accelerator and founder-in-residence programs as part of product development and entrepreneurial experience with Data Fellows and, previously, Inscend.',
  programs: [
    { name: 'BHive (GEIP)', logo: '/images/programs/bhive.png' },
    { name: 'Accelerator Centre (RevLab)', logo: '/images/programs/accelerator-centre.svg', href: 'https://www.acceleratorcentre.com/' },
    { name: 'League of Innovators (LOI)', logo: '/images/programs/league-of-innovators.png', href: 'https://www.loi.ac/' },
    { name: 'Emerging Leaders Collective (ELC)', logo: '/images/programs/elc.png' },
    { name: 'LvlUp Ventures (Labs)', logo: '/images/programs/lvlup-ventures.png', dark: true },
  ],
};

export const projects: Project[] = [
  {
    collection: 'Independent',
    title: 'Product Analytics & Experimentation Lab',
    category: 'Product Analytics & Experimentation',
    blurb: 'An independently developed portfolio project using synthetic data: a deterministic SaaS data generator, a DuckDB metrics layer, an A/B experimentation engine with proper statistical testing, a FastAPI analytics API, and a React dashboard covering activation, funnels, retention, and experiment results.',
    image: '/images/portfolio/product_analytics_lab.jpg',
    href: 'https://github.com/tobiolad/product-analytics-lab',
    tags: ['Python', 'DuckDB', 'FastAPI', 'React'],
    badge: 'Flagship Project',
    caseStudy: {
      context: 'Product analytics teams need more than a dashboard of pre-aggregated numbers: a reproducible data source, one tested definition per metric, and a statistically sound A/B testing process.',
      problem: 'Most portfolio-style analytics projects stop at a few charts over a static CSV, with no reproducibility guarantee, no tested metric definitions, and no real experimentation methodology behind the numbers.',
      contribution: 'Built the full stack independently: a deterministic synthetic-data generator, a DuckDB schema with a canonical deduplicated events view, a metrics layer, an experimentation engine, a FastAPI analytics API, and a React and TypeScript dashboard.',
      approach: 'Generated synthetic SaaS data with a fixed seed and deliberate data-quality issues (duplicate events, late arrivals, missing channels), gave every metric exactly one documented SQL definition shared by the API and dashboard, and implemented the A/B test with a sample-ratio-mismatch check, a two-proportion z-test cross-validated against scipy, and an honestly-caveated post-hoc power read.',
      outcome: 'Verified with 77 passing tests across the generator, metrics, experiment engine, API, and frontend; the baked-in onboarding experiment on the synthetic dataset shows a statistically significant +11.2 percentage point activation lift with no guardrail harm. No real customers or commercial results are involved -- it demonstrates the methodology, not a live product.',
    },
  },
  {
    collection: 'Independent',
    title: 'Ontario Infrastructure Decision Intelligence',
    category: 'Data Engineering',
    blurb: 'Full-stack rebuild of a public infrastructure analysis into a decision-intelligence platform: a Python ingestion pipeline with automated data-quality checks, a PostgreSQL dimensional model, a FastAPI analytics layer, and a React dashboard covering budgets, project status, and an interactive map.',
    image: '/images/portfolio/ont_communities.jpg',
    href: 'https://github.com/tobiolad/ont-communities',
    tags: ['Python', 'PostgreSQL', 'FastAPI', 'React'],
    badge: 'Flagship Project',
    caseStudy: {
      context: 'Ontario publishes a live public dataset of infrastructure projects (courthouses, correctional facilities, affordable housing, water infrastructure, and more) through its open data portal. A 2024 university group project had analyzed a static snapshot of this data in PostgreSQL and SQL.',
      problem: 'That original analysis worked from a static snapshot and had real data-cleaning weaknesses: coalescing missing budgets to $0, coalescing missing text to "unknown," detecting duplicates only on full-row matches, and applying a date type to a field that’s rarely a real date.',
      contribution: 'Independently rebuilt the project in 2026: a full repository and live-source audit, a from-scratch Python ingestion pipeline, a new PostgreSQL dimensional schema, an automated data-quality framework, a FastAPI analytical service, and a React and TypeScript dashboard.',
      approach: 'Built a pipeline that ingests directly from Ontario’s own API, not a static download, runs eight automated data quality checks on every run, and serves the data through a dashboard designed to avoid common misreadings, such as treating a $0 budget as free or a passed target window as proof of delay.',
      outcome: 'Verified against a real run on 2,272 live-ingested projects, with 62 passing tests across the pipeline, API, and web app, and a committed data-quality report from an actual pipeline run.',
    },
  },
  {
    collection: 'Employer work',
    title: 'PwC — Enterprise Data Transformation',
    category: 'Enterprise Transformation',
    blurb: 'Supported a Dynamics AX to Dynamics 365 F&O enterprise data migration, leading mapping sessions and building Python validation scripts.',
    tags: ['Data Migration', 'Python', 'SQL', 'Power BI'],
    caseStudy: {
      context: 'A large-scale ERP migration from Dynamics AX to Dynamics 365 F&O required mapping and validating data across legacy and target systems before cutover.',
      problem: 'Without rigorous mapping and validation, a migration of this scale risks silent data loss or corruption that only surfaces after go-live.',
      contribution: 'Led mapping sessions between business and technical stakeholders and built the Python validation scripts used to check migrated data against source records.',
      approach: 'Combined structured mapping workshops with Python-based validation scripts and Power BI reporting to give the project team visibility into data quality throughout the migration.',
      outcome: 'Delivered validation and reporting that supported 98% data accuracy on the migration.',
    },
  },
  {
    collection: 'Employer work',
    title: 'ESGTree — Applied AI & Document Extraction',
    category: 'AI & Intelligent Automation',
    blurb: 'Developed LLM-based document extraction that reduced manual data input by approximately 30%, alongside Power BI reporting and SQL/Python workflows.',
    tags: ['LLMs', 'Document Extraction', 'Power BI', 'Python'],
    caseStudy: {
      context: 'ESG reporting workflows involved large volumes of source documents whose data had to be manually read and entered into reporting systems.',
      problem: 'Manual document review and data entry was slow and didn’t scale with the volume of documents the team needed to process.',
      contribution: 'Designed and built the LLM-based extraction workflow, alongside the Power BI reporting and SQL/Python data pipelines that supported it.',
      approach: 'Used an LLM to read source documents and extract the relevant structured fields automatically, replacing manual entry for most cases while keeping a review step for edge cases.',
      outcome: 'Reduced manual data input by approximately 30%.',
    },
  },
  {
    collection: 'Employer work',
    title: 'Granted Source Agent',
    category: 'AI & Intelligent Automation',
    blurb: 'AI agent built for Granted that discovers, filters, analyzes, and exports non-dilutive funding opportunities across Canada and the US, using Gemini with Google Search grounding.',
    href: 'https://github.com/tobiolad/granted-source-agent',
    tags: ['AI Agents', 'Gemini API', 'Funding'],
  },
  {
    collection: 'Past ventures',
    title: 'Inscend',
    category: 'Software & Product Development',
    blurb: 'A past venture (Nov 2025 – Nov 2026): an AI-powered, Shopify-connected B2B commerce product for ecommerce merchants. Led product discovery and engineering coordination, engaged 50+ founders, built a 3,000+ merchant-focused audience through a newsletter and articles shared with 19,000+ followers and helped establish a SHOPLINE development and referral agreement intended to support access to more than 600,000 merchants. Finalist at SAAS NORTH AI PitchFest and OBSIDI BFUTR 2026.',
    href: 'https://www.inscend.io/',
    tags: ['Ecommerce', 'Product', 'Shopify'],
    badge: 'Past Venture',
    caseStudy: {
      context: 'Independent merchants running ecommerce stores, often on Shopify, need to continuously track what’s affecting their sales and operations, but rarely have the time or tooling to do it well.',
      problem: 'Founders were spending time manually checking their stores instead of acting on what actually needed their attention.',
      contribution: 'Founded Inscend and led a distributed engineering team building the product end to end.',
      approach: 'Built an AI-powered B2B SaaS platform that monitors store activity, surfaces what needs attention, and prepares next steps, bringing the founder in when judgment is required. Validated the approach through customer discovery with 50+ founders and Shopify merchant pilots.',
      outcome: 'Secured early paying customers and a development and referral agreement with SHOPLINE. Selected as a finalist at SAAS NORTH AI PitchFest and OBSIDI BFUTR 2026. Concluded November 2026; not an active product or company today.',
    },
  },
  {
    collection: 'Dashboards and analysis',
    title: 'Monitoring & Evaluation Dashboard',
    category: 'Data Analytics & Business Intelligence',
    blurb: 'Power BI reporting for field operations, geographic activity, visit status, pending work, and monitoring performance.',
    image: '/images/portfolio/m & e.png',
    href: 'https://github.com/tobiolad/Evaluation-Dashboard',
    tags: ['Power BI', 'DAX', 'Operations'],
  },
  {
    collection: 'Community projects',
    title: 'Data Fellows',
    category: 'Software & Product Development',
    blurb: 'A global, community-led technology initiative connecting 1,600+ professionals across 33+ countries through practical learning, mentorship, product development and technical collaboration across software, data and AI.',
    href: 'https://datafellowsai.com/',
    tags: ['Community', 'Learning', 'Software, Data & AI'],
    badge: 'Community-Led Initiative',
    caseStudy: {
      context: 'People working across data and technology benefit from practical learning, mentorship, collaboration and opportunities to build together across geographies.',
      problem: 'Access to learning, peer support and technical collaboration can be uneven, especially for people outside major technology hubs.',
      contribution: 'Founded Data Fellows in August 2022 and grew it into a global, community-led technology initiative connecting 1,600+ professionals across 33+ countries.',
      approach: 'Bring people together through practical learning, mentorship, product development and technical collaboration, with shared work spanning software, data and AI.',
      outcome: 'A global community where professionals learn, build technology and contribute to solving real-world problems.',
    },
  },
  {
    collection: 'Past ventures',
    title: 'Inscend Source Agent',
    category: 'AI & Intelligent Automation',
    blurb: 'AI-assisted discovery agent built for Inscend. Uses Gemini with Google Search grounding to find and score indie beauty and skincare brands and founders across Canada and Nigeria, surfacing signal strength, fit, and outreach angles.',
    href: 'https://github.com/tobiolad/inscend-source-agent',
    tags: ['AI Agents', 'Gemini API', 'React'],
  },
  {
    collection: 'Dashboards and analysis',
    title: 'AgroWallet Dashboard',
    category: 'Data Analytics & Business Intelligence',
    blurb: 'Operational reporting across farmer profiles, financial activity, loans, disbursements, repayments, agents, and farm characteristics.',
    image: '/images/portfolio/agrowallet.png',
    href: 'https://github.com/tobiolad/Farmers-Dash',
    tags: ['Power BI', 'Financial Data', 'Analytics'],
  },
  {
    collection: 'Community projects',
    title: 'BizPilot AI',
    category: 'Software & Product Development',
    blurb: 'An early experiment built through Data Fellows, started in 2025. It initially explored a marketplace connecting businesses with data professionals, then shifted toward AI-powered decision intelligence for small businesses. That work later informed Inscend.',
    href: 'https://www.producthunt.com/products/data-fellows',
    tags: ['AI', 'Decision Intelligence', 'Data Fellows'],
  },
  {
    collection: 'Dashboards and analysis',
    title: 'Tire Price Analysis',
    category: 'Data Analytics & Business Intelligence',
    blurb: 'Analysis of 4,350 tire records combining Python EDA and Excel analysis to understand pricing and customer preferences.',
    image: '/images/portfolio/tire_price.jpg',
    href: 'https://github.com/tobiolad/tire-price-analysis',
    tags: ['Python', 'EDA', 'Excel'],
  },
  {
    collection: 'Dashboards and analysis',
    title: 'Economic Freedom Analysis',
    category: 'Data Analytics & Business Intelligence',
    blurb: 'Python analysis of the Fraser Institute’s Economic Freedom dataset, examining Canada’s standing on legal system, sound money, and trade openness to make an evidence-based case for it as a stable, high-opportunity market.',
    image: '/images/portfolio/canada_economic.jpeg',
    href: 'https://github.com/tobiolad/Economic-Freedom',
    tags: ['Python', 'Pandas', 'EDA'],
  },
  {
    collection: 'Dashboards and analysis',
    title: 'Real-Time Seismic Monitoring',
    category: 'Data Engineering',
    blurb: 'Public-data ingestion and geospatial analysis using USGS earthquake data for automated seismic monitoring and reporting.',
    image: '/images/portfolio/seismic.png',
    href: 'https://medium.com/@Tobioladimeji_/exploring-geospatial-analysis-building-a-real-time-seismic-event-monitoring-solution-a0c197a52c61',
    tags: ['ArcGIS', 'Public APIs', 'Geospatial'],
  },
  {
    collection: 'Dashboards and analysis',
    title: 'COVID-19 Pandemic Dashboard',
    category: 'Data Analytics & Business Intelligence',
    blurb: 'Power BI dashboard tracking the global COVID-19 pandemic: countries affected, confirmed cases, and deaths.',
    image: '/images/portfolio/corona.png',
    href: 'https://github.com/tobiolad/Corona-Viz',
    tags: ['Power BI', 'DAX', 'Public Health'],
  },
  {
    collection: 'Academic work',
    title: 'Fake News Detection',
    category: 'AI & Intelligent Automation',
    blurb: 'Final-year computer science project exploring machine-learning approaches for fake-news detection in Python.',
    href: 'https://github.com/tobiolad/Fake-News-Detection',
    tags: ['Python', 'Machine Learning', 'NLP'],
  },
];

export const ontarioProject = projects.find(p => p.title === 'Ontario Infrastructure Decision Intelligence')!;
export const analyticsLab = projects.find(p => p.title === 'Product Analytics & Experimentation Lab')!;

export const publications: Publication[] = [
  {
    type: 'Article',
    title: 'Building a Lean and Affordable Data Strategy',
    source: 'IKONIK Magazine',
    date: 'Nov 11, 2026',
    blurb: 'Why small businesses and entrepreneurs don’t need expensive tools or large teams to use data well, and how to start with a simple, sustainable routine.',
    href: 'https://ikonikpress.com/building-a-lean-and-affordable-data-strategy/',
  },
  {
    type: 'Profile',
    title: 'Beyond Data: How Tobi Oladimeji Is Redefining the Human Side of Innovation',
    source: 'IKONIK Magazine',
    date: 'Nov 23, 2025',
    blurb: 'A profile and Q&A on founding Data Fellows, building Inscend, and making data practical for small business owners across dozens of countries.',
    href: 'https://ikonikpress.com/beyond-data-how-tobi-oladimeji-is-redefining-the-human-side-of-innovation/',
  },
  {
    type: 'Article',
    title: 'Avoiding Common Data Mistakes',
    source: 'IKONIK Magazine',
    date: 'Oct 22, 2025',
    blurb: 'Frequent data-handling errors small business owners make, and practical fixes for each.',
    href: 'https://ikonikpress.com/avoiding-common-data-mistakes-by-tobi-oladimeji-for-ikonik-magazine/',
  },
  {
    type: 'Article',
    title: 'Practical Ways Small Businesses Can Use Data to Grow',
    source: 'IKONIK Magazine',
    date: 'Jun 30, 2025',
    blurb: 'Simple, practical ways small businesses can use the data they already have, without advanced tools.',
    href: 'https://ikonikpress.com/practical-ways-small-businesses-can-use-data-to-grow/',
  },
  {
    type: 'Feature',
    title: 'Championing Data-Driven Decision-Making for Small Businesses',
    source: 'AfriBlocks',
    date: 'Jul 12, 2024',
    blurb: 'Profiled by AfriBlocks, a Techstars-backed platform spotlighting high-impact African professionals.',
    href: 'https://blog.afriblocks.com/en/championing-data-driven-decision-making-for-small-businesses',
  },
  {
    type: 'Video',
    title: 'Data Too Complex? This AI Makes It Simple for Small Biz!',
    source: 'CanadianSME Small Business Magazine',
    blurb: 'Video appearance on the CanadianSME Small Business Magazine YouTube channel, discussing making data and AI practical for small businesses.',
    href: 'https://www.youtube.com/watch?v=kegYSA9PtAM',
    thumbnail: 'https://i.ytimg.com/vi/kegYSA9PtAM/hqdefault.jpg',
  },
  {
    type: 'Recognition',
    title: 'League of Innovators: 2024 Cohort',
    source: 'League of Innovators',
    blurb: 'Selected for Canada’s free accelerator for founders under 30.',
    href: 'https://www.loi.ac/',
  },
  {
    type: 'Recognition',
    title: 'SAAS NORTH AI PitchFest: Finalist',
    source: 'SAAS NORTH',
    blurb: 'Finalist for the 9th annual SAAS NORTH Conference AI PitchFest, pitching Inscend in Ottawa.',
    href: 'https://www.linkedin.com/posts/tobioladimeji_saasnorth-pitchfestai-inscend-share-7513323612762955777-EkPp/',
  },
  {
    type: 'Recognition',
    title: 'OBSIDI BFUTR 2026: Finalist',
    source: 'OBSIDI',
    blurb: 'Selected as a finalist for BFUTR 2026 in Mississauga.',
    href: 'https://www.linkedin.com/posts/tobioladimeji_bfutr2026-blackfounders-inscend-share-7521118285040623616-ALE-/',
  },
];

export const newsletter: Newsletter = {
  title: 'Data Made Simple',
  description: 'A weekly note on how data, analytics, and AI show up in real work, based on lessons I’ve learned.',
  cover: '/images/data-made-simple.webp',
  href: 'https://www.linkedin.com/newsletters/data-made-simple-7416025825822617600',
  linkLabel: 'Read on LinkedIn',
  editions: [
    { title: 'Four Months Later, I Am Building Differently', date: 'Jul 22, 2026', href: 'https://www.linkedin.com/pulse/four-months-later-i-am-building-differently-tobi-oladimeji-zuwmc' },
    { title: 'What Your First 100 Customers Are Quietly Teaching You', date: 'Mar 23, 2026', href: 'https://www.linkedin.com/pulse/what-your-first-100-customers-quietly-teaching-you-tobi-oladimeji-4y29e' },
    { title: 'Most Founders Don’t Have a Data Problem. They Have a Question Problem.', date: 'Mar 16, 2026', href: 'https://www.linkedin.com/pulse/most-founders-dont-have-data-problem-question-tobi-oladimeji-nz0we' },
    { title: 'Small Businesses Have the Advantage. They Just Don’t Realize It.', date: 'Mar 9, 2026', href: 'https://www.linkedin.com/pulse/small-businesses-have-advantage-just-dont-realize-tobi-oladimeji-hzvbe' },
    { title: 'Why We Optimize for the Wrong Test', date: 'Mar 2, 2026', href: 'https://www.linkedin.com/pulse/why-we-optimize-wrong-test-tobi-oladimeji-oi4pe' },
  ],
};

export const capabilities: CapabilityGroup[] = [
  { label: 'Data & Analytics', items: ['SQL', 'Python', 'Power BI', 'Excel', 'Tableau', 'Operational reporting', 'Data quality', 'Data modelling', 'Product analytics'] },
  { label: 'Artificial Intelligence', items: ['Applied LLM workflows', 'AI model evaluation', 'Document extraction', 'Agentic workflows', 'AI-assisted software development'] },
  { label: 'Product & Technology', items: ['Product discovery', 'Requirements gathering', 'Software delivery', 'Product validation', 'Business analysis', 'Workflow automation'] },
  { label: 'Leadership & Strategy', items: ['Stakeholder management', 'Technical collaboration', 'Community development', 'Data strategy', 'Partnerships', 'Technical education'] },
];

export const education: EducationItem[] = [
  { school: 'Conestoga College', degree: 'Postgraduate Diploma, Business Analytics', year: '2024', location: 'Ontario, Canada' },
  { school: 'Landmark University', degree: 'B.Sc., Computer Science', year: '2022', location: 'Nigeria' },
];

export const recommendations: Recommendation[] = [
  // Category A: Managers & Senior Colleagues
  {
    name: 'Majid Mirza',
    title: 'Founder, ESGTree',
    relationship: 'Worked with Tobi at ESGTree',
    category: 'Managers & Senior Colleagues',
    date: 'Nov 2026',
    quote: 'Tobi worked as a data analytics consultant for us a few years ago. I found Tobi to be energetic, dependable, capable and ambitious. I would recommend him for data analytics related roles and consulting.',
    photo: 'data:image/jpeg;base64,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',
    featured: true,
  },
  {
    name: 'Andrew S. Nevin, PhD',
    title: 'Partner, Financial Services Leader and Chief Economist, PwC',
    relationship: 'Senior colleague at PwC; did not manage Tobi directly',
    category: 'Managers & Senior Colleagues',
    date: 'Feb 8, 2024',
    quote: 'Tobi is an outstanding young professional with so much potential. During our time at PwC, I witnessed his dedication to mastering data analysis. Tobi’s ability to tackle complex data challenges and his eagerness to learn set him apart. He’s not just a team player but also brings a fresh perspective to every project. I highly recommend Tobi for his skills, passion, and the promise he holds in the field of data analytics.',
    photo: '/images/recommendations/andrew-nevin.jpg',
    featured: true,
  },
  {
    name: 'Edgardo Jaramillo',
    title: 'CEO, Rollback Ally',
    relationship: 'Managed Tobi directly',
    category: 'Managers & Senior Colleagues',
    date: 'Sep 27, 2023',
    quote: 'It was a great pleasure to have worked with Tobi. He is a very responsible, determined, and hard working professional. Tobi really helped us in analyzing data and report generation for various clients, developing them in PowerBi and integrating databases. Constantly solved problems and proposed new ideas. Tobi was always a team player and was invested in making things work. Apart from being a great professional he is a great person.',
    photo: '/images/recommendations/edgardo-jaramillo.jpg',
    featured: true,
  },
  // Category B: Teammates
  {
    name: 'Daniela Titus',
    title: 'Executive Assistant, Servi-Tek Facility Solutions',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Sep 15, 2023',
    quote: 'Tobi’s exceptional patience, professionalism, and capability to understand and work with disorganized data sets have turned him into an asset for our team. I admire his capacity to create reports from scratch in Power BI and connect various platforms to turn simple datasets added to a Google Sheets into meaningful reports for making informed decisions. Of course, he is a great coworker, and I can wholeheartedly recommend Tobi without any doubt.',
    photo: '/images/recommendations/daniela-titus.jpg',
    featured: true,
  },
  {
    name: 'Santiago Guevara León',
    title: 'Ticketing Specialist, Tuboleta',
    relationship: 'Worked with Tobi on the same team, at Rollback Ally',
    category: 'Teammates',
    date: 'Sep 14, 2023',
    quote: 'I wholeheartedly recommend Tobi for his exceptional contributions at Rollbackally. From the moment he joined our team, it was clear that he possessed a remarkable ability to adapt, coupled with a strong work ethic that consistently translated into outstanding results. Tobi’s dedication to his work is truly commendable, and his talent shines through in all that he undertakes. He is not only a skilled professional but also a natural leader who knows how to guide the team effectively toward achieving our goals. I am confident that Tobi will continue to excel in any role he takes on in the future.',
    photo: '/images/recommendations/santiago-guevara-leon.jpg',
    featured: true,
  },
  {
    name: 'Princess Chiamaka Eze',
    title: 'Social Media Manager, Ella’s Administrative Consult Ltd.',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 10, 2023',
    quote: 'I’ve known Tobi for a while and he has proven himself to be a professional data analyst... He’s a cool person to work with both on a professional and individual level and he always delivers any job given to him before the deadline. I recommend him without any reservation because he will be a valuable asset to any organization that hires him.',
    photo: '/images/recommendations/chiamaka-eze.jpg',
  },
  {
    name: 'Salamatu Alabi',
    title: 'Content Writer and SEO Specialist, AGPAYTECH LTD.',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 2, 2023',
    quote: 'I have known Tobi for some time now and during that time, I have been consistently impressed by his competence. He has a proven track record of achievements or skills and has demonstrated positive character traits in both personal/professional settings. I have no doubt that Tobi would be an asset to any organization lucky enough to have him on their team. He has a strong work ethic, excellent communication skills, and a commitment to delivering exceptional results. I recommend Tobi without reservation and am confident that he will make a valuable contribution to any organization he joins.',
    photo: '/images/recommendations/salamatu-alabi.jpg',
  },
  {
    name: 'Betty Orji',
    title: 'Director, Bettybnks Business Consult',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 2, 2023',
    quote: 'Tobi is an incredibly valuable resource. I had the privilege to work with him. He is so passionate about his job as a data analyst and works exceptionally well alone or with a team. I highly recommend his services!',
    photo: '/images/recommendations/betty-orji.jpg',
  },
  {
    name: 'Praise Oluwatosin Alagbe, AICMC',
    title: 'Program Coordinator & Virtual Assistant, Lis School of Business Recovery Ltd.',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 1, 2023',
    quote: 'Tobi Oladimeji has proven to be very sound in Data Analysis. His aim to help businesses improve on their data analysis and make sound decisions is very applaudable. I recommend him for any opportunity related to this field.',
    photo: '/images/recommendations/praise-alagbe.jpg',
  },
  {
    name: 'Sherley Mercelie P. M Eugene',
    title: 'Interpreter (Creole–Spanish), UNHCR',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 1, 2023',
    quote: 'Tobi is a young professional so passionate about data. He is competent, efficient, and proactive. I’ve never met someone so committed to data as Tobi. Tobi is a leader also. He uses his knowledge for the better good and invests himself in social projects that will also benefit his community. I believe that having access to quality knowledge is good, and being brilliant is inspiring. But social retribution is what makes any professional stand out for me. Tobi is all that. He will be an asset to any team.',
    photo: '/images/recommendations/sherley-eugene.jpg',
  },
  {
    name: 'Gloria Olaniyan',
    title: 'CEO & Founder, TRACK Africa',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Mar 1, 2023',
    quote: 'I highly recommend Tobi for his exceptional ability to interpret complex data sets and provide actionable insights, as well as his excellent communication skills which have been instrumental in driving successful collaborations and decision-making processes within an organization. Tobi has demonstrated exceptional skills in analyzing data, identifying trends and patterns, and...',
    photo: '/images/recommendations/gloria-olaniyan.jpg',
    isExcerpt: true,
    featured: true,
  },
  {
    name: 'Pranav Mahesan',
    title: 'Quant Risk Analyst, Dolidol',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Sep 28, 2022',
    quote: 'Tobi is very hard working and result oriented individual. He is a great team player and possess strong leadership and communication skills.',
    photo: '/images/recommendations/pranav-mahesan.jpg',
  },
  {
    name: 'Oyindamola Victor',
    title: 'QA (Backend), Turing',
    relationship: 'Worked with Tobi on the same team',
    category: 'Teammates',
    date: 'Sep 28, 2022',
    quote: 'Tobi is a great and critical thinker in the world of analytics, his passion and skills go beyond the scope of work but also ensuring value is added...',
    photo: '/images/recommendations/oyindamola-victor.jpg',
    isExcerpt: true,
  },
  // Category C: Educators & Mentors
  {
    name: 'Vinod Thomas',
    title: 'Vice President, Cybersecurity, M&T Bank',
    relationship: 'Was Tobi’s teacher, Diagnostic Analysis at Conestoga College',
    category: 'Educators & Mentors',
    date: 'Oct 11, 2024',
    quote: 'I had the pleasure of teaching Tobi in my Diagnostic Analysis course at Conestoga College, and I am confident he is a standout professional. His exceptional critical thinking and problem-solving skills were evident throughout the course, but what truly sets Tobi apart is his strong entrepreneurial spirit. Tobi consistently approached complex problems with creativity, determination, and a remarkable ability to see opportunities where others might see obstacles. His technical expertise, combined with a passion for innovative solutions and a drive to understand the broader business implications of his work, made him a natural leader in group projects. He has that rare combination of analytical rigor and forward-thinking that is crucial in today’s rapidly evolving landscape. Beyond his technical abilities, Tobi’s work ethic and commitment to excellence were outstanding. He regularly exceeded expectations, offering insights that enhanced discussions and group collaborations. His entrepreneurial mindset is reflected in his proactive approach to problem-solving and his eagerness to take on new challenges. I am confident that Tobi will excel in any professional or entrepreneurial endeavor he pursues. His ability to merge strategic thinking with practical execution makes him an invaluable asset to any team or organization. I highly recommend him to anyone looking for a dedicated, innovative, and driven professional.',
    photo: '/images/recommendations/vinod-thomas.jpg',
    featured: true,
  },
  {
    name: 'Chandeep Sharma',
    title: 'Data Specialist, Definity',
    relationship: 'Was Tobi’s teacher',
    category: 'Educators & Mentors',
    date: 'Sep 5, 2024',
    quote: 'Toby is sincere and has a zeal for learning and seeks opportunities to apply AI concepts and tools. His dedication in his deliverables truly shows his commitment. I would recommend him and wish best for his future endeavours.',
    photo: '/images/recommendations/chandeep-sharma.jpg',
  },
  {
    name: 'Dr. Ganesh Subramanian',
    title: 'Cyber Security Analyst & AWS Cloud Specialist',
    relationship: 'Was Tobi’s teacher, Business Intelligence Tools',
    category: 'Educators & Mentors',
    date: 'Apr 24, 2024',
    quote: 'Tobi was an exceptional student in my Business Intelligence Tools course. He demonstrated a strong understanding of analytical methods and models, excelled in data visualization techniques, and showcased a keen grasp of probability theory. Tobi’s dedication, proactive approach to learning, and collaborative spirit made him a standout in the class. I highly recommend him for any opportunities where his analytical skills and expertise in business intelligence and statistics are needed.',
    photo: '/images/recommendations/ganesh-subramanian.jpg',
  },
  {
    name: 'Timothy Laleye',
    title: 'Professor, Conestoga College',
    relationship: 'Was Tobi’s teacher, SQL',
    category: 'Educators & Mentors',
    date: 'Apr 24, 2024',
    quote: 'I had the pleasure of teaching Tobi SQL, and I wholeheartedly recommend him. Tobi consistently demonstrated a strong grasp of complex concepts, coupled with a dedicated work ethic and a collaborative spirit. His passion for SQL and his ability to apply it to real-world scenarios make him an asset to any team. I have no doubt that Tobi will continue to excel in his career and make significant contributions wherever he goes.',
    photo: '/images/recommendations/timothy-laleye.jpg',
  },
  {
    name: 'Marvi Shaikh',
    title: 'Senior Business Data Analyst, Sun Life',
    relationship: 'Was Tobi’s teacher',
    category: 'Educators & Mentors',
    date: 'Apr 23, 2024',
    quote: 'Toby is highly proficient in Python and advanced data analysis, specializing in predictive modelling. Throughout the course, his dedication and hardworking nature were evident in his approach to assignments and projects. Toby’s exceptional communication and presentation skills, coupled with his strong teamwork, attention to detail, and evident passion for data, make him a valuable asset to any team or organization.',
    photo: '/images/recommendations/marvi-shaikh.jpg',
  },
  {
    name: 'Roseline Oluwaseun Ogundokun',
    title: 'Senior Lecturer',
    relationship: 'Was Tobi’s teacher',
    category: 'Educators & Mentors',
    date: 'Sep 30, 2022',
    quote: 'I have know Tobi for 4 years and for those years, he impressed me with intense focus and commitment. I understand your organisation was made for persons who are deligent. Hardworking and have demonstrated relevant research and leadership skills. Tobi is no exception. Due to Tobi commitments to his research and academic work, he came out with a good grade in his first degree. He is indeed a talented and mature-minded student. I am certain and believe that Tobi is a perfect fit for your organisation and I give my highest recommendation for him.',
    photo: '/images/recommendations/roseline-ogundokun.jpg',
  },
  // Category D: Clients & Collaborators
  {
    name: 'Iwalola Adetunji-Odogwu, PhD',
    title: 'Principal Information Officer, Federal Ministry of Information and National Orientation',
    relationship: 'Was Tobi’s client',
    category: 'Clients & Collaborators',
    date: 'Mar 2, 2023',
    quote: 'Tobi Oladimeji is a highly professional individual with a keen interest in data analysis. He believes data is life and therefore pays keen attention to making the mundane tasks of analysing data become readable and usable for businesses and individuals. With other commendable skills like storytelling abilities and an impeccable grasp of data analysis tools like Excel, I find working with him easy and stress free. I highly recommend him for business consultations.',
    photo: '/images/recommendations/iwalola-adetunji-odogwu.jpg',
  },
  {
    name: 'Karimah Lawal',
    title: 'Business Development Manager, VestarCoffeeNG',
    relationship: 'Worked with Tobi, but on different teams',
    category: 'Clients & Collaborators',
    date: 'Mar 1, 2023',
    quote: 'Tobi is a highly skilled Data Analyst with great skills in Python and many other relatable skills. He’s commendable for breaking down complex data into forms that will turn into valuable insights for any organization and increase revenue. He is bold in his declaration of his skills and it shows in his job management too. He is a perfect fit for any organization seeking a brilliant Data Analyst with a root understanding of his job.',
    photo: '/images/recommendations/karimah-lawal.jpg',
  },
  {
    name: 'Alerechi Ordu',
    title: 'Engineering Manager, Oxygen X Finance (Access Holding)',
    relationship: 'Worked with Tobi, but on different teams',
    category: 'Clients & Collaborators',
    date: 'Mar 1, 2023',
    quote: 'Tobi is a highly skilled Data Analyst with proven relevant experience over the years. He’s a tech enthusiast with strong networking and collaborative skill. I highly recommend him because I have had an encounter with him.',
    photo: '/images/recommendations/alerechi-ordu.jpg',
  },
  {
    name: 'Aaron Duniya',
    title: 'Founder, Jabari Quest Solutions',
    relationship: 'Worked with Tobi, but they were at different companies',
    category: 'Clients & Collaborators',
    date: 'Mar 1, 2023',
    quote: 'Some say Data is Life. Truly, Tobi exemplifies this saying in how he gives life to his work as a Data Analyst. Tobi can utilize his skills, in helping you understand trends and what you need to move your business from where it is, to where you want it to be. I recommend Tobi to any Person or Company that needs his services.',
    photo: '/images/recommendations/aaron-duniya.jpg',
  },
];
