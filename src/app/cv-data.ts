export interface ContactLink {
  label: string;
  href?: string;
  icon: 'mail' | 'github' | 'linkedin' | 'phone' | 'location' | 'external';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  arrangement?: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  kind: string;
  period: string;
  summary: string;
  stack: string[];
  challenge: string;
  solution: string;
  takeaway: string;
  outcome?: string;
  href?: string;
  hrefLabel?: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  details?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const cvData = {
  name: 'Kareem Ezzat Gharib Ali',
  shortName: 'Kareem Ezzat',
  role: 'Junior .NET Backend Developer',
  location: 'Cairo, Egypt',
  email: 'kareemswilm9@gmail.com',
  phone: '+20 101 140 4848',
  summary:
    'Junior .NET Backend Developer with hands-on experience designing, building, and deploying RESTful APIs using C#, ASP.NET Core, Entity Framework Core, and SQL Server. Applies Clean Architecture, SOLID principles, Repository and Unit of Work patterns, JWT authentication, and role-based authorization. B.Sc. in Information Technology and ITI .NET Track graduate with programming instructor experience.',
  aboutNote:
    "At eYouth, I taught C#, backend development, and programming fundamentals during a one-year program, reviewing trainees' code and supporting practical projects.",
  heroLine: 'Junior .NET backend developer in Cairo, building REST APIs with C# and ASP.NET Core.',
  links: {
    github: 'https://github.com/kareem18012002',
    linkedin: 'https://www.linkedin.com/in/kareem-ezat-ghareb-ali-swilm-26b21b227/',
    portfolio: 'https://kareem18012002.github.io/portfolio-KareemSwilm/',
    electroMart: 'https://github.com/kareem18012002/ElectroMart'
  },
  contacts: [
    { label: 'Email', href: 'mailto:kareemswilm9@gmail.com', icon: 'mail' },
    { label: 'GitHub', href: 'https://github.com/kareem18012002', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kareem-ezat-ghareb-ali-swilm-26b21b227/', icon: 'linkedin' },
    { label: 'Phone', href: 'tel:+201011404848', icon: 'phone' },
    { label: 'Location', icon: 'location' }
  ] satisfies ContactLink[],
  experience: [
    {
      role: 'Backend .NET Developer',
      organization: 'Freelance, Self-Employed',
      arrangement: 'Freelance',
      period: '2023 — Present',
      highlights: [
        'Designed, developed, and deployed RESTful APIs using ASP.NET Core and C#, applying Clean Architecture.',
        'Secured APIs with JWT authentication and role-based authorization across multiple user roles.',
        'Improved API performance with in-memory and response caching, async programming, and query tuning.',
        'Deployed to IIS using Web Deploy; worked with mobile developers to integrate APIs with Firebase.'
      ]
    },
    {
      role: 'Programming Instructor',
      organization: 'eYouth',
      period: '2025',
      highlights: [
        "Taught C#, backend development, and programming fundamentals in a one-year program, reviewing trainees' code and supporting practical projects."
      ]
    }
  ] satisfies ExperienceItem[],
  projects: [
    {
      name: 'Mafia: Real-Time Multiplayer Social Deduction Game',
      kind: 'Multiplayer game',
      period: 'Oct 2026 — Dec 2026',
      summary: 'A real-time social deduction game with private roles, timed rounds, voting, and support for 5–12 players per room.',
      stack: ['ASP.NET Core', 'SignalR', 'Entity Framework Core', 'SQL Server', 'Angular', 'JWT', 'ASP.NET Core Identity', 'Google Sign-In'],
      challenge: 'Coordinate private roles, night/day phases, voting, and win conditions for 5–12 players in each room.',
      solution: 'Built the backend with ASP.NET Core and Clean Architecture across Domain, Application, Infrastructure, and API layers. Implemented a server-authoritative game state machine with timed phases in a background service, reconnect handling, and rate-limited role-based chat. Added JWT-authenticated SignalR hubs and REST endpoints for rooms, game history, and player statistics. Implemented rotating refresh tokens and ASP.NET Core Identity with Google Sign-In; persisted data with EF Core on SQL Server.',
      takeaway: 'A server-authoritative state machine kept timed phases and role-based actions coordinated across each live game.',
      outcome: 'Live on Vercel; backend deployed to IIS (MonsterASP.NET).',
      href: 'https://mafiakgame.vercel.app',
      hrefLabel: 'Live demo'
    },
    {
      name: 'ElectroMart',
      kind: 'E-commerce REST API',
      period: '2024 — Present',
      summary: 'A production e-commerce backend, built and deployed as the sole backend developer.',
      stack: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'SQL Server', 'IIS', 'Web Deploy'],
      challenge: 'Build and maintain a production e-commerce API with a relational schema and secure image handling.',
      solution: 'Implemented 20+ endpoints and a 10+ table SQL Server schema with EF Core Code-First migrations, secure image upload and validation, in-memory and response caching, and IIS deployment.',
      takeaway: 'API development, data modeling, image validation, and caching all contributed to a production deployment.',
      outcome: '20+ endpoints; 10+ relational tables; deployed to IIS.',
      href: 'https://github.com/kareem18012002/ElectroMart',
      hrefLabel: 'View on GitHub'
    },
    {
      name: 'Course Management API',
      kind: 'REST API',
      period: '2023 — 2024',
      summary: 'A course management API organized around Clean Architecture and consistent endpoint behavior.',
      stack: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'SQL Server', 'JWT', 'AutoMapper', 'Swagger/OpenAPI'],
      challenge: 'Reduce coupling across 4+ layers and lower data-access boilerplate.',
      solution: 'Applied Clean Architecture, Repository and Unit of Work patterns, DTOs, AutoMapper, and global exception handling.',
      takeaway: 'The architecture choices were there to reduce coupling and repeated data-access code, not to add ceremony.',
      outcome: '50% less data-access boilerplate; consistent behavior across 15+ endpoints; authorization for 3+ roles.'
    },
    {
      name: 'Epilepsy Seizure Management Assistant',
      kind: 'Graduation project',
      period: '2023 — 2024',
      summary: 'A Flutter application integrating with backend APIs to support patients, doctors, and caregivers.',
      stack: ['Flutter', 'Firebase', 'MVVM', 'Cubit'],
      challenge: 'Support real-time communication and seizure-related recommendations across patient, doctor, and caregiver roles.',
      solution: 'Added Firebase real-time chat and push notifications, and integrated an ML model for seizure detection and recommendations.',
      takeaway: 'The app brought together a mobile client, real-time communication, and an ML model for different user roles.',
    }
  ] satisfies ProjectItem[],
  skills: [
    { category: 'Languages', skills: ['C#', 'SQL', 'Dart'] },
    { category: 'Backend', skills: ['ASP.NET Core (Web API, MVC)', 'RESTful APIs', 'JSON', 'SignalR (WebSockets)', 'Entity Framework Core', 'LINQ', 'AutoMapper', 'Dependency Injection', 'FluentValidation', 'Async/Await', 'Caching'] },
    { category: 'Architecture', skills: ['OOP', 'Clean Architecture', 'SOLID Principles', 'Design Patterns (Repository, Unit of Work)'] },
    { category: 'Databases and Security', skills: ['SQL Server', 'JWT and Refresh Tokens', 'ASP.NET Core Identity', 'Role-Based Authorization'] },
    { category: 'Tools and Deployment', skills: ['Git', 'GitHub', 'Postman', 'Swagger/OpenAPI', 'IIS', 'Web Deploy', 'Angular', 'Vercel'] }
  ] satisfies SkillGroup[],
  education: [
    { title: 'B.Sc. in Information Technology', institution: 'Zagazig University', period: '2020 — 2024', details: 'GPA: 3.45 / 4.0 · Graduated with High Distinction' },
    { title: 'ITI .NET Track (Professional Training)', institution: 'Information Technology Institute (ITI)', period: '2025' }
  ] satisfies EducationItem[],
  languages: ['Arabic (Native)', 'English (B2)'],
  militaryStatus: 'Completed',
  softSkills: ['Problem solving', 'Analytical thinking', 'Code review', 'Teamwork', 'Working independently', 'Communication']
} as const;

export type CvData = typeof cvData;
