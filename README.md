# 🚀 My 3D Interactive Portfolio

> **TODO:** Replace this intro, the live link and the preview with your own.

My personal portfolio website: an interactive 3D experience built with Next.js, Spline and GSAP, showing my career journey, skills and projects.

### Live preview: _coming soon_

![Preview](./preview_video.gif)

## 🔥 Features

### 🎹 3D Interactive Keyboard
- Custom interactive keyboard built with **Spline**. Each keycap represents a skill and shows its title and description on hover or keypress.
- The keyboard moves, scales and rotates between sections as you scroll.

### 💼 Career Overview (Professional Work Experience)
- Animated timeline of work experience with a gradient line that fills as you scroll.
- Glow cards whose border light follows your cursor.
- Data-driven: edit [`src/data/experience.ts`](./src/data/experience.ts).

### ✨ Slick Interactions & Animations
- **GSAP ScrollTrigger**, **Framer Motion** and **Lenis** smooth scrolling.
- Space-themed particle background, light/dark mode and a fully responsive layout.

## 🧭 Sections

`Hero → Experience → Skills → Projects → Contact`

## 🛠️ Tech Stack

- **Frontend:** Next.js 14 (App Router, standalone), React 18, TypeScript, Tailwind CSS, Shadcn UI, Aceternity UI
- **3D & Animations:** Spline Runtime, Three.js, GSAP (`ScrollTrigger`), Framer Motion, Lenis
- **Backend & Utilities:** Resend (contact form), Socket.io, Zod
- **Infrastructure & CI/CD:** Docker (multi-stage container), Docker Compose, Jenkins (`Jenkinsfile`)

## ✏️ Customising

| What | Where |
| :--- | :--- |
| Name, SEO, socials, email | `src/data/config.ts` |
| Work experience | `src/data/experience.ts` + images in `public/assets/experience/` |
| Skills (keyboard keycaps) | `src/data/constants.ts` |
| Projects | `src/data/projects.tsx` |
| Hero text and resume link | `src/components/sections/hero.tsx` |
| Navigation menu | `src/components/header/config.ts` |

## 🌟 Getting Started

```bash
npm install
cp .env.example .env.local   # then add your RESEND_API_KEY
npm run dev
```

Open http://localhost:3000.

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead (e.g. `npm.cmd run dev`).

## 🚀 Deployment (Docker & Jenkins CI/CD)

Project ini dikonfigurasi untuk berjalan di dalam **Docker Container** dan di-deploy melalui **Jenkins** (branch utama: `master`). Detail spesifikasi lengkap tersedia di [`PRD.md`](./PRD.md).

### Menjalankan dengan Docker Compose
```bash
cp .env.example .env   # isi RESEND_API_KEY jika form kontak diaktifkan
docker compose up -d --build
```
Aplikasi akan berjalan di `http://localhost:3000` (atau sesuai `APP_PORT` di `.env`).

### CI/CD dengan Jenkins
1. Buat **Pipeline Job** baru di Jenkins.
2. Pilih **Pipeline script from SCM** → **Git**, masukkan URL repo dan branch `*/master`.
3. Arahkan **Script Path** ke `Jenkinsfile`.
4. (Opsional) Tambahkan Secret Text credential `RESEND_API_KEY` di Jenkins dan uncomment baris `RESEND_API_KEY = credentials('RESEND_API_KEY')` di `Jenkinsfile`.
5. Jalankan build — Jenkins akan otomatis build Docker image, deploy container, cek health endpoint, dan membersihkan dangling images.

## 🙏 Credits & Acknowledgements

This portfolio is built on top of the work of these amazing developers:

- **Base project:** [3D-interactive-portfolio](https://github.com/Abhiz2411/3D-interactive-portfolio) by [Abhijit Zende](https://github.com/Abhiz2411).
  Provides the layout, Spline 3D keyboard, animations, and the projects and contact sections.
  - Abhijit's project was itself inspired by [Naresh Khatri's Portfolio](https://github.com/Naresh-Khatri/3d-portfolio).
- **Career Overview / Work Experience section:** adapted from [3d-portfolio](https://github.com/adrianhajdin/3d-portfolio) by [Adrian Hajdin (JavaScript Mastery)](https://github.com/adrianhajdin).
  The `Experience`, `GlowCard` and `TitleHeader` components were ported to TypeScript and Next.js with light/dark theme support.

Thank you for sharing your work with the community! ⭐ Please consider starring the original repositories.

## 📬 Contact

- **Email:** your.email@example.com
- **LinkedIn:** https://www.linkedin.com/in/your-profile/
