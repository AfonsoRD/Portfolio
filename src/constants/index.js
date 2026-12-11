import {
  apple,
  fnac,
  fujitsu,
  smatched,
  trofa,
  vodafone,
  offerwall,
  find_a_car,
  myflix,
  meet
} from '../assets';

export const profileInfo = {
  name: 'Rui Afonso',
  role: 'Full-Stack Software Developer',
  location: 'Hamburg, Germany',
  email: 'afonso.r.dev@gmail.com',
  github: 'https://github.com/AfonsoRD',
  linkedin: '',
  currently: 'stuckeGROUP'
};

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'stack', title: 'Stack' },
  { id: 'projects', title: 'Projects' },
  { id: 'contact', title: 'Contact' }
];

export const highlights = [
  { value: '2+ yrs', label: 'Professional C# / .NET' },
  { value: '3', label: 'Platforms: desktop, web, device' },
  { value: '15 yrs', label: 'Working directly with clients' }
];

export const focusAreas = [
  {
    code: 'UI',
    title: 'Frontend & desktop',
    text: 'Cross-platform interfaces with Avalonia UI and WPF, and web frontends with React and TypeScript. Interfaces are where I spend most of my time.'
  },
  {
    code: 'API',
    title: 'Backend & data',
    text: 'Services built on ASP.NET Core, Entity Framework Core and SQL Server, with domain-driven models and unit tests.'
  },
  {
    code: 'HW',
    title: 'Devices & delivery',
    text: 'Firmware troubleshooting with the hardware side, and Docker containers that make the software run the same everywhere.'
  }
];

export const stack = [
  {
    group: 'Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS']
  },
  {
    group: 'Frontend & UI',
    items: ['Avalonia UI', 'WPF', 'MVVM', 'React', 'Next.js', 'Redux', 'Tailwind CSS', 'Three.js']
  },
  {
    group: 'Backend & data',
    items: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'Node.js', 'Express', 'MongoDB']
  },
  {
    group: 'Tooling & delivery',
    items: ['Docker', 'Git', 'GitHub Actions', 'xUnit', 'Visual Studio / Rider', 'Figma']
  },
  {
    group: 'Hardware',
    items: ['Firmware troubleshooting', 'Device communication', 'Electronics test tooling']
  }
];

export const experiences = [
  {
    title: 'Software Developer',
    company: 'Stucke Elektronik GmbH · stuckeGROUP',
    location: 'Hamburg, Germany · On-site',
    date: 'Apr 2024 — Present',
    current: true,
    points: [
      'Full-stack C# / .NET developer in an electronics manufacturing group, working on everything from user interface to database and device.',
      'Build cross-platform desktop applications with Avalonia UI and maintain and extend existing WPF applications (MVVM).',
      'Design backend services with ASP.NET Core, Entity Framework Core and SQL Server, including roles, permissions and domain logic covered by xUnit tests.',
      'Package and run services in Docker containers, and troubleshoot firmware together with the hardware team.'
    ],
    tags: ['C#', '.NET', 'Avalonia UI', 'WPF', 'ASP.NET Core', 'EF Core', 'Docker']
  },
  {
    title: 'React Front-End Developer (Internship)',
    company: 'Smatched GmbH',
    logo: smatched,
    date: 'Oct 2023 — Jan 2024',
    points: [
      'Built responsive pages that work reliably on desktop, tablet and mobile.',
      'Worked closely with UX/UI designers and other developers to integrate features smoothly.',
      'Brought new ideas to product meetings to improve usability and design.'
    ],
    tags: ['React', 'JavaScript', 'CSS']
  }
];

export const earlierCareer = [
  { title: 'AppleCare Technical Advisor', company: 'Apple', logo: apple, date: '2023 — 2024' },
  { title: 'Service Desk Agent', company: 'Fujitsu', logo: fujitsu, date: '2021' },
  { title: 'Client Manager', company: 'Hospital Trofa Saúde', logo: trofa, date: '2019 — 2021' },
  { title: 'Department Store Salesperson', company: 'FNAC Portugal', logo: fnac, date: '2018 — 2019' },
  { title: 'Call Center Operator', company: 'Vodafone Portugal', logo: vodafone, date: '2016 — 2017' }
];

export const projects = [
  {
    name: 'Offerwall Monetization',
    description:
      'An in-app offerwall where users earn rewards for completing actions and publishers earn revenue. Built during my internship at Smatched.',
    tags: ['React', 'JavaScript', 'CSS', 'Firestore'],
    image: offerwall,
    source_code_link: '',
    website_link: 'https://www.offerwallmonetization.com/'
  },
  {
    name: 'Find-a-Car',
    description:
      'A car rental app built with Next.js 13 and the App Router, with server-side rendering, search, filtering and SEO-friendly metadata.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    image: find_a_car,
    source_code_link: 'https://github.com/AfonsoRD/find_a_car',
    website_link: 'https://find-a-car.vercel.app/'
  },
  {
    name: 'myFlix',
    description:
      'A MERN single-page app for browsing movies, directors and genres, with accounts, profile editing and favourites.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: myflix,
    source_code_link: 'https://github.com/AfonsoRD/myFlix-client',
    website_link: 'https://myflix-by-afonsord.netlify.app/login'
  },
  {
    name: 'LEET',
    description:
      'A serverless progressive web app, hosted on AWS and built test-first, that lists coding events worldwide from the Google Calendar API.',
    tags: ['React', 'PWA', 'AWS Lambda', 'TDD'],
    image: meet,
    source_code_link: 'https://github.com/AfonsoRD/meet',
    website_link: 'https://afonsord.github.io/meet/'
  }
];
