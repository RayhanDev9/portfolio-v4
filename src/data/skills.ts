import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages & Core',
    description: 'Fundamental programming languages and core web standards',
    skills: [
      { name: 'TypeScript', icon: '/icons/tech/languages/typescript.svg' },
      { name: 'JavaScript', icon: '/icons/tech/languages/javascript.svg' },
      { name: 'HTML5', icon: '/icons/tech/languages/html-5.svg' },
      { name: 'CSS3', icon: '/icons/tech/languages/css-3.svg' },
      { name: 'AJAX', icon: '/icons/tech/languages/ajax.svg' },
      { name: 'C++', icon: '/icons/tech/languages/cplusplus.svg' },
    ],
  },
  {
    title: 'Frameworks & Routing',
    description: 'Reactive component frameworks and client-side routing architectures',
    skills: [
      { name: 'React', icon: '/icons/tech/frameworks/react.svg' },
      { name: 'Next.js', icon: '/icons/tech/frameworks/nextjs.svg' },
      { name: 'React Native', icon: '/icons/tech/frameworks/react-native.svg' },
      { name: 'Vue.js', icon: '/icons/tech/frameworks/vue.svg' },
      { name: 'React Router', icon: '/icons/tech/frameworks/react-router.svg' },
      { name: 'Vue Router', icon: '/icons/tech/frameworks/vue-router.svg' },
    ],
  },
  {
    title: 'State & Data Management',
    description: 'Global state containers, server-state caching, and schema validation',
    skills: [
      { name: 'Zustand', icon: '/icons/tech/state-data/zustand.svg' },
      { name: 'Redux Toolkit', icon: '/icons/tech/state-data/redux.svg' },
      { name: 'Pinia', icon: '/icons/tech/state-data/pinia.svg' },
      { name: 'TanStack Query', icon: '/icons/tech/state-data/react-query.svg' },
      { name: 'Zod', icon: '/icons/tech/state-data/zod.svg' },
      { name: 'Axios', icon: '/icons/tech/state-data/axios.svg' },
    ],
  },
  {
    title: 'Styling & UI Systems',
    description: 'Design systems, responsive layouts, motion, and icon packages',
    skills: [
      { name: 'Tailwind CSS', icon: '/icons/tech/styling/tailwind.svg' },
      { name: 'styled-components', icon: '/icons/tech/styling/styled-components.svg' },
      { name: 'Framer Motion', icon: '/icons/tech/styling/framer-motion.svg' },
      { name: 'Sass', icon: '/icons/tech/styling/sass.svg' },
      { name: 'Bootstrap', icon: '/icons/tech/styling/bootstrap-4.svg' },
      { name: 'Lucide Icons', icon: '/icons/tech/styling/lucide.svg' },
      { name: 'Responsive UI', icon: '/icons/tech/styling/responsive.svg' },
    ],
  },
  {
    title: 'Backend & Database',
    description: 'Server-side runtimes, REST API frameworks, and databases',
    skills: [
      { name: 'Node.js', icon: '/icons/tech/backend/nodejs.svg' },
      { name: 'Express.js', icon: '/icons/tech/backend/expressjs.svg' },
      { name: 'Hono', icon: '/icons/tech/backend/hono.svg' },
      { name: 'MongoDB', icon: '/icons/tech/backend/mongodb.svg' },
      { name: 'Supabase', icon: '/icons/tech/backend/supabase.svg' },
    ],
  },
  {
    title: 'Tools',
    description: 'Version control, build tools, API testing, IDEs, and deployment platforms',
    skills: [
      { name: 'Git', icon: '/icons/tech/tools/git.svg' },
      { name: 'GitHub', icon: '/icons/tech/tools/github.svg' },
      { name: 'Vite', icon: '/icons/tech/tools/vite.svg' },
      { name: 'VS Code', icon: '/icons/tech/tools/vscode.svg' },
      { name: 'Postman', icon: '/icons/tech/tools/postman.svg' },
      { name: 'Vercel', icon: '/icons/tech/tools/vercel.svg' },
      { name: 'Dev-C++', icon: '/icons/tech/tools/dev-c++.svg' },
    ],
  },
];
