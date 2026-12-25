# Product Requirements Document (PRD) — 3D Interactive Portfolio

## 1. Ringkasan Produk
Website portofolio pribadi interaktif berbasis web 3D yang menggabungkan:
- **Base arsitektur & visual 3D** dari [Abhiz2411/3D-interactive-portfolio](https://github.com/Abhiz2411/3D-interactive-portfolio) (keyboard 3D Spline interaktif, animasi scroll GSAP, modal proyek, form kontak, dark/light mode).
- **Fitur tambahan 💼 My Career Overview / Professional Work Experience** yang diadaptasi dari [adrianhajdin/3d-portfolio](https://github.com/adrianhajdin/3d-portfolio) (timeline gradien animasi scroll + `GlowCard` dengan border glow mengikuti kursor).

Aplikasi dikemas menggunakan **Docker Container** (Next.js standalone) dan di-deploy otomatis ke server sendiri melalui **Jenkins CI/CD** dari branch utama `master`.

---

## 2. Tujuan & Target Pengguna
- **Tujuan:** Menampilkan profil pribadi, riwayat karier profesional, keahlian teknis secara interaktif, daftar proyek, dan kanal kontak dalam satu pengalaman web yang berkesan.
- **Target Pengguna:** Recruiter, hiring manager, klien potensial, dan sesama developer.

---

## 3. Struktur Halaman & Alur Section
Urutan section pada halaman utama (`src/app/page.tsx`):

`Hero → Experience (💼 My Career Overview) → Skills → Projects → Contact → Footer`

| No | Section | ID | Deskripsi Fungsional |
| :--- | :--- | :--- | :--- |
| 1 | **Hero** | `#hero` | Perkenalan nama, peran, tombol Resume, Hire Me, link GitHub & LinkedIn, dengan keyboard 3D Spline di sisi kanan. |
| 2 | **Career Overview / Experience** | `#experience` | Badge `💼 My Career Overview`, heading `Professional Work Experience`, timeline vertikal gradien yang terisi saat scroll, `GlowCard` dengan efek glow mengikuti kursor, logo perusahaan, tanggal, dan daftar tanggung jawab. Keyboard 3D tetap tampil di latar belakang. |
| 3 | **Skills** | `#skills` | Keyboard 3D Spline membesar ke tengah; hover atau tekan tombol menampilkan nama & deskripsi skill. |
| 4 | **Projects** | `#projects` | Grid kartu proyek dengan modal detail interaktif, tech stack badge, dan link live preview. |
| 5 | **Contact** | `#contact` | Form kirim pesan berbasis Resend API (`/api/send`) dengan validasi Zod. |
| 6 | **Footer** | — | Copyright pemilik, tautan media sosial, serta baris kredit singkat untuk penulis asli. |

---

## 4. Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| **Framework & Language** | Next.js 14 (App Router, `output: "standalone"`), React 18, TypeScript 5 |
| **Styling & UI** | Tailwind CSS 3, `tailwindcss-animate`, Shadcn UI (Radix UI), Aceternity UI, `next-themes` (Light/Dark) |
| **3D & Animations** | Spline (`@splinetool/react-spline`, `@splinetool/runtime`), Three.js, GSAP (`ScrollTrigger`, `@gsap/react`), Framer Motion, Lenis |
| **API & Utilities** | Resend (email), Zod (validasi), Socket.io Client |
| **Containerization** | **Docker** (multi-stage build `node:20-alpine` + standalone runner non-root), **Docker Compose** |
| **CI/CD** | **Jenkins** (Declarative Pipeline via `Jenkinsfile`, trigger dari branch `master`) |

---

## 5. Arsitektur Deployment (Docker & Jenkins CI/CD)

### 5.1 Docker Container
- **`next.config.mjs`**: Mengaktifkan `output: "standalone"` agar production image ramping.
- **`Dockerfile`**: Multi-stage build:
  1. `deps`: Instal dependensi dengan `npm ci`.
  2. `builder`: Build Next.js (`NODE_OPTIONS="--max-old-space-size=4096"`).
  3. `runner`: Image minimal `node:20-alpine` dengan user non-root `nextjs`, menyalin `.next/standalone`, `.next/static`, dan `public`, menjalankan `node server.js` pada port `3000`, dilengkapi `HEALTHCHECK`.
- **`docker-compose.yml`**: Menjalankan container `3dportofolio` dengan `restart: unless-stopped` dan mapping port `${APP_PORT:-3000}:3000`.
- **`.dockerignore`**: Mengecualikan `node_modules`, `.next`, `.git`, `.env*.local`, serta file video/gif preview berukuran besar agar build context cepat.

### 5.2 Jenkins Pipeline (`Jenkinsfile`)
Branch utama: **`master`** (`https://github.com/nabilkhoerulrjl/3dportofolio.git`)

Tahapan pipeline:
1. **Checkout**: Mengambil source code terbaru dari repository Git (`master`).
2. **Build Docker Image**: `docker build -t 3dportofolio:${BUILD_NUMBER} -t 3dportofolio:latest .`
3. **Deploy Container**: Menghentikan & menghapus container lama, lalu menjalankan container baru di port `APP_PORT` dengan environment variables dari server/Jenkins credentials.
4. **Health Check**: Memverifikasi aplikasi merespons HTTP `200` pada `http://127.0.0.1:${APP_PORT}/`.
5. **Post / Cleanup**: Menjalankan `docker image prune -f` agar storage server tetap bersih.

### 5.3 Environment Variables
| Variable | Wajib | Fungsi |
| :--- | :--- | :--- |
| `APP_PORT` | Opsional (default `3000`) | Port host untuk container |
| `RESEND_API_KEY` | Opsional (wajib jika form email aktif) | API key Resend untuk `/api/send` |
| `UMAMI_DOMAIN` | Opsional | Script URL Umami Analytics |
| `UMAMI_SITE_ID` | Opsional | Website ID Umami Analytics |

---

## 6. Kebijakan Kredit & Atribusi (Tiga Lapis)
1. **README.md**: Section `Credits & Acknowledgements` dengan tautan ke `Abhiz2411/3D-interactive-portfolio`, `Naresh-Khatri/3d-portfolio`, dan `adrianhajdin/3d-portfolio`.
2. **Footer Website**: Satu baris kredit singkat di bawah copyright (`src/components/footer/footer.tsx`).
3. **Header File Kode**: Komentar sumber di file hasil adaptasi (`experience.ts`, `experience.tsx`, `glow-card.tsx`, `title-header.tsx`, `globals.css`).

---

## 7. Checklist Personalisasi Sebelum Go-Live
- [ ] Ganti identitas, bio, email, dan link sosial di `src/data/config.ts`.
- [ ] Ganti daftar pengalaman kerja dan gambar logo di `src/data/experience.ts` & `public/assets/experience/`.
- [ ] Ganti daftar proyek & screenshot di `src/data/projects.tsx` & `public/assets/projects-screenshots/`.
- [ ] Ganti teks hero & link resume di `src/components/sections/hero.tsx`.
- [ ] Set credential `RESEND_API_KEY` di Jenkins (atau `.env` server) dan arahkan reverse proxy (Nginx/Caddy) domain pribadi ke port container.
