# Rencana Pembaruan Konten & Sinkronisasi Portfolio v4

Dokumen ini mencatat bagian-bagian yang terdampak setelah penambahan proyek (*KanBanManagement*, *The Wild Oasis*, *Uang Kas Kampus*) dan penambahan skill baru (*Next.js, Zustand, Zod, Node.js, Express.js, Hono, MongoDB, dll.*).

---

## 1. Profile & Hero (`src/data/profile.ts`)
- **`roles` (teks berputar di Hero):**
  - Saat ini masih berfokus pada *Frontend* (`Frontend Web Developer`, `React & TypeScript Specialist`, `Vue.js & State Architect`, `Interactive UI Engineer`).
  - **Rencana:** Tambahkan **`Fullstack Web Developer`** atau **`Next.js & Fullstack Engineer`**.
- **`headline` & `bio`:**
  - **Rencana:** Perbarui agar mencakup **Next.js, Zustand, Node.js, Hono/Express.js, dan database (MySQL, MongoDB, Supabase)**.

## 2. Subtitle Section Skills (`src/components/Skills/Skills.tsx`)
- Saat ini tertulis: *"Teknologi yang digunakan sehari-hari dan rekam jejak eksplorasi arsitektur **frontend**."*
- **Rencana:** Ubah menjadi *"eksplorasi arsitektur **fullstack**"* (atau *frontend & backend*) agar selaras dengan tab **Backend & Database**.

## 3. Career Journey 2026 (`src/data/journey.ts`)
- Milestone tahun `2026` saat ini baru mencakup SPA (*React 18/19, Vue 3, Pinia, Redux Toolkit, TanStack Query, Framer Motion*).
- **Rencana:** Perbarui deskripsi dan tag `technologies` tahun `2026` agar mencakup **Next.js, Zustand, Zod, Hono, Express.js, Drizzle ORM, MySQL, & MongoDB**.

## 4. Kurasi Featured Projects di Beranda (`src/data/projects.ts`)
- Saat ini ada **7 proyek** dengan `featured: true`, sehingga pada grid 2 kolom di beranda baris terakhir hanya berisi 1 kartu.
- **Rencana:** Sesuai `GEMINI.md` (*4–6 proyek terbaik*), jadikan **6 proyek** yang `featured: true` (misalnya melepas `featured: true` dari `fast-react-pizza`, tetap tersedia di `/projects`).

## 5. SEO & Meta Tags (`index.html`) *(Opsional)*
- `<title>` dan `<meta name="description">` masih bertuliskan `Frontend Web Developer`.
- **Rencana:** Sesuaikan ke `Frontend & Fullstack Web Developer` agar keyword *Fullstack* dan *Next.js* ikut terindeks.
