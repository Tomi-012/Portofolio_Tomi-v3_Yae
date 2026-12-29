<div align="center">

# Portfolio Mas-Tomi — v3 Yae Miko Edition

**Website portofolio interaktif bertema Sakura Pink & Lavender (Yae Miko) dengan animasi Framer Motion 15, karakter Kitsune chibi interaktif, arsip 29 proyek, modal dukungan QRIS, dan dukungan 3 bahasa.**

*"Ara ara~ Welcome to the Grand Narukami Shrine of Code."*

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15.0-F472B6?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![React Router](https://img.shields.io/badge/React_Router-8.5-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Lucide](https://img.shields.io/badge/Lucide_React-1.96-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

[Live Demo](https://portofolio-tomi-v3-yae.vercel.app/) · [Tampilan](#tampilan-aplikasi) · [Fitur](#fitur-utama) · [Tech Stack](#tech-stack) · [Instalasi](#instalasi--menjalankan-lokal)

<br />

<img src="docs/images/preview-home.png" alt="Portfolio Mas-Tomi v3 Yae Miko — Hero Section" width="100%" />

</div>

---

## Ringkasan

**Portfolio Mas-Tomi v3 (Yae Miko Edition)** adalah edisi bertema *Sakura Pink & Lavender* dari portofolio **Ilham Bustomi (Mas Tomi)** yang terinspirasi dari karakter **Guuji Yae Miko**. Dibangun di atas stack modern **React 19.3**, **TypeScript 6**, **Vite 8 (Rolldown)**, **React Router 8**, dan **Framer Motion 15**.

Dilengkapi *Shrine Terminal Loading Screen*, karakter chibi Yae Miko interaktif di navbar, arsip **29 proyek** dengan pencarian & filter lengkap, halaman artikel **Dev.to**, modal dukungan **QRIS DANA**, serta dukungan penuh 3 bahasa (**Indonesia / English / 日本語**).

---

## Tampilan Aplikasi

<table>
  <tr>
    <td align="center" width="50%" valign="top">
      <img src="docs/images/preview-skills.png" alt="Bagian Keahlian & Profil — Yae Miko Theme" width="100%" /><br />
      <strong>Keahlian & Teknologi (<code>/#skills</code>)</strong><br />
      <sub>Kartu keahlian terkelompok dengan aksen Sakura Pink & animasi transisi halus.</sub>
    </td>
    <td align="center" width="50%" valign="top">
      <img src="docs/images/preview-projects.png" alt="Halaman Arsip 29 Proyek — Yae Miko Theme" width="100%" /><br />
      <strong>Arsip Proyek (<code>/projects</code>)</strong><br />
      <sub>Katalog 29 proyek dengan pencarian instan, filter Solo/Team, filter Tech Stack, dan modal detail transisi <code>layoutId</code>.</sub>
    </td>
  </tr>
</table>

---

## Fitur Utama

| Fitur | Deskripsi |
| :--- | :--- |
| **Yae Miko Kitsune Chibi Navbar** | Chibi SVG animatif bertema Kitsune yang merespons navigasi dengan efek visual sakura dan audio khas (`yae-miko-ara-ara.mp3`). |
| **Shrine Terminal Loading Screen** | Layar boot bertema *Grand Narukami Shrine* dengan stream log terminal animatif sebelum masuk ke halaman utama. |
| **Hero Typewriter & QRIS Donate** | Animasi ketik halus, blok kode bertema *Kitsune*, tautan media sosial, serta modal dukungan **QRIS DANA** langsung di hero section. |
| **Arsip 29 Proyek Interaktif** | 6 proyek unggulan di halaman utama + halaman khusus `/projects` dengan pencarian teks, filter **All / Solo / Team**, filter **Tech Stack**, dan modal detail beranimasi (`AnimatePresence` + `layoutId`). |
| **Blog Artikel Dev.to** | Halaman `/blog` yang memuat artikel terbaru dari Dev.to API lengkap dengan fitur pencarian dan filter tag. |
| **Multi-Bahasa (ID / EN / JA)** | Dukungan bahasa Indonesia, Inggris, dan Jepang melalui `LanguageContext` untuk seluruh antarmuka dan deskripsi 29 proyek. |
| **Kualitas Kode & Ikon Modern** | Menggunakan `lucide-react` v1 + komponen SVG brand kustom (`BrandIcons.tsx`), ESLint 10 (`eslint-plugin-react-x` & `react-dom` v5), dan TypeScript 6. |

---

## Palet Tema

| Nama | Hex | Penggunaan |
| :--- | :--- | :--- |
| **Deep Sakura Night** | `#0f0a14` | Latar belakang utama (`dark-900`) |
| **Dark Plum** | `#1a1020` | Permukaan kartu & modal (`dark-800`) |
| **Sakura Pink** | `#f472b6` | Aksen primer, badge tech, dan border aktif (`accent-cyan`) |
| **Yae Lavender** | `#a855f7` | Aksen sekunder, scrollbar, & garis aksen (`accent-purple`) |
| **Kitsune Gold** | `#fcd34d` | Sorotan khusus & detail aksen (`accent-gold`) |

---

## Tech Stack

| Kategori | Teknologi | Versi |
| :--- | :--- | :--- |
| **UI Library** | React + React DOM | `^19.3.1` |
| **Bahasa** | TypeScript | `~6.0.3` |
| **Animasi** | Framer Motion | `^15.0.3` |
| **Routing** | React Router | `^8.5.5` |
| **Ikon** | Lucide React + `BrandIcons.tsx` | `^1.96.0` |
| **Build Tool** | Vite (Rolldown) + `@vitejs/plugin-react` | `^8.4.6` |
| **Linting** | ESLint 10 + `typescript-eslint` + `eslint-plugin-react-x` / `react-dom` | `^10.17.0` / `^5.30.10` |

---

## Struktur Proyek

```text
Portofolio_Tomi-v3_Yae/
├── components/
│   ├── About.tsx                # Seksi profil & latar belakang
│   ├── BrandIcons.tsx           # Ikon SVG brand (GitHub, LinkedIn, Instagram, Facebook, Twitter)
│   ├── Contact.tsx              # Formulir & tautan kontak
│   ├── FlickeringBackground.tsx # Latar grid Sakura dinamis
│   ├── Footer.tsx               # Footer & tautan media sosial
│   ├── Hero.tsx                 # Hero section, Typewriter, Kitsune code block, & modal QRIS
│   ├── LoadingScreen.tsx        # Animasi boot terminal Grand Narukami Shrine
│   ├── Navbar.tsx               # Navigasi + chibi Yae Miko & pemilih bahasa
│   ├── Projects.tsx             # 6 proyek unggulan di beranda + modal detail
│   └── Skills.tsx               # Kategori keahlian & level penguasaan
├── contexts/
│   └── LanguageContext.tsx      # Manajemen bahasa ID / EN / JA
├── docs/
│   └── images/                  # Tangkapan layar dokumentasi README
├── pages/
│   ├── Home.tsx                 # Halaman utama (Hero, About, Skills, Projects, Contact)
│   ├── ProjectsPage.tsx         # Arsip lengkap 29 proyek dengan filter & pencarian
│   └── BlogPage.tsx             # Halaman artikel Dev.to
├── public/
│   ├── img/                     # Thumbnail aset proyek lokal
│   ├── favicon_yae-miko.webp
│   ├── profil.JPG
│   └── yae-miko-ara-ara.mp3
├── App.tsx
├── eslint.config.js             # ESLint 10 flat config (`defineConfig`)
├── index.html
├── index.tsx
├── package.json
├── tsconfig.json
├── types.ts
└── vite.config.ts
```

---

## Instalasi & Menjalankan Lokal

### Prasyarat

- **Node.js** `20.19+` atau `22+`
- **npm** `10+`

### Langkah Cepat

```bash
# 1. Clone repositori
git clone https://github.com/Tomi-012/Portofolio_Tomi-v3_Yae.git
cd Portofolio_Tomi-v3_Yae

# 2. Instal dependensi
npm install

# 3. Jalankan server pengembangan (port 3000)
npm run dev
```

### Daftar Perintah

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite di `http://localhost:3000` |
| `npm run build` | Mem-build bundle produksi ke folder `dist/` |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil build produksi |
| `npm run typecheck` | Menjalankan pemeriksaan tipe TypeScript (`tsc --noEmit`) |
| `npm run lint` | Menjalankan ESLint 10 (`typescript-eslint` + `react-x` + `react-dom`) |
| `npm run lint:fix` | Memperbaiki masalah lint otomatis bila memungkinkan |

---

## Seri Website Portofolio

| Versi | Tema & Stack | Live Demo | Repositori |
| :--- | :--- | :--- | :--- |
| **V1** | Dark Minimalist · Vue 3 + Tailwind v4 | [portfolio-tomi.vercel.app](https://portfolio-tomi.vercel.app/) | [Portfolio_Tomi](https://github.com/Tomi-012/Portfolio_Tomi) |
| **V2** | Light Editorial Bento · React 19 + TypeScript + Tailwind v4 | [portofolio-tomi-v2.vercel.app](https://portofolio-tomi-v2.vercel.app/) | [Portofolio_Tomi-v2](https://github.com/Tomi-012/Portofolio_Tomi-v2) |
| **V3 Raiden Ei** | Electro Violet · React 19 + Framer Motion 15 | [portofolio-tomi-v3-ei.vercel.app](https://portofolio-tomi-v3-ei.vercel.app/) | [Portofolio_Tomi-v3_Ei](https://github.com/Tomi-012/Portofolio_Tomi-v3_Ei) |
| **V3 Yae Miko (Repo ini)** | Sakura Pink · React 19 + Framer Motion 15 | [portofolio-tomi-v3-yae.vercel.app](https://portofolio-tomi-v3-yae.vercel.app/) | [Portofolio_Tomi-v3_Yae](https://github.com/Tomi-012/Portofolio_Tomi-v3_Yae) |

---

## Kredit & Lisensi

- Inspirasi desain karakter: **Yae Miko** (*Genshin Impact* © HoYoverse / miHoYo).
- Dibuat dan dikelola oleh **[Ilham Bustomi (Mas Tomi)](https://github.com/Tomi-012)**.
