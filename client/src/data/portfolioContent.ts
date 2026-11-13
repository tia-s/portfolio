export const publications = [
  {
    kind: 'Research paper',
    masthead: 'Constraint Optimization',
    mastheadFr: 'Optimisation des Contraintes',
    title: 'Issue Prioritization in Agile Development through the Lens of Constraint Solving',
    titleFr: 'Priorisation des problèmes en développement Agile par la résolution de contraintes',
    dek: "Models backlog prioritization as a constraint optimization problem, using Python, PostgreSQL and OR-Tools' CP-SAT solver to balance value, effort, dependencies and capacity into defensible sprint plans.",
    dekFr: "Modélise la priorisation du carnet de produit comme un problème d'optimisation sous contraintes, en utilisant Python, PostgreSQL et le solveur CP-SAT d'OR-Tools pour équilibrer valeur, effort, dépendances et capacité.",
    venue: 'IEEE Xplore',
    date: '2025',
    link: 'https://ieeexplore.ieee.org/document/11344202/',
  },
  {
    kind: 'Whitepaper',
    masthead: 'API PERFORMANCE',
    mastheadFr: 'PERFORMANCE DES API',
    title: 'A Performance Metrics Comparison of REST, SOAP, and GraphQL APIs',
    titleFr: 'Comparaison des indicateurs de performance des API REST, SOAP et GraphQL',
    dek: 'Compares REST, SOAP and GraphQL under varied loads using response time, throughput, latency and error rate.',
    dekFr: 'Compare REST, SOAP et GraphQL sous différentes charges selon le temps de réponse, le débit, la latence et le taux d’erreur.',
    venue: '',
    date: '2024',
    link: '/papers/api-performance-comparison.pdf',
  },
  {
    kind: 'Whitepaper',
    masthead: 'EXPLAINABLE AI · SHAP',
    mastheadFr: 'IA EXPLICABLE · SHAP',
    title: 'A Survey Exploring the Application of SHAP in Law, Cybersecurity, Healthcare, and Finance',
    titleFr: 'Panorama des applications de SHAP en droit, cybersécurité, santé et finance',
    dek: 'Surveys how SHAP explainability is applied across high-stakes fields where transparent AI decisions matter.',
    dekFr: 'Explore l’utilisation de SHAP dans des domaines à forts enjeux, où la transparence des décisions de l’IA est essentielle.',
    venue: '',
    date: '2024',
    link: '/papers/shap-applications-survey.pdf',
  },
  {
    kind: 'Article',
    masthead: 'BOUNDED QUEUES',
    mastheadFr: 'FILES BORNÉES',
    title: 'How Do Bounded Queues Keep Threads in Sync?',
    titleFr: 'Comment les files bornées synchronisent-elles les threads ?',
    dek: 'Explains how bounded queues coordinate producer and consumer threads with mutexes, condition variables, backpressure and safe shutdown.',
    dekFr: 'Explique comment les files bornées coordonnent les threads producteurs et consommateurs grâce aux mutex, aux variables de condition, à la contre-pression et à un arrêt sécurisé.',
    venue: 'Leet Notes',
    date: '2025',
    link: 'https://leet-notes.netlify.app/notes/concurrency/',
  },
] as const

export const experience = [
  {
    reel: 'Reel IV',
    role: 'Software Engineer',
    org: 'EY',
    where: 'Toronto, Canada',
    when: 'July 2026 — Present',
    highlights: [
      'Architect multi-tenant core services in Node.js and TypeScript serving cross-team production APIs.',
      'Design search and retrieval for a contextual developer tool using delimiter-aware recursive chunking and server-side predicate filtering.',
      'Build IntelliJ and VS Code tooling with a dependency graph mapper for automated impact analysis.',
      'Build event-driven AWS Lambda pipelines with dual-system reconciliation and dead-letter queues.',
    ],
  },
  {
    reel: 'Reel III',
    role: 'Software Engineer',
    org: 'Digicel (Symptai)',
    where: 'Remote',
    when: 'October 2023 — July 2026',
    highlights: [
      'Designed a language-agnostic transpiler with a shift-reduce parser and intermediate representation.',
      'Architected transaction monitoring systems using multiprocessing for batch-scale workloads.',
      'Built a data quality assessment tool and an end-to-end compliance testing framework.',
      'Created a regulatory reporting framework for reports across the USA, Canada, and the Caribbean.',
    ],
  },
  {
    reel: 'Reel II',
    role: 'Software Engineer Intern',
    org: 'Grid Dynamics',
    where: 'Kingston, Jamaica',
    when: 'February — August 2023',
    highlights: [
      'Built asynchronous workflows with Celery and RabbitMQ to reduce API latency.',
      'Developed stateless Django REST APIs with JWT authentication and role-based access.',
      'Established pytest integration testing patterns for contract stability.',
    ],
  },
  {
    reel: 'Reel I',
    role: 'Software Engineer Intern',
    org: 'Digicel (Symptai)',
    where: 'Kingston, Jamaica',
    when: 'June — August 2022',
    highlights: [
      'Optimized SQL across four engines, cutting execution time by up to 75%.',
      'Converted legacy IDEAScript and Visual Basic systems to Python.',
    ],
  },
] as const

export const education = [
  {
    degree: 'Master of Science',
    field: 'Computer Science',
    school: 'University of New Brunswick',
    years: '2024 — 2026',
    honours: '4.2 GPA',
    note: 'Thesis: constraint-solving issue prioritization, published with IEEE.',
  },
  {
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    school: 'University of the West Indies',
    years: '2020 — 2024',
    honours: '3.8 GPA',
    note: 'Mona campus, Kingston, Jamaica.',
  },
] as const

export const certifications = [
  { code: 'CPSA-F', name: 'Certified Professional for Software Architecture', issuer: 'iSAQB' },
  { code: 'CAFCA', name: 'Certified AML FinTech Compliance Associate', issuer: 'ACAMS' },
  { code: 'BIO I', name: 'Bioinformatics Methods I', issuer: 'UofT' },
] as const

export const scrapbook = [
  { caption: 'On the water', scene: 'water' },
  { caption: 'Palm road', scene: 'palms' },
  { caption: 'Guinep season', scene: 'fruit' },
  { caption: 'The river', scene: 'river' },
  { caption: 'From the yard', scene: 'yard' },
  { caption: 'Country road', scene: 'road' },
  { caption: 'Saturday soup', scene: 'soup' },
] as const

export const skills = {
  Languages: ['Python', 'Java', 'TypeScript', 'JavaScript'],
  'Frameworks & Tools': ['Node.js', 'Django', 'Celery', 'RabbitMQ', 'Lark', 'pytest', 'Jest', 'Vitest', 'Git', 'REST APIs', 'AWS Lambda'],
}

export const spokenLanguages = [
  { lang: 'English', level: 'Native' },
  { lang: 'French', level: 'Conversational' },
] as const
