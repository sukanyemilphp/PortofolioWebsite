# Website Portofolio (Next.js)

Website portofolio minimalis: beranda satu halaman (Hero, Tentang, Layanan, Portofolio, Resume, Kontak) dan **halaman detail untuk setiap proyek** di `/projects/<slug>`.

## 1. Persiapan (sekali saja)

1. Install **Node.js versi LTS** dari https://nodejs.org (ini otomatis ikut menginstall `npm`).
2. Cek di terminal: `node -v` (harus muncul angka versi, minimal 18.18).
3. Disarankan memakai editor **VS Code** dan membuka folder project ini di dalamnya.

## 2. Menjalankan

```bash
cd portfolio
npm install      # hanya pertama kali, mengunduh semua library
npm run dev      # menjalankan website
```

Buka http://localhost:3000. Setiap kali kamu menyimpan file, tampilan di browser ikut berubah.

## 3. Mengisi dengan data kamu

Hampir semua isi website ada di satu file: **`src/data/site.ts`**.

| Yang ingin diubah | Di mana |
| --- | --- |
| Nama, intro, email, WhatsApp, link sosial media | `profile` |
| Foto | taruh `profile.png` (foto tanpa latar, hitam putih lebih bagus) di `public/`, lalu ubah `photo` jadi `"/profile.png"` |
| File CV | taruh di `public/cv.pdf` |
| Keahlian, layanan, pengalaman, pendidikan | `skills`, `services`, `experience`, `education` |
| Proyek | `projects` |
| Warna (misalnya merah jadi biru) | `tailwind.config.ts`, bagian `accent` |

## 4. Menambah proyek baru

1. Salin satu blok proyek di `projects` (`src/data/site.ts`), lalu ganti isinya.
2. Ganti `slug` dengan nama unik (huruf kecil, pakai tanda hubung). Halamannya otomatis tersedia di `/projects/<slug>`.
3. Untuk gambar cover, taruh file di `public/projects/` dan isi `cover: "/projects/nama-file.jpg"`. Tanpa `cover`, yang tampil adalah gradien warna.

## 5. Struktur folder

```
portfolio/
├─ public/                     file statis: foto, CV, gambar proyek
│  └─ projects/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            kerangka semua halaman (font, Navbar, Footer, SEO)
│  │  ├─ page.tsx              beranda: menyusun semua section
│  │  ├─ globals.css           gaya global dan tombol
│  │  ├─ not-found.tsx         halaman 404
│  │  └─ projects/
│  │     ├─ page.tsx           daftar semua proyek  (/projects)
│  │     └─ [slug]/page.tsx    halaman detail proyek (/projects/nama-proyek)
│  ├─ components/
│  │  ├─ Navbar.tsx, Footer.tsx
│  │  ├─ Hero.tsx, About.tsx, Services.tsx, Projects.tsx, Resume.tsx, Contact.tsx
│  │  ├─ ProjectGrid.tsx       filter kategori + daftar kartu
│  │  ├─ ProjectCard.tsx, ProjectCover.tsx
│  │  ├─ ContactForm.tsx, SectionHeading.tsx, icons.tsx
│  └─ data/
│     └─ site.ts               SEMUA konten ada di sini
├─ tailwind.config.ts          warna dan font
└─ package.json
```

## 6. Publikasi gratis (Vercel)

1. Upload project ke GitHub (jangan sertakan `node_modules`, sudah diatur di `.gitignore`).
2. Buka https://vercel.com, login dengan GitHub, klik **Add New > Project**, pilih repositori ini, lalu **Deploy**.
3. Website langsung online. Domain sendiri bisa dipasang di menu **Settings > Domains**.

## 7. Ide pengembangan

- **Mode gelap** dan **dua bahasa** (ID/EN).
- **Blog atau catatan** dengan MDX, bagus untuk SEO dan menunjukkan keahlian.
- **Testimoni klien** dan logo klien.
- **Form kontak yang mengirim langsung**: pakai Formspree atau Resend. Saat ini form memakai `mailto`, jadi membuka aplikasi email pengunjung.
- **Analitik** (Vercel Analytics atau Plausible) untuk melihat siapa yang membuka portofolio.
- **Gambar Open Graph** agar tampil bagus saat link dibagikan di WhatsApp atau LinkedIn.

## 8. Contoh prompt untuk vibe coding

- "Tambahkan section Testimoni di bawah Resume, datanya diambil dari `src/data/site.ts`."
- "Tambahkan tombol mode gelap di Navbar, pakai Tailwind dark mode."
- "Di halaman detail proyek, tambahkan galeri gambar dari array `gallery`."
- "Ubah form kontak agar mengirim lewat Formspree."

Tips: selalu sebutkan nama file yang ingin diubah, dan minta satu perubahan per prompt.
