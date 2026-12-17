export interface Project {
  title: string;
  category: string;
  company: string;
  description: string;
  stack: string[];
  features: string[];
  visual: string;
}
export const projects: Project[] = [
  {
    title: 'Digital banking, reimagined.',
    category: 'FinTech',
    company: 'TreXis',
    description:
      'A modern banking experience built on composable frontend architecture. From everyday transactions to the systems behind them.',
    stack: ['Angular', 'TypeScript', 'GraphQL', 'Nx'],
    features: [
      'Migration from Backbase to a custom digital banking platform',
      'Micro Frontends with Module Federation',
      'Account management, transfers, and administrative workflows',
      'Reactive state management with RxJS and NGXS',
      'Authentication, accessibility, and performance improvements',
    ],
    visual: 'bank',
  },
  {
    title: 'One system. Consistent experiences.',
    category: 'Design systems',
    company: 'TreXis',
    description:
      'Shared components and design foundations that bring consistency, accessibility, and maintainability to enterprise banking.',
    stack: ['Angular', 'PrimeNG', 'SASS', 'Design Tokens'],
    features: [
      'Canonical components and reusable libraries',
      'Design tokens, theming, and standardized icons',
      'Accessible UI patterns across Micro Frontends',
      'Replacement of legacy and deprecated components',
    ],
    visual: 'design',
  },
  {
    title: 'Secure by integration.',
    category: 'FinTech',
    company: 'TreXis',
    description:
      'Enterprise identity integrations that connect secure authentication with a clear, reliable user experience.',
    stack: ['OAuth 2.0', 'OpenID Connect', 'Angular', 'RxJS'],
    features: [
      'Multi-factor authentication and permission-based access',
      'Session and token management',
      'Authentication error handling and secure logout',
      'Integration with Transmit Security, Okta, Keycloak, and Microsoft Entra ID',
    ],
    visual: 'identity',
  },
  {
    title: 'Skyboard',
    category: 'Enterprise',
    company: 'Skycom',
    description:
      'A central home for working hours, payroll information, performance indicators, and operational reporting.',
    stack: ['PHP', 'JavaScript', 'SQL Server', 'REST'],
    features: [
      'Time tracking and paystub visualization',
      'Payroll exception management and KPI tracking',
      'Data synchronization across APIs, databases, FTP, and email',
      'Scheduled Linux and Cron background processes',
    ],
    visual: 'workforce',
  },
  {
    title: 'SAM · Recruitment management',
    category: 'Enterprise',
    company: 'Skycom',
    description:
      'A recruitment platform connecting applications, candidate assessments, and hiring progress in one workflow.',
    stack: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap'],
    features: [
      'Online applications and candidate management',
      'Recruitment progress tracking and reporting',
      'Online assessments and automated evaluations',
      'Email notifications and REST API integrations',
    ],
    visual: 'recruit',
  },
  {
    title: 'SIA · Inventory management',
    category: 'Enterprise',
    company: 'Skycom',
    description:
      'An internal platform for tracking corporate equipment, employee assignments, and equipment loans.',
    stack: ['PHP', 'JavaScript', 'MySQL'],
    features: [
      'Corporate asset and equipment management',
      'Employee assignments and loan tracking',
      'Equipment management for a remote workforce',
    ],
    visual: 'inventory',
  },
  {
    title: 'From legacy to modern finance.',
    category: 'FinTech',
    company: 'AlterCredit',
    description:
      'Modernizing a FoxPro financial system into a web application connecting business operations across branches.',
    stack: ['PHP', 'JavaScript', 'REST', 'Chart.js'],
    features: [
      'Migration of legacy financial functionality',
      'Financial dashboards, reporting, and visualization',
      'Centralized information and branch synchronization',
      'REST integrations and MySQL data storage',
    ],
    visual: 'finance',
  },
  {
    title: 'Access to opportunity.',
    category: 'Public sector',
    company: 'Ministry of Labor',
    description:
      'Contributions to digital employment services helping people in El Salvador access job opportunities.',
    stack: ['Android Studio', 'PHP', 'JavaScript', 'MySQL'],
    features: [
      'Employment-related mobile application development',
      'Internal administrative modules and reporting',
      'Centralized permission-based access and database integration',
    ],
    visual: 'employment',
  },
];
export const experience = [
  {
    company: 'TreXis',
    role: 'Full-Stack Engineer',
    date: 'Jun 2021 — Present',
    location: 'United States · Remote',
    note: 'Long-term assignment through Cloudsa',
    description:
      'Building a modern digital banking platform across frontend, backend, and DevOps, with Angular and composable frontend architecture.',
    bullets: [
      'Migrating from Backbase to a custom digital banking platform.',
      'Implementing Micro Frontends, GraphQL integrations, and reactive state management.',
      'Building canonical components, design tokens, and reusable libraries.',
      'Improving accessibility, performance, identity integration, and production reliability.',
      'Expanding into backend and DevOps responsibilities after the first year at TreXis.',
    ],
    stack: ['Angular', 'TypeScript', 'GraphQL', 'Nx', 'Module Federation', 'Jest'],
  },
  {
    company: 'Cloudsa LLC',
    role: 'Full-Stack Engineer',
    date: 'Jun 2021 — Present',
    location: 'United States · Remote · Project-based',
    note: 'Includes the TreXis assignment above',
    description:
      'Contributing to frontend, backend, and DevOps work across multiple projects, including temporary assignments and the TreXis engagement.',
    bullets: [
      'Developing responsive applications with Angular and React.',
      'Building and integrating backend services with C# / .NET, PHP, Java / Spring Boot, and Python across project assignments.',
      'Using Python for backend and applied AI development.',
      'Working with SQL Server, Entity Framework Core, Docker, and Azure DevOps CI/CD.',
    ],
    stack: ['Angular', 'React', 'C#', '.NET', 'PHP', 'Java', 'Spring Boot', 'Python', 'SQL Server', 'Docker'],
  },
  {
    company: 'Skycom',
    role: 'Full-Stack Developer',
    date: 'Sep 2018 — Jun 2021',
    location: 'El Salvador',
    note: '',
    description:
      'Coordinating development initiatives for workforce management, recruitment, payroll, and operational automation.',
    bullets: [
      'Coordinating a software development team.',
      'Developing workforce, payroll, recruitment, and inventory management platforms.',
      'Automating consolidation of data from multiple business sources.',
    ],
    stack: ['PHP', 'Laravel', 'CodeIgniter', 'JavaScript', 'SQL Server', 'MySQL'],
  },
  {
    company: 'AlterCredit',
    role: 'Full-Stack Developer',
    date: 'Apr 2018 — Aug 2018',
    location: 'El Salvador',
    note: '',
    description: 'Modernizing a legacy financial system from FoxPro to a web-based architecture.',
    bullets: [
      'Migrating financial functionality and integrating REST APIs.',
      'Building financial reports, data visualizations, and branch communication.',
    ],
    stack: ['PHP', 'JavaScript', 'jQuery', 'REST', 'MySQL', 'Chart.js'],
  },
  {
    company: 'Ministry of Labor and Social Welfare',
    role: 'Software Engineer',
    date: 'Sep 2017 — Mar 2018',
    location: 'El Salvador',
    note: '',
    description:
      'Developing government applications, administrative systems, and employment services.',
    bullets: [
      'Building employee, inventory, and financial management modules.',
      'Implementing access management, database integration, and reports.',
      'Developing an Android application for employment opportunities.',
    ],
    stack: ['PHP', 'JavaScript', 'MySQL', 'Android Studio'],
  },
  {
    company: 'InterTelco',
    role: 'Junior Developer',
    date: 'Feb 2016 — Aug 2017',
    location: 'El Salvador',
    note: '',
    description: 'Developing software for camera management and license plate recognition systems.',
    bullets: [
      'Developing PTZ camera management and license plate recognition software.',
      'Supporting customers, documenting systems, and developing the corporate website.',
    ],
    stack: ['Visual Basic', 'JavaScript', 'MySQL', 'HTML', 'CSS'],
  },
];
/** Owner-confirmed scope; tool knowledge does not imply ownership of every deployment. */
export const professionalContext = {
  roleEvolution: 'David worked as a full-stack engineer at TreXis and Cloudsa, contributing to frontend, backend, and DevOps across multiple projects, including TreXis. He began taking on the broader frontend, backend, and DevOps responsibilities approximately one year after starting his TreXis work in June 2021 (around mid-2022). This is an approximate responsibility timeline, not an exact promotion or direct-hire date.',
  projectScope: 'Some Cloudsa projects were temporary or project-based. TreXis was part of this overlapping work. Technology experience is confirmed across these assignments; not every language or tool is attributed to every individual project.',
  backend: 'Professional backend experience includes C# / .NET, PHP, Java with Spring Boot, and Python. In later projects, including the period of TreXis work, David also worked with Java / Spring Boot and Python. Python was used for backend and AI development; it is not limited to foundational knowledge.',
  appliedAi: 'David has hands-on Python experience in AI development in addition to backend engineering. LLM integration, prompts, RAG, embeddings, vector databases, agents, tool calling, LangChain/LangGraph and evaluation remain part of his listed knowledge and continued learning; the owner has not specified a production AI product, its scale, certifications, or mastery of every listed AI framework.',
  devOpsTools: [
    'Amazon EC2', 'Amazon VPC', 'Amazon S3', 'AWS IAM', 'AWS EKS', 'AWS ECR',
    'AWS Lambda', 'AWS CloudWatch', 'AWS RDS', 'AWS Secrets Manager',
    'AWS Route 53', 'AWS ALB / NLB', 'Jenkins', 'CI/CD', 'SonarQube',
    'Vault', 'Docker', 'Kubernetes', 'Helm', 'Terraform',
  ],
  devOpsScope: 'David performed DevOps work alongside frontend and backend responsibilities across multiple projects, including TreXis. He learned to use the listed tools through this broader work and learning. Do not describe all DevOps experience as purely theoretical, but do not infer that every tool was deployed at TreXis, used equally deeply, or owned by David in production. Specific deployments, dates per tool, and infrastructure ownership are not specified.',
} as const;

export const skillGroups = [
  {
    name: 'Frontend',
    summary: 'My core toolkit for building thoughtful web experiences.',
    skills: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'React',
      'RxJS',
      'NGXS',
      'PrimeNG',
      'HTML5',
      'CSS3',
      'SASS',
      'Bootstrap',
      'Responsive Design',
    ],
  },
  {
    name: 'Architecture',
    summary: 'Foundations that help complex products scale and evolve.',
    skills: [
      'Micro Frontends',
      'Module Federation',
      'Composable Frontend Architecture',
      'Nx Monorepos',
      'Design Systems',
      'Design Tokens',
      'Atomic Design',
      'Component Libraries',
      'Reactive Programming',
      'State Management',
      'SOLID Principles',
      'MVC',
    ],
  },
  {
    name: 'Backend & data',
    summary: 'Connecting user experiences to dependable business systems.',
    skills: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'Web API',
      'Entity Framework Core',
      'PHP',
      'Laravel',
      'CodeIgniter',
      'Node.js',
      'SQL Server',
      'MySQL',
      'MariaDB',
      'MongoDB',
      'SQL',
      'Java',
      'Spring Boot',
      'Python',
    ],
  },
  {
    name: 'Integrations',
    summary: 'Clear contracts, secure access, and resilient connections.',
    skills: [
      'GraphQL',
      'Apollo Angular',
      'REST APIs',
      'JSON',
      'OAuth 2.0',
      'OpenID Connect',
      'Authentication',
      'Authorization',
      'Third-Party Integrations',
      'API Error Handling',
      'Data Transformation',
    ],
  },
  {
    name: 'DevOps & quality',
    summary: 'A practical focus on delivery, reliability, and maintainability.',
    skills: [
      ...professionalContext.devOpsTools,
      'Azure DevOps',
      'GitLab CI/CD',
      'Git',
      'Azure Repos',
      'CI/CD Pipelines',
      'npm',
      'Linux',
      'Visual Studio',
      'VS Code',
      'Jest',
      'Unit Testing',
      'Integration Testing',
      'QA',
      'Code Reviews',
      'Test-Driven Development',
      'Debugging',
      'Accessibility',
      'Performance Optimization',
      'Static Code Analysis',
    ],
  },
  {
    name: 'Applied AI',
    summary: 'Hands-on Python and AI development, complemented by continued learning.',
    skills: [
      'LLM Integration',
      'Prompt Engineering',
      'OpenAI APIs',
      'RAG',
      'Embeddings',
      'Vector Databases',
      'AI Agents',
      'Function Calling',
      'LangChain',
      'LangGraph',
      'FastAPI',
      'AI Evaluation',
    ],
  },
];
export const expertise = [
  {
    icon: 'code',
    name: 'Frontend engineering',
    text: 'Scalable, responsive, accessible applications with Angular, TypeScript, and React.',
  },
  {
    icon: 'layers',
    name: 'Software architecture',
    text: 'Micro Frontends, modular systems, shared components, and foundations built to evolve.',
  },
  {
    icon: 'server',
    name: 'Full-stack development',
    text: 'REST APIs, .NET, PHP, business logic, and databases that connect the whole experience.',
  },
  {
    icon: 'workflow',
    name: 'DevOps & automation',
    text: 'CI/CD workflows, Docker environments, automated testing, and continuous delivery.',
  },
  {
    icon: 'spark',
    name: 'Applied AI',
    text: 'Expanding into LLM integrations, intelligent automation, and AI-powered applications.',
  },
  {
    icon: 'shield',
    name: 'Enterprise & FinTech',
    text: 'Digital banking, secure integrations, financial workflows, and legacy modernization.',
  },
];

export type Experience = (typeof experience)[number];
export type Expertise = (typeof expertise)[number];
export type SkillGroup = (typeof skillGroups)[number];
