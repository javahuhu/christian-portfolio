import { projects, profile } from './portfolioData'
import { education } from './experience'

export const chapters = [
  {
    id: 'home',
    at: 0,
    seek: 0,
    label: 'Introduction',
    accent: 'part of me.',
    copy: 'I’m Christian Gelera, a software developer and aspiring AI engineer. I build web and mobile tools that help people get work done.',
  },
  { id: 'core', joint: 'Core', at: 0.065, seek: 0.11, title: 'Built by ', accent: 'Christian.' },
  { id: 'intelligence', joint: 'Head', at: 0.14, seek: 0.22, title: 'Built to ', accent: 'think.' },
  { id: 'creation', joint: 'Arm_R', at: 0.3, seek: 0.391, title: 'Built to ', accent: 'create.' },
  { id: 'engineering', joint: 'Arm_L', at: 0.48, seek: 0.56, title: 'Built to ', accent: 'solve.' },
  {
    id: 'foundation',
    joint: 'Leg_R',
    at: 0.64,
    seek: 0.72,
    title: 'Built through ',
    accent: 'experience.',
  },
  { id: 'infrastructure', joint: 'Leg_L', at: 0.74, seek: 0.765, title: 'Built to ', accent: 'ship.' },
  { id: 'learning', joint: 'Foot_L', at: 0.795, seek: 0.83, title: 'Built on ', accent: 'learning.' },
  {
    id: 'activation',
    at: 0.86,
    seek: 1,
    label: 'Completed',
    accent: 'next.',
    copy: 'I’m Christian Gelera. I build practical software and explore how people can understand and use AI.',
  },
]

const backend = ['FastAPI', 'Python', 'MySQL']
const delivery = ['GitLab CI/CD', 'Docker', 'Ubuntu']

export const modules = {
  Head: {
    label: 'Head',
    title: 'AI & Intelligence',
    practice:
      'PetSymp compares Gradient Boosting and AdaBoost with a rule-based method called Forward Chaining.',
    icon: 'cpu',
    projects: ['petsymp'],
    skills: ['Python', 'Scikit-Learn', 'Gradient Boosting', 'AdaBoost'],
    approach:
      'I’m an aspiring AI engineer. In PetSymp, I worked on a team exploring how rule-based reasoning and machine learning can help explain a ranked result.',
  },
  Core: {
    label: 'Core',
    title: 'About Me',
    icon: 'layers',
    practice: 'I’m a software developer and aspiring AI engineer based in ' + profile.location + '.',
    approach: profile.summary,
    link: '#about',
    action: 'About Christian',
  },
  Arm_R: {
    label: 'Right Arm',
    title: 'Frontend & Mobile',
    practice:
      'At Amici, I use Flutter and Dart for mobile and web workflows. I used React to build search and discovery features at moodLearning.',
    icon: 'mobile',
    projects: ['businessware', 'kismet', 'petsymp', 'kpop-on', 'taskmaster'],
    contributions: [
      'Reusable Flutter components',
      'BLoC and Cubit state management',
      'REST API integration',
    ],
    skills: ['Flutter', 'Dart', 'BLoC / Cubit', 'React', 'JavaScript'],
    approach:
      'I build reusable Flutter components for web and mobile, keep business logic separate with BLoC or Cubit, and connect the screens to REST APIs. At moodLearning, I built React search filters and interactive media views.',
  },
  Arm_L: {
    label: 'Left Arm',
    title: 'Backend & Systems',
    practice:
      'I use Python and FastAPI to serve inventory and approval data from MySQL to Flutter clients.',
    icon: 'code',
    projects: ['businessware', 'petsymp'],
    contributions: ['FastAPI transaction validation', 'MySQL reporting and indexing'],
    tools: backend,
    skills: [...backend, 'REST APIs'],
    approach:
      'For Businessware I connect Flutter to FastAPI services, validate transactions and tune MySQL indexes, queries and stored procedures for reporting.',
  },
  Leg_R: {
    label: 'Right Leg',
    title: 'Experience',
    icon: 'work',
    practice:
      'I started with React interfaces at moodLearning. At Amici, I work across the stack, from Flutter to Linux deployment.',
    link: '#experience',
    action: 'View responsibilities',
  },
  Leg_L: {
    label: 'Left Leg',
    title: 'DevOps & Infrastructure',
    practice:
      'At Amici, I manage dependencies and deployment on Ubuntu with Docker. My delivery toolkit also includes GitLab CI/CD and Nginx.',
    short: 'DevOps & Infra',
    icon: 'branch',
    projects: ['businessware'],
    contributions: ['Docker containers on Ubuntu', 'Production troubleshooting'],
    tools: delivery,
    skills: [...delivery, 'SSH', 'Nginx'],
    approach:
      'I package services with Docker, configure Ubuntu servers and troubleshoot production deployments at Amici.',
  },
  Foot_L: {
    label: 'Feet',
    title: 'Education',
    icon: 'school',
    practice: 'I earned my ' + education.degree + ' at the ' + education.school + '.',
    link: '#education',
    action: 'View education',
  },
}
export const byId = Object.fromEntries(projects.map((p) => [p.id, p]))
export const cv = '/Christian-Paul-Gelera-Resume.pdf'
