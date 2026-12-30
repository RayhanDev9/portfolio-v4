# Plan: Full English Rewrite (Anti-Slop & Humanizer)

Seluruh teks antarmuka, deskripsi proyek, studi kasus, sertifikat, dan navigasi pada website akan diubah ke **Bahasa Inggris** dengan mengikuti aturan `.agents/skills/antislop-copywriting` dan `.agents/skills/humanizer`:

- **Direct & Specific:** Langsung menyatakan apa yang dibuat, masalah apa yang diselesaikan, dan teknologi yang dipakai.
- **Zero AI Clichés:** Menghindari kata klise (*seamless, elevate, cutting-edge, robust, unlock, delve, testament, journey*).
- **No Staging:** Menghindari pola *not X but Y*, pembuka basa-basi, dan klaim tanpa bukti.

---

## 1. Navigation & Global UI
- **`src/components/Navbar/Navbar.tsx` & `MobileMenu.tsx`**
  - Ubah label navigasi, tooltip (`Search / Command Palette`), dan tombol `Resume` / `Download CV` ke Bahasa Inggris yang ringkas.
- **`src/components/CommandPalette/CommandPalette.tsx`**
  - Ubah placeholder pencarian (`Type a command or search...`), nama grup (*Navigation, Actions, Projects*), dan label perintah ke Bahasa Inggris.
- **`src/components/Footer/Footer.tsx`**
  - Ubah teks tagline/copyright dan tautan navigasi cepat ke Bahasa Inggris.

## 2. Home Sections
- **`src/components/Hero/Hero.tsx`**
  - Tombol CTA: `Lihat Proyek` → `View Projects`, `Hubungi` → `Contact`, `Unduh CV` → `Download CV`.
  - `aria-label` dan `title` pada ikon sosial & peran disesuaikan ke Bahasa Inggris.
- **`src/components/Projects/Projects.tsx` & `ProjectCard.tsx`**
  - Subtitle section, filter tabs (`All`, `Web Apps`, `Landing Pages`, `Interactive`), tombol `Detail`, `Live Demo`, `FE`, `BE`, dan tombol `Lihat Semua Proyek` → `View All Projects`.
- **`src/components/Skills/Skills.tsx` & `JourneyTimeline.tsx`**
  - `SectionSubtitle`: *"Tools and technologies I use across frontend, backend, and database work."*
  - Heading & subtitle linimasa (*Career Journey*).
- **`src/components/Certificates/Certificates.tsx`, `CertificateCard.tsx`, & `CertificateLightbox.tsx`**
  - Subtitle section, filter tabs (`All`, `Udemy`, `Codepolitan`, `Awards`), tombol `Lihat Semua Sertifikat` → `View All Certificates`, serta label aksesibilitas lightbox.
- **`src/components/Contact/Contact.tsx`, `ContactDirect.tsx`, & `ContactForm.tsx`**
  - Judul, subtitle, label kanal kontak langsung (*Copy Email*, *Copied!*, *Open WhatsApp*), label form (*Name*, *Email*, *Subject*, *Message*, *Send Message*), dan pesan validasi/sukses.

## 3. Sub-Pages (`src/pages/`)
- **`ProjectsPage.tsx`:** Tombol `Back to Home`, judul, subtitle, placeholder pencarian, dan empty state.
- **`ProjectDetailPage.tsx`:** Tombol `Back to Projects`, label section studi kasus (*The Problem*, *The Solution*, *Architecture Decisions*, *Key Features*, *Results & Takeaways*, *Code Highlight*), serta tombol *Live Demo* / *Source Code*.
- **`CertificatesPage.tsx`:** Tombol `Back to Home`, judul, subtitle, placeholder pencarian, counter hasil, dan empty state.
- **`NotFoundPage.tsx`:** Pesan 404 yang lugas dan tombol `Back to Home`.

## 4. Data Files (`src/data/`)
- **`src/data/projects.ts`:** Terjemahkan seluruh deskripsi proyek yang masih berbahasa Indonesia (*KanBanManagement*, *The Wild Oasis*, *Uang Kas Kampus*) ke Bahasa Inggris yang ringkas dan teknis.
- **`src/data/caseStudies.ts`:** Terjemahkan seluruh studi kasus (*tagline, problem, solution, architecture, keyFeatures, metricsOrLearnings, codeSnippet.explanation*) ke Bahasa Inggris yang lugas tanpa klise AI.
- **`src/data/certificates.ts`:** Terjemahkan seluruh judul/deskripsi sertifikat yang berbahasa Indonesia ke Bahasa Inggris yang natural.

---

## Langkah Verifikasi Setelah Implementasi
1. Jalankan `npx tsc --noEmit` (0 error).
2. Jalankan `npm run build` untuk memastikan bundle produksi bersih.
3. Commit & push ke `main`, lalu deploy ke `gh-pages`.
