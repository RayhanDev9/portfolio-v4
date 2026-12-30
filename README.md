# Muhamad Rayhan | Frontend & Fullstack Web Developer

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-rayhandev.my.id-b7d894?style=for-the-badge&logo=googlechrome&logoColor=202734)](https://rayhandev.my.id)
[![React 19](https://img.shields.io/badge/React%2019-202734?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-202734?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite%208-202734?style=for-the-badge&logo=vite&logoColor=646CFF)](https://vitejs.dev/)
[![styled-components](https://img.shields.io/badge/styled--components-202734?style=for-the-badge&logo=styledcomponents&logoColor=DB7093)](https://styled-components.com/)
[![Motion](https://img.shields.io/badge/Motion-202734?style=for-the-badge&logo=framer&logoColor=0055FF)](https://motion.dev/)

<br />

Personal web portfolio (v4) built with React 19, TypeScript, Vite, and styled-components.

[Visit Website](https://rayhandev.my.id) · [Download Resume (PDF)](https://rayhandev.my.id/CV_Muhamad_Rayhan_ATS_EN.pdf) · [Email](mailto:m.rayhanoi26@gmail.com)

</div>

---

## Design Direction: AW Media x Brandlos

The interface combines dark glass surfaces with direct, structured typography:

- **Dark surfaces (AW Media):** Base canvas (`#202734`) layered with semi-transparent cards (`#36415A`, `backdrop-filter: blur(12px)`) and 1px subtle borders (`rgba(183, 216, 148, 0.16)`).
- **Direct typography (Brandlos):** Plus Jakarta Sans for body text and UI structure, paired with Poiret One for display headings.
- **Color palette:**

| Token | Hex | Usage |
|---|---|---|
| `darkBase` | `#202734` | Main background canvas |
| `secondarySurface` | `#36415A` | Card surfaces and elevated containers |
| `accentLime` | `#B7D894` | Primary buttons, active indicators, and links |
| `textHighlight` | `#E0F8C7` | Headings and high-contrast text |

---

## Features & Architecture

### Hybrid Navigation Model
- **Home page (`/`):** Single scrollable flow covering the hero intro, featured projects (6 curated builds), skills and career timeline, featured certificates, and contact channels.
- **Case study pages (`/projects/:id`):** Detailed breakdowns of the problem, technical approach, architecture decisions, code snippets, key features, live demo links, and repository links.
- **Full catalogues (`/projects` and `/certificates`):** Searchable, filterable views for all 13 projects and 13 certificates.

### Interactive Certificate Lightbox
Full-resolution modal preview with previous/next controls, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and index counter.

### Command Palette (`Ctrl + K` / `Cmd + K`)
Keyboard-first modal to jump between pages, open project case studies, download the resume PDF, or copy contact details.

### Dynamic Collaborator Detection
Detects collaborator or client link platforms (GitHub, Instagram, Shopee, TikTok, or website) and displays matching labels and icons on project cards and detail pages.

### Responsive Layout
Constrained viewport widths and wrapping action rows prevent horizontal overflow down to narrow mobile widths (320px).

### Build & Deployment
Vite splits React, Motion, styled-components, and Lucide icons into separate vendor chunks. Deployed via Vercel on the custom domain `rayhandev.my.id`, with Google Analytics 4, OpenGraph tags, `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Core | React 19, TypeScript 5.9, Vite 8 |
| Styling & Motion | styled-components, Motion, Tailwind CSS |
| State & Data | TanStack Query, Redux Toolkit, Pinia, Zustand, Zod |
| Routing & Icons | React Router 7, Lucide Icons |
| Hosting | Vercel (custom domain `rayhandev.my.id`) |

---

## Directory Structure

```text
portfolio-v4/
├── public/                     # Static public assets
│   ├── icons/
│   │   ├── social/             # Social channel SVGs
│   │   ├── tech/               # Categorized tech SVGs (languages, frameworks, state-data, styling, backend, tools)
│   │   └── ui/                 # UI icons
│   ├── images/
│   │   ├── profile/            # Profile avatar (AVIF)
│   │   ├── projects/           # Project thumbnails (AVIF)
│   │   └── sertifikat/         # Certificate scans (AVIF)
│   ├── 404.html                # SPA redirect fallback
│   ├── CNAME                   # Custom domain record
│   ├── robots.txt              # Crawler rules
│   └── sitemap.xml             # Search engine sitemap
├── src/
│   ├── components/             # Modular UI components (Certificates, CommandPalette, Contact, Footer, Hero, Navbar, Projects, Skills, shared)
│   ├── data/                   # Typed portfolio data (projects, caseStudies, certificates, skills, journey, profile)
│   ├── pages/                  # Route pages (Home, Projects, ProjectDetail, Certificates, NotFound)
│   ├── router/                 # React Router v7 configuration
│   ├── theme/                  # Theme tokens and GlobalStyles
│   ├── types/                  # TypeScript interfaces
│   ├── utils/                  # Collaborator platform helper
│   ├── App.tsx                 # Root app component
│   └── main.tsx                # Application entry point
├── index.html                  # HTML entry document
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite build and chunk splitting config
```

---

## Local Development

### Prerequisites
- Node.js 18+
- `npm` or `pnpm`

### Commands

```bash
git clone https://github.com/RayhanDev9/portfolio-v4.git
cd portfolio-v4
npm install
npm run dev
```

Open `http://localhost:5173` in a browser.

```bash
npx tsc --noEmit   # Type check
npm run build      # Production build
```

---

## Contact

- Website: [rayhandev.my.id](https://rayhandev.my.id)
- Email: [m.rayhanoi26@gmail.com](mailto:m.rayhanoi26@gmail.com)
- GitHub: [@RayhanDev9](https://github.com/RayhanDev9)
- Instagram: [@rayyhan_09](https://www.instagram.com/rayyhan_09)
- WhatsApp: [+62 895-3256-03726](https://wa.me/62895325603726)

---

<div align="center">
  <sub>© 2026 Muhamad Rayhan.</sub>
</div>
