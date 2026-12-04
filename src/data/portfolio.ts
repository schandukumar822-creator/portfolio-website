export interface EducationItem {
  degree: string;
  institution: string;
  metricLabel: string;
  metricValue: string;
  period: string;
  details: string;
}

export interface SkillItem {
  name: string;
  category: string;
  description: string;
  usage: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  demoType: 'cli' | 'todo';
}

export const PROFILE = {
  name: 'Chandu S',
  title: 'B.Tech AIML Student',
  institution: 'REVA University',
  intro:
    'A motivated Artificial Intelligence and Machine Learning student who enjoys building simple, useful projects with Python and web technologies.',
  aboutParagraphs: [
    'I am currently pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at REVA University, maintaining a CGPA of 8.6. My academic journey has built a strong foundation in problem-solving, algorithmic thinking, and clean software construction.',
    'Beyond coursework, I enjoy turning everyday problems into practical, focused software—whether that is a fast Python command-line utility for tracking daily expenses or an interactive web application with full CRUD workflows. I value readable code, version control discipline with Git and GitHub, and interfaces that remain clear on every screen size.',
  ],
  resumePath: 'Chandu_S_Resume.pdf',
  heroImage: '/src/assets/images/hero_aiml_workspace_1796363615608.jpg',
  heroImageAlt: 'Minimalist dark study desk with laptop displaying geometric vector graphics and mechanical keyboard',
  contact: {
    email: 'schandukumar822@gmail.com',
    github: 'https://github.com/schandukumar822-creator',
    githubHandle: 'github.com/schandukumar822-creator',
    linkedin: 'https://www.linkedin.com/in/s-chandu-kumar-8530573b4',
    linkedinHandle: 'linkedin.com/in/s-chandu-kumar-8530573b4',
  },
};

export const HERO_METRICS = [
  {value: '8.6', label: 'B.Tech AIML CGPA'},
  {value: '75%', label: 'Class XII Aggregate'},
  {value: '82%', label: 'Class X Aggregate'},
  {value: '02', label: 'Featured Projects'},
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'REVA University',
    metricLabel: 'CGPA',
    metricValue: '8.6',
    period: 'Undergraduate',
    details:
      'Focused on Python programming, data structures, artificial intelligence principles, machine learning fundamentals, and applied software development.',
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'Pre-University / Higher Secondary',
    metricLabel: 'Score',
    metricValue: '75%',
    period: 'Higher Secondary',
    details:
      'Completed senior secondary studies with emphasis on mathematics, physics, and analytical problem-solving.',
  },
  {
    degree: 'Class X (Secondary School)',
    institution: 'Secondary Education',
    metricLabel: 'Score',
    metricValue: '82%',
    period: 'Secondary',
    details:
      'Built strong academic fundamentals in mathematics, science, and logical reasoning.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming & Scripting',
    description:
      'Primary language for command-line tools, data handling, algorithmic problem solving, and AIML coursework.',
    usage: 'CLI Utilities · Logic · AIML Foundations',
  },
  {
    name: 'HTML',
    category: 'Web Structure',
    description:
      'Semantic document markup engineered for clear content hierarchy, accessibility, and clean browser rendering.',
    usage: 'Semantic Markup · Accessibility',
  },
  {
    name: 'CSS',
    category: 'Layout & Styling',
    description:
      'Responsive grid and flexbox layouts, dark theme systems, typography scale, and smooth interaction transitions.',
    usage: 'Responsive Design · Dark UI Craft',
  },
  {
    name: 'Git',
    category: 'Version Control',
    description:
      'Tracking code history, committing clean incremental changes, branching, and managing local repositories reliably.',
    usage: 'Branching · Commit Discipline',
  },
  {
    name: 'GitHub',
    category: 'Collaboration & Hosting',
    description:
      'Publishing open-source repositories, documenting project setup with clear READMEs, and sharing code.',
    usage: 'Repositories · Open-Source Workflow',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-tracker',
    index: '01',
    title: 'Expense Tracker',
    subtitle: 'Python · Command-Line Application',
    description:
      'A Python command-line application to record daily expenses cleanly and immediately view calculated spending totals from the terminal.',
    highlights: [
      'Fast terminal prompt workflow to add itemized expenses with category and amount',
      'Instant running total calculation and structured expense summary output',
      'Clean, modular Python code organized for straightforward maintenance',
    ],
    stack: ['Python', 'CLI', 'Git', 'GitHub'],
    image: '/src/assets/images/project_expense_cli_1796363614868.jpg',
    imageAlt: 'Laptop displaying dark monochrome command-line terminal beside a slate notebook and brass pen',
    githubUrl: 'https://github.com/chandukumar182/expense-tracker',
    demoType: 'cli',
  },
  {
    id: 'todo-list',
    index: '02',
    title: 'To-Do List',
    subtitle: 'Web App · Full CRUD · Google AI Studio',
    description:
      'A responsive web application featuring complete Create, Read, Update, and Delete (CRUD) task management operations, built using Google AI Studio.',
    highlights: [
      'Create new tasks, read filtered lists, edit existing items inline, and delete completed tasks',
      'Clean dark-surface UI designed for frictionless daily task organization',
      'Built iteratively using Google AI Studio with responsive desktop and mobile layouts',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Google AI Studio'],
    image: '/src/assets/images/project_todo_interface_1796363615715.jpg',
    imageAlt: 'Tablet on dark basalt surface showing a clean dark-mode task checklist interface',
    demoType: 'todo',
  },
];
