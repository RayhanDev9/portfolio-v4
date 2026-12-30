import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages & Core Tools',
    description: 'Fundamental languages, modern build tools, and version control',
    skills: [
      { name: 'TypeScript', icon: '/icons/tech/typescript.svg' },
      { name: 'JavaScript', icon: '/icons/tech/javascript.svg' },
      { name: 'HTML5', icon: '/icons/tech/html-5.svg' },
      { name: 'CSS3', icon: '/icons/tech/css-3.svg' },
      { name: 'AJAX', icon: '/icons/tech/ajax.svg' },
      { name: 'Vite', icon: '/icons/tech/vite.svg' },
      { name: 'Git', icon: '/icons/tech/git.svg' },
      { name: 'GitHub', icon: '/icons/tech/github.svg' },
      { name: 'C++', icon: '/icons/tech/cplusplus.svg' },
    ],
  },
  {
    title: 'Frameworks & Routing',
    description: 'Reactive component frameworks and client-side routing architectures',
    skills: [
      { name: 'React', icon: '/icons/tech/react.svg' },
      { name: 'Next.js', icon: '/icons/tech/nextjs.svg' },
      { name: 'React Native', icon: '/icons/tech/react-native.svg' },
      { name: 'Vue.js', icon: '/icons/tech/vue.svg' },
      { name: 'React Router', icon: '/icons/tech/react-router.svg' },
      { name: 'Vue Router', icon: '/icons/tech/vue-router.svg' },
    ],
  },
  {
    title: 'State & Data Management',
    description: 'Global state containers, server-state caching, and schema validation',
    skills: [
      { name: 'Zustand', icon: '/icons/tech/zustand.svg' },
      { name: 'Redux Toolkit', icon: '/icons/tech/redux.svg' },
      { name: 'Pinia', icon: '/icons/tech/pinia.svg' },
      { name: 'TanStack Query', icon: '/icons/tech/react-query.svg' },
      { name: 'Zod', icon: '/icons/tech/zod.svg' },
      { name: 'Axios', icon: '/icons/tech/axios.svg' },
    ],
  },
  {
    title: 'Styling & UI Systems',
    description: 'Design systems, responsive layouts, motion, and icon packages',
    skills: [
      { name: 'Tailwind CSS', icon: '/icons/tech/tailwind.svg' },
      { name: 'styled-components', icon: '/icons/tech/styled-components.svg' },
      { name: 'Framer Motion', icon: '/icons/tech/framer-motion.svg' },
      { name: 'Sass', icon: '/icons/tech/sass.svg' },
      { name: 'Bootstrap', icon: '/icons/tech/bootstrap-4.svg' },
      { name: 'Lucide Icons', icon: '/icons/tech/lucide.svg' },
      { name: 'Responsive UI', icon: '/icons/tech/responsive.svg' },
    ],
  },
  {
    title: 'Backend & Database',
    description: 'Server-side runtimes, REST API frameworks, and NoSQL databases',
    skills: [
      { name: 'Node.js', icon: '/icons/tech/nodejs.svg' },
      { name: 'Express.js', icon: '/icons/tech/expressjs.svg' },
      { name: 'Hono', icon: '/icons/tech/hono.svg' },
      { name: 'MongoDB', icon: '/icons/tech/mongodb.svg' },
    ],
  },
];
