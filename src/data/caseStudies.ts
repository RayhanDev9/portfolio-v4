export interface CaseStudyArchitecture {
  title: string;
  reason: string;
}

export interface CodeSnippetData {
  title: string;
  filename: string;
  language: string;
  code: string;
  explanation: string;
}

export interface CaseStudyDetail {
  projectId: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: CaseStudyArchitecture[];
  keyFeatures: string[];
  metricsOrLearnings: string;
  codeSnippet?: CodeSnippetData;
}

export const caseStudiesData: Record<string, CaseStudyDetail> = {
  'kanban-management': {
    projectId: 'kanban-management',
    tagline: 'Multi-division Kanban task management system with strict API isolation, Hono, and Drizzle ORM MySQL.',
    problem:
      'Cross-division teams need separate task workspaces so tasks, internal discussions, and deadline calendars never leak across divisions, while platform administrators still need centralized control.',
    solution:
      'Built a fullstack application with team collaborators (Nikita & Bayu) using Next.js 15 App Router, Zustand, and Zod on the frontend, paired with Hono + Drizzle ORM + MySQL on the backend with division_id isolation enforced down to composite foreign keys.',
    architecture: [
      {
        title: 'Multi-Division Isolation & Composite Foreign Keys',
        reason:
          'Enforces strict data isolation between divisions at both API middleware and the 8-table MySQL schema level using composite foreign keys on division_id.',
      },
      {
        title: '3-Role RBAC & HttpOnly Session Security',
        reason:
          'Separates platform_admin, division_admin, and member access using HttpOnly cookies (SHA-256 session tokens), Argon2id password hashing, login rate limiting, and CORS/CSRF validation.',
      },
    ],
    keyFeatures: [
      '3-column Kanban board (To Do, In Progress, Done) with drag-and-drop and automatic Done status locking until subtask checklists reach 100%.',
      'Deadline calendar (/calendar) with monthly and weekly views separating scheduled and unscheduled tasks.',
      'Division discussion room (/discussions) with polling updates, quote replies, @mention autocomplete, and unread indicators.',
      'Member management, time-limited invite onboarding (/members, /register-invite), and a platform_admin console.',
    ],
    metricsOrLearnings:
      'Implemented a structured FE/BE monorepo, strict TypeScript contracts between Hono + Zod validators and Next.js App Router, and Git-based team workflows.',
  },
  'the-wild-oasis': {
    projectId: 'the-wild-oasis',
    tagline: 'Cabin reservation platform built with Next.js App Router, Supabase, and NextAuth v5.',
    problem:
      'Guests need a reliable cabin booking flow without date conflicts, backed by secure authentication and a dedicated area to manage or update active reservations.',
    solution:
      'Built a fullstack app using Next.js 16 App Router and React 19 Server Components. Connected Supabase as the PostgreSQL backend, NextAuth v5 for guest sessions, and react-day-picker with date-fns for accurate stay date calculations.',
    architecture: [
      {
        title: 'Next.js App Router & Server Actions',
        reason:
          'Uses React Server Components for fast server-side cabin rendering and Server Actions for safe reservation mutations without separate API boilerplate.',
      },
      {
        title: 'NextAuth v5 & Supabase Integration',
        reason:
          'Protects /account routes with NextAuth session middleware and syncs guest profiles and reservation history directly with Supabase PostgreSQL.',
      },
    ],
    keyFeatures: [
      'Interactive cabin catalogue with guest capacity filters and amenity details.',
      'Real-time booking calendar that automatically blocks already-reserved dates.',
      'Protected guest area to view, edit, and delete reservations.',
      'Google/OAuth authentication powered by NextAuth v5.',
    ],
    metricsOrLearnings:
      'Strengthened practical understanding of Next.js App Router, Server vs Client Component boundaries, and Server Actions for data mutations.',
  },
  'uang-kas-kampus': {
    projectId: 'uang-kas-kampus',
    tagline: 'Fullstack class treasury management system with multi-semester tracking and real-time mutation audits.',
    problem:
      'Manual class treasury tracking often causes balance discrepancies, makes semester transitions messy, hides expense details, and slows down student payment recaps.',
    solution:
      'Built a fullstack web app (Vue 3 + Node.js/Express) with TanStack Query for reactive data caching. Implemented real-time net balance calculation, treasurer PIN authentication, an interactive cash-flow audit drawer, and Excel spreadsheet import/export.',
    architecture: [
      {
        title: 'Multi-Semester Context & Selective Query Invalidation',
        reason:
          'Separates records per academic semester and automatically refetches treasury, expense, and history queries right after a mutation succeeds.',
      },
      {
        title: 'Modular Vue 3 Composables (useKas, usePengeluaran, useSemester)',
        reason:
          'Isolates business logic and API contracts into standalone modules, keeping UI components declarative and easy to maintain.',
      },
      {
        title: 'Secured Express REST API with Header PIN Authentication',
        reason:
          'Protects critical mutations (recording expenses and switching active semesters) using treasurer PIN verification via the x-admin-pin header.',
      },
      {
        title: 'Automated Spreadsheet Parsing & Export Engine',
        reason:
          'Processes .xlsx/.csv uploads in the browser and server for bulk student data migration with instant row validation.',
      },
    ],
    keyFeatures: [
      'Real-time net balance calculation: (Student Dues + Other Income) - Total Expenses.',
      'Archive management and active multi-semester switcher without page reloads.',
      'Cash-in and cash-out audit trail via an interactive history drawer.',
      'Import and export class treasury recaps to Microsoft Excel (.xlsx) format.',
      'Responsive dual view: numbered data tables on desktop and interactive cards on mobile.',
    ],
    metricsOrLearnings:
      'Query caching and selective invalidation cut data update wait times to under 200ms whenever the treasurer records a new transaction.',
    codeSnippet: {
      title: 'Composable Architecture: Expense Management (Cash Out)',
      filename: 'src/composables/usePengeluaran.js',
      language: 'javascript',
      code: `import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query';
import axios from 'axios';

export function usePengeluaran(semesterId) {
  const queryClient = useQueryClient();

  const pengeluaranQuery = useQuery({
    queryKey: ['pengeluaran', semesterId],
    queryFn: async () => {
      const res = await axios.get('/api/pengeluaran', {
        params: { semesterId: semesterId.value },
      });
      return res.data;
    },
  });

  const createPengeluaran = useMutation({
    mutationFn: (newExpense) =>
      axios.post('/api/pengeluaran', newExpense.payload, {
        headers: { 'x-admin-pin': newExpense.pin },
      }),
    onSuccess: () => {
      // Invalidate related queries so net balance syncs immediately
      queryClient.invalidateQueries(['pengeluaran']);
      queryClient.invalidateQueries(['kas']);
      queryClient.invalidateQueries(['history']);
    },
  });

  return { pengeluaranQuery, createPengeluaran };
}`,
      explanation:
        'The usePengeluaran composable manages fetching and mutating outgoing expenses reactively while automatically invalidating net balance caches when a new transaction is saved.',
    },
  },
  'dapur-rasa': {
    projectId: 'dapur-rasa',
    tagline: 'Culinary e-commerce app with instant search and state caching.',
    problem:
      'A food catalogue app needs instant item search without heavy re-renders, persistent cart state across routes, and fewer redundant network requests for relatively static menu data.',
    solution:
      'Built a reactive interface with Vue 3 Composition API. Cart state is managed modularly via a Pinia store, while menu fetching and caching are handled by TanStack Vue Query with stale-while-revalidate.',
    architecture: [
      {
        title: 'Vue 3 Composition API & Composables',
        reason:
          'Separates search, category filtering, and pagination logic into isolated composables, keeping presentational components lean.',
      },
      {
        title: 'Pinia Modular Store',
        reason:
          'Provides full TypeScript type safety without Vuex mutation boilerplate, plus automatic local storage synchronization.',
      },
      {
        title: 'TanStack Vue Query',
        reason:
          'Reduces network calls by up to 60% through smart in-memory caching, background refetching on window focus, and standardized loading/error states.',
      },
      {
        title: 'Vue Router Navigation Guards',
        reason:
          'Validates route parameters before rendering menu and checkout pages.',
      },
    ],
    keyFeatures: [
      'Instant search with real-time multi-category filtering.',
      'Cart management with live quantity and total price calculation.',
      'Menu query caching with background revalidation.',
      'Mobile-to-desktop responsive layout with an adaptive grid.',
    ],
    metricsOrLearnings:
      'Extracting filter logic into standalone composables simplified functional testing and cut UI logic duplication by 40%.',
    codeSnippet: {
      title: 'State Architecture: Pinia Shopping Cart Store',
      filename: 'src/stores/cart.ts',
      language: 'typescript',
      code: `import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CartItem, MenuItem } from '@/types';

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);

  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  );

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  function addItem(item: MenuItem) {
    const existing = items.value.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.value.push({ ...item, quantity: 1 });
    }
  }

  function updateQuantity(id: string, delta: number) {
    const target = items.value.find((i) => i.id === id);
    if (!target) return;
    target.quantity += delta;
    if (target.quantity <= 0) {
      items.value = items.value.filter((i) => i.id !== id);
    }
  }

  return { items, totalCount, totalPrice, addItem, updateQuantity };
});`,
      explanation:
        'Uses Vue 3 Composition API inside Pinia for clean reactivity, full type safety without legacy Vuex mutations, and clear separation between cart state and UI.',
    },
  },

  'fast-react-pizza': {
    projectId: 'fast-react-pizza',
    tagline: 'Interactive pizza ordering system with live order tracking and global state sync.',
    problem:
      'A fast-food ordering flow requires instant item quantity updates, cart validation before checkout, multi-step navigation without reloads, and order status tracking by unique ID.',
    solution:
      'Built a React 18 Single Page Application (SPA) with Redux Toolkit to manage multi-level cart state. Integrated React Router v6 Data Loaders and Actions to handle menu fetching and order submission declaratively.',
    architecture: [
      {
        title: 'Redux Toolkit (RTK) Slice Pattern',
        reason:
          'Organizes cart state (add, update quantity, remove item, clear) into an independent slice with predictable reducers.',
      },
      {
        title: 'React Router Data Loaders & Actions',
        reason:
          'Decouples data fetching from component useEffect lifecycles and moves order form submission directly into route actions.',
      },
      {
        title: 'Tailwind CSS Utility Architecture',
        reason:
          'Keeps spacing and responsive breakpoints consistent for fast mobile ordering.',
      },
    ],
    keyFeatures: [
      'Live pizza quantity sync across the header and menu list.',
      'Order form with phone number validation and automatic geolocation.',
      'Real-time order status tracking page by order ID.',
      'Priority order toggle with automatic surcharge calculation.',
    ],
    metricsOrLearnings:
      'Using React Router Data Loaders eliminated request waterfalls and simplified asynchronous error boundary handling.',
  },

  'danu-satya': {
    projectId: 'danu-satya',
    tagline: 'Production portfolio website for a Graphic & Motion Designer.',
    problem:
      'The designer needed a dark-themed showcase platform that loads high-resolution graphic media without delaying initial rendering (LCP) and maintains sharp typography.',
    solution:
      'Built the portfolio with React 19, TypeScript, and Tailwind CSS v4. Optimized media assets to AVIF/WebP formats and configured a custom production domain.',
    architecture: [
      {
        title: 'React 19 & TypeScript Strict Mode',
        reason:
          'Ensures type stability for project metadata and media showcases, preventing runtime errors.',
      },
      {
        title: 'Tailwind CSS v4 Layout Engine',
        reason:
          'Uses modern CSS variables to build a dark theme palette with WCAG-compliant contrast.',
      },
      {
        title: 'Custom Domain & Production DNS',
        reason:
          'Configured A/CNAME DNS records and automatic SSL/TLS certificates for danusatya.my.id.',
      },
    ],
    keyFeatures: [
      'Responsive design gallery with an adaptive grid.',
      'High-resolution media previews with optimized image loading.',
      'Clean typography and clear visual hierarchy.',
      'Integrated direct contact links and social channels.',
    ],
    metricsOrLearnings:
      'Converting graphic assets to AVIF reduced media transfer size by up to 65% while preserving visual sharpness.',
  },

  'siap-kerja': {
    projectId: 'siap-kerja',
    tagline: 'Collaborative career readiness platform with AI-powered recommendations.',
    problem:
      'Entry-level job seekers struggle to map career paths that match their skills and need structured learning roadmaps and interview preparation modules.',
    solution:
      'Collaborated in a cross-functional team (FE, BE, UI/UX) to build an interactive web platform. Integrated Google Gemini AI endpoints for user profile analysis and career recommendations.',
    architecture: [
      {
        title: 'Team Git Collaboration Workflow',
        reason:
          'Applied feature branching, pull request reviews, and structured code integration across FE and BE.',
      },
      {
        title: 'Redux Toolkit Asynchronous Thunks',
        reason:
          'Managed complex async states when processing AI career recommendation requests.',
      },
      {
        title: 'Framer Motion Interactions',
        reason:
          'Added responsive visual feedback for assessment quiz transitions and recommendation cards.',
      },
    ],
    keyFeatures: [
      'Interest and skill assessment with interactive score visualization.',
      'AI-powered career recommendations with structured learning roadmaps.',
      'Career preparation modules and interview tips.',
      'Responsive user dashboard for tracking readiness progress.',
    ],
    metricsOrLearnings:
      'Cross-functional teamwork strengthened API schema alignment and Git merge conflict resolution discipline.',
  },

  'tk-paud-permata': {
    projectId: 'tk-paud-permata',
    tagline: 'Official early childhood education web profile with a custom domain.',
    problem:
      'The school needed an official information portal easily accessible to parents on mobile devices, highlighting learning programs and ranking in local search.',
    solution:
      'Built an institutional profile site using web standards (HTML5/CSS3/JavaScript) with SEO-friendly semantic markup, mobile-first layout, and the custom domain permatabelajar.my.id.',
    architecture: [
      {
        title: 'Semantic HTML5 & OpenGraph Metadata',
        reason:
          'Structures the document cleanly for web crawlers and generates accurate social media link previews.',
      },
      {
        title: 'Mobile-First Responsive CSS',
        reason:
          'Optimizes the interface for parents browsing primarily on smartphones.',
      },
    ],
    keyFeatures: [
      'Curriculum overview and student activity highlights.',
      'School facility gallery and educator profiles.',
      'Embedded Google Maps location and direct contact buttons.',
      'New student enrollment (PPDB) information.',
    ],
    metricsOrLearnings:
      'Semantic markup and metadata optimization placed the school name on the first page of local search results.',
  },

  'mading-kampus': {
    projectId: 'mading-kampus',
    tagline: 'Digital campus bulletin board for publishing student articles and events.',
    problem:
      'Physical campus bulletin boards have limited reach and make it difficult to archive student articles and event announcements chronologically.',
    solution:
      'Developed a digital campus magazine portal with a team of developers. Implemented a readable article layout, post categorization, and an article submission form.',
    architecture: [
      {
        title: 'Tailwind CSS Component Structure',
        reason:
          'Speeds up building article layouts, info cards, and announcement boards with consistent team-wide styling.',
      },
      {
        title: 'REST API Data Consumption',
        reason:
          'Connects the frontend interface to backend services to display the latest articles dynamically.',
      },
    ],
    keyFeatures: [
      'Campus announcement board with organized category tags.',
      'Readable article view with balanced typography.',
      'Article submission form for student contributors.',
      'Responsive design across mobile and desktop screens.',
    ],
    metricsOrLearnings:
      'Aligning API data types between frontend and backend early in the sprint prevented type mismatches during list rendering.',
  },

  'store-radeva': {
    projectId: 'store-radeva',
    tagline: 'Interactive e-commerce product catalogue built with vanilla DOM manipulation.',
    problem:
      'Needed an interactive product catalogue demo with category filtering and a shopping cart without relying on third-party frameworks.',
    solution:
      'Built a vanilla JavaScript shopping catalogue using CSS Grid for product layout and Event Delegation for efficient component interactivity.',
    architecture: [
      {
        title: 'Event Delegation Pattern',
        reason:
          'Attaches listeners to the parent container to handle product card clicks efficiently without creating hundreds of individual listeners.',
      },
      {
        title: 'CSS Grid & Flexbox Hybrid',
        reason:
          'Keeps product cards aligned with uniform heights across screen resolutions.',
      },
    ],
    keyFeatures: [
      'Interactive product cards with pricing and rating details.',
      'Instant client-side category filtering.',
      'Shopping cart preview with dynamic total calculation.',
    ],
    metricsOrLearnings:
      'Working directly with browser internals (DOM lifecycle and event bubbling) built a solid foundation before moving to React and Vue.',
  },

  'company-profile-isc': {
    projectId: 'company-profile-isc',
    tagline: 'Community landing page for the Informatics Study Club (ISC).',
    problem:
      'The student organization needed an online presence to introduce its tech divisions, event documentation, and workshop schedules to prospective members.',
    solution:
      'Designed an organization profile interface with clean CSS transitions and clear anchor-point navigation.',
    architecture: [
      {
        title: 'Modular CSS & Transitions',
        reason:
          'Applies snappy hover transitions to division cards and workshop speaker profiles.',
      },
      {
        title: 'Clean Architecture Pattern',
        reason:
          'Separates HTML content structure, external stylesheets, and JavaScript interactivity.',
      },
    ],
    keyFeatures: [
      'Tech division showcase (Web Dev, Networking, Mobile Dev).',
      'Workshop schedule and community activity timeline.',
      'New member registration form and social contact links.',
    ],
    metricsOrLearnings:
      'Consistent heading hierarchy and intentional white space improved readability across sections.',
  },

  'pig-game': {
    projectId: 'pig-game',
    tagline: 'Turn-based two-player browser dice game with score state logic.',
    problem:
      'Implementing turn-based browser game logic requiring a 100-point win check, temporary round score accumulation, and round resets when rolling a 1.',
    solution:
      'Implemented the full game loop using modular JavaScript logic, CSS class toggling for active player indicators, and dice roll event handling.',
    architecture: [
      {
        title: 'State Machine Logic',
        reason:
          'Manages active player turns (player 0 vs player 1), round scores, and total scores in an isolated state object.',
      },
      {
        title: 'DOM UI Synchronization',
        reason:
          'Updates dice visuals and scores immediately whenever action buttons are triggered.',
      },
    ],
    keyFeatures: [
      'Random dice roll mechanic with dynamic dice face assets.',
      'Hold score feature with automatic turn switching.',
      'Automatic 100-point win detection that locks gameplay controls.',
      'New Game button that resets all state to initial values.',
    ],
    metricsOrLearnings:
      'Deepened understanding of state immutability and conditional execution flow in JavaScript.',
  },

  'first-portfolio': {
    projectId: 'first-portfolio',
    tagline: 'First personal portfolio milestone built with pure web standards.',
    problem:
      'An initial step to consolidate early web development practice, understand deployment workflows, and structure a clean interface.',
    solution:
      'Built a static website using pure HTML5 and CSS3 with Flexbox layouts, link navigation, and a first deployment on Vercel.',
    architecture: [
      {
        title: 'Vanilla Web Standards',
        reason:
          'A framework-free foundation to master the box model, positioning, and pure HTML document flow.',
      },
      {
        title: 'Cloud Deployment Workflow',
        reason:
          'First hands-on experience with Git integration and automated cloud hosting deployments.',
      },
    ],
    keyFeatures: [
      'Personal introduction and foundational skill list.',
      'Mini gallery of early coding practice projects.',
      'Social media links and simple contact section.',
    ],
    metricsOrLearnings:
      'Marks the starting point from static HTML/CSS pages to building fullstack applications with React 19, Next.js, and TypeScript.',
  },
};
