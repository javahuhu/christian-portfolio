import kismetPreview from '../assets/projects/kismet.webp'
import kismetSignIn from '../assets/projects/kismet-sign-in.webp'
import kismetCreateProfile from '../assets/projects/kismet-create-profile.webp'
import kismetMatches from '../assets/projects/kismet-matches.webp'
import kismetMessages from '../assets/projects/kismet-messages.webp'
import kismetProfile from '../assets/projects/kismet-profile.webp'
import kpopPreview from '../assets/projects/kpop-on.webp'
import kpopShopPreview from '../assets/projects/kpop-shop.webp'
import kpopArtistsPreview from '../assets/projects/kpop-artists.webp'
import kpopSeventeenShopPreview from '../assets/projects/kpop-seventeen-shop.webp'
import petsympPreview from '../assets/projects/petsymp.webp'
import petsympDogSelection from '../assets/projects/petsymp-dog-selection.webp'
import petsympCatSelection from '../assets/projects/petsymp-cat-selection.webp'
import petsympBreedSelection from '../assets/projects/petsymp-breed-selection.webp'
import petsympResultsList from '../assets/projects/petsymp-results-list.webp'
import petsympIllnessDetails from '../assets/projects/petsymp-illness-details.webp'
import petsympChart from '../assets/projects/petsymp-chart.webp'
import taskmasterPreview from '../assets/projects/taskmaster.webp'
import taskmasterHome from '../assets/projects/taskmaster-home.webp'
import taskmasterSignIn from '../assets/projects/taskmaster-sign-in.webp'
import { projectStories } from './projectStories'

export const profile = {
  name: 'Christian Paul Gelera',
  shortName: 'Christian Gelera',
  role: 'Full-Stack Software Developer',
  email: 'cgelera3@gmail.com',
  phone: '09926675751',
  location: 'Caloocan City, Philippines',
  github: 'https://github.com/javahuhu',
  summary: 'I build web and mobile applications with Flutter, connect them to FastAPI services and deploy them on Linux. I’m also exploring how machine learning can help explain predictions.',
  about: 'Full-stack developer experienced in enterprise ERP modules, high-throughput RESTful APIs, Clean Architecture, BLoC/Cubit state management, database optimization, and Linux server deployment.',
}

const mobileProjects = [
  {
    title: 'PetSymp',
    subtitle: 'AI-Based Pet Illness Classification',
    description: 'PetSymp turns pet details and observed symptoms into a guided assessment. It combines Forward Chaining, Gradient Boosting, and AdaBoost to rank possible illnesses, presents the scores in comparison charts, and saves assessment history for each dog or cat.',
    tags: ['Flutter', 'FastAPI', 'Python', 'Firebase', 'Machine Learning'],
    image: petsympPreview,
    images: [
      { src: petsympPreview, caption: 'Welcome screen', alt: 'PetSymp welcome screen with a dog holding a first aid kit' },
      { src: petsympDogSelection, caption: 'Choose a dog', alt: 'PetSymp companion selection with a dog selected' },
      { src: petsympCatSelection, caption: 'Choose a cat', alt: 'PetSymp companion selection with a cat selected' },
      { src: petsympBreedSelection, caption: 'Choose a breed', alt: 'PetSymp cat breed selection with search, breed cards, and a continue button' },
      { src: petsympResultsList, caption: 'Illness results', alt: 'PetSymp results list showing possible cat illnesses with age, size, and illness type' },
      { src: petsympIllnessDetails, caption: 'Illness details', alt: 'PetSymp illness information with expandable severity, treatment, causes, and prevention sections' },
      { src: petsympChart, caption: 'Confidence comparison', alt: 'PetSymp chart comparing Forward Chaining, Gradient Boosting, and AdaBoost scores for a ranked illness', aspectRatio: '556 / 822' },
    ],
    repositoryUrl: 'https://github.com/PetSymp-Team/PetSymp',
  },

]

const webProjects = [
  {
    title: 'Kismet Dating Platform',
    description: 'Kismet brings the dating journey into one web experience: create a profile, discover people, respond to pending likes, and start a conversation when interest is mutual. Dedicated discovery, matches, and messaging views keep each stage easy to follow.',
    tags: ['Flutter', 'TypeScript', 'MongoDB'],
    image: kismetPreview,
    images: [
      { src: kismetPreview, caption: 'Landing page', alt: 'Kismet dating platform landing page' },
      { src: kismetSignIn, caption: 'Sign in', alt: 'Kismet welcome back screen with email, password, and Google sign-in options' },
      { src: kismetCreateProfile, caption: 'Create your profile', alt: 'Kismet profile creation form with photo, name, age, and biography fields' },
      { src: kismetMatches, caption: 'Matches', alt: 'Kismet matches page with a profile preview and skip and like actions' },
      { src: kismetMessages, caption: 'Messages', alt: 'Kismet messaging screen with a match list and conversation' },
      { src: kismetProfile, caption: 'Profile details', alt: 'Kismet profile showing a biography, interests, personality, and motivations' },
    ],
    repositoryUrl: 'https://github.com/javahuhu/Dating-App',
  },
  {
    title: 'TaskMaster',
    description: 'TaskMaster is a collaborative planning workspace designed for the Philippine School of Business Administration. Teams can define projects, invite members with roles, set deadlines and priorities, and track tasks through To-Do, Doing, and Done.',
    tags: ['Web App', 'Task Management', 'Dark Mode'],
    image: taskmasterPreview,
    images: [
      { src: taskmasterPreview, caption: 'Create an account', alt: 'TaskMaster account creation screen' },
      { src: taskmasterHome, caption: 'Welcome page', alt: 'TaskMaster welcome page with register and login buttons' },
      { src: taskmasterSignIn, caption: 'Sign in', alt: 'TaskMaster sign-in form with username, password, and password recovery' },
    ],
  },
  {
    title: 'KPOP On!',
    description: 'KPOP-ON is a React storefront built around five K-pop artists. Visitors can explore artist profiles and releases, browse albums and merchandise, and move from product discovery through a cart and checkout flow, with layouts documented for desktop and mobile.',
    tags: ['React', 'JavaScript', 'E-Commerce'],
    image: kpopPreview,
    images: [
      { src: kpopPreview, caption: 'Artist discovery', alt: 'KPOP-ON artist landing page featuring LE SSERAFIM' },
      { src: kpopShopPreview, caption: 'Merchandise shop', alt: 'KPOP-ON shop with albums and merchandise', crop: 'shop-document' },
      { src: kpopArtistsPreview, caption: 'Artist directory', alt: 'KPOP-ON artist directory featuring LE SSERAFIM, aespa, SEVENTEEN, TWICE, and TREASURE' },
      { src: kpopSeventeenShopPreview, caption: 'SEVENTEEN shop', alt: 'KPOP-ON SEVENTEEN shop with a light stick, photo cards, binder, and album' },
    ],
    repositoryUrl: 'https://github.com/javahuhu/KPOP-On',
  },
]

export const stackGroups = [
  {
    title: 'Languages',
    items: [
      'Dart',
      'Python',
      'JavaScript',
      'TypeScript',
      'Swift',
    ],
  },
  {
    title: 'Frameworks',
    items: [
      'Flutter',
      'FastAPI',
      'Flask',
      'React',
      'BLoC / Cubit',
    ],
  },
  {
    title: 'Databases',
    items: [
      'MySQL',
      'MariaDB',
      'MongoDB',
      'SQLite',
      'Firebase',
      'Supabase',
    ],
  },
  {
    title: 'Development Tools',
    items: [
      'Git',
      'GitHub',
      'GitLab CI/CD',
      'VS Code',
      'Android Studio',
      'Figma',
    ],
  },
  {
    title: 'Delivery & Platforms',
    items: [
      'Docker',
      'Ubuntu',
      'Nginx',
      'Postman',
      'Google Play',
      'App Store',
    ],
  },
]

export const additionalSkills = [
  'SQL',
  'Scikit-Learn',
  'Firebase Authentication',
  'Cloud Firestore',
  'Firebase Storage',
  'Xcode',
  'Provider',
  'Riverpod',
  'React Hooks',
  'RESTful API Development',
  'Clean Architecture',
  'MVC',
  'MVVM',
  'SQL Query Optimization',
  'SSH',
]

// Display order and preview treatment are shared by the gallery and detail view.
export const projects = [
  {
    id:'businessware', title:'Businessware', category:'Web & mobile', subtitle:'Enterprise resource planning',
    description:'I build Flutter screens and FastAPI services for inventory, ticketing, reporting and multi-stage approvals at Amici Mercantile.',
    tags:['Flutter','FastAPI','MySQL'], images:[],
    story:{
      domain:'Internal product · Amici Mercantile Inc.',
      summary:'An ERP platform for inventory, ticketing, reports and approval workflows across web and mobile.',
      challenge:'A request may pass through several people before approval. Both the mobile app and web interface need to reflect the same transaction and validation rules.',
      workflow:[
        {title:'Consistent screens', text:'I built reusable Flutter components and used BLoC and Cubit to separate interface state from business rules.'},
        {title:'Shared services', text:'I developed FastAPI endpoints and integrated them with Flutter for filtering, validation and synchronization.'},
        {title:'Reporting and delivery', text:'I optimized MySQL queries, indexes and stored procedures and deployed containerized applications on Ubuntu.'},
      ],
      note:'Businessware is internal. The diagram shows the technology stack. Product screens and company data are private.',
    },
  },
  { ...webProjects[0], id: 'kismet', title: 'Kismet', category: 'Web', subtitle: 'From first profile to first conversation.', imageAlt: 'Kismet landing page with a dating illustration and sign-up navigation' },
  { ...webProjects[2], id: 'kpop-on', title: 'KPOP-ON', category: 'Web', subtitle: 'From favorite artists to the shopping cart.', imageAlt: 'KPOP-ON artist landing page featuring LE SSERAFIM' },
  { ...mobileProjects[0], id: 'petsymp', category: 'Mobile', subtitle: 'From observed symptoms to clearer insights.', imageAlt: 'PetSymp welcome screen with a dog holding a first aid kit' },
  { ...webProjects[1], id: 'taskmaster', title: 'TaskMaster', category: 'Web', subtitle: 'From a shared goal to visible progress.', imageAlt: 'TaskMaster account creation page with project collaboration notes' },
].map(project => ({ ...project, story: project.story ?? projectStories[project.id] }))
