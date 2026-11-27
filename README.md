# Rio by the Beach

**Live:** [riobeach.rizkyaw.my.id](https://riobeach.rizkyaw.my.id) • **Source:** [RizkyAW/Rio-by-the-Beach](https://github.com/RizkyAW/Rio-by-the-Beach)

Website informasi statis untuk **Rio by the Beach**, destinasi pantai di Desa Bulok, Kalianda, Lampung Selatan. Dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework atau build tool.

Static informational website for **Rio by the Beach**, a beach destination in Bulok Village, Kalianda, South Lampung. Built with plain HTML, CSS, and JavaScript — no framework, no build step.

---

## 🇮🇩 Bahasa Indonesia

### Tentang

Rio by the Beach digagas oleh fotografer Indonesia, Rio Motret, bersama sejumlah investor dan resmi dibuka untuk umum pada 5 April 2024. Website ini membantu calon pengunjung merencanakan kunjungan: alamat, jam buka, tiket, parkir, rute, aktivitas, galeri foto, dan kontak.

Halaman utama menampilkan galeri pembuka dengan tiga foto dokumentasi asli, diikuti oleh bagian Info Cepat, Rute (peta Google Maps), Aktivitas, Galeri, Tentang, dan Kontak.

### Fitur

- **Slideshow hero** dengan 3 foto, auto-play setiap 6 detik, tombol jeda/putar, navigasi prev/next, dot indicator, swipe, dan tombol keyboard `←`/`→`
- Slideshow otomatis berhenti saat tab browser tidak aktif dan menghormati preferensi `prefers-reduced-motion`
- **Header sticky** dan menu mobile dengan pengelolaan fokus, tombol `Esc` untuk menutup, serta penanda tautan aktif sesuai bagian yang terlihat (*scroll-spy*)
- **Responsive** untuk desktop, tablet, dan ponsel
- **Aksesibilitas**: skip link, label ARIA, teks alternatif gambar, dan navigasi keyboard
- **SEO dasar**: meta description, `theme-color`, Open Graph, dan favicon inline
- Tanpa dependensi eksternal untuk menjalankan situs

### Teknologi

HTML5, CSS3 (*custom properties*, Grid/Flexbox, `clamp()`), JavaScript ES6+ (DOM API), Google Maps embed, serta aset gambar AVIF/WebP/JPEG.

### Struktur proyek

```text
.
├── index.html       # Markup seluruh halaman
├── style.css        # Styling, layout responsif, dan animasi
├── script.js        # Slideshow, menu mobile, dan scroll-spy
└── fotopantairio/   # Foto dokumentasi Rio by the Beach
```

### Menjalankan secara lokal

Proyek ini adalah situs statis, jadi tidak perlu instalasi dependency:

```bash
git clone https://github.com/RizkyAW/Rio-by-the-Beach.git
cd Rio-by-the-Beach
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser. Alternatifnya, buka langsung file `index.html` di browser.

### Kontribusi

Fork repository ini, buat branch baru, lalu kirim pull request. Perubahan pada `index.html`, `style.css`, dan `script.js` sangat terbuka, terutama untuk perbaikan aksesibilitas, performa gambar, dan konten informasi pengunjung.

### Kontak

Email: [rizkwick@gmail.com](mailto:rizkwick@gmail.com)

---

## 🇬🇧 English

### About

Rio by the Beach is a beach destination in Bulok Village, Kalianda, South Lampung, initiated by Indonesian photographer Rio Motret together with a group of investors and officially opened to the public on 5 April 2024. This website helps prospective visitors plan a trip: address, opening hours, tickets, parking, directions, activities, photo gallery, and contact details.

The landing page opens with a three-photo slideshow of original documentation, followed by Quick Info, Directions (Google Maps), Activities, Gallery, About, and Contact sections.

### Features

- **Hero slideshow** with three photos, auto-advance every 6 seconds, play/pause control, previous/next buttons, dot indicators, swipe gestures, and `←`/`→` keyboard navigation
- Slideshow pauses automatically when the browser tab is hidden and respects `prefers-reduced-motion`
- **Sticky header** and mobile menu with focus management, `Esc` to close, and active-link highlighting based on the visible section (*scroll-spy*)
- **Responsive layout** for desktop, tablet, and mobile
- **Accessibility**: skip link, ARIA labels, image alt text, and keyboard navigation
- **Basic SEO**: meta description, `theme-color`, Open Graph tags, and an inline favicon
- No external dependencies required to run the site

### Tech stack

HTML5, CSS3 (custom properties, Grid/Flexbox, `clamp()`), JavaScript ES6+ (DOM API), Google Maps embed, and AVIF/WebP/JPEG image assets.

### Project structure

```text
.
├── index.html       # Page markup
├── style.css        # Styling, responsive layout, and animations
├── script.js        # Slideshow, mobile menu, and scroll-spy
└── fotopantairio/   # Rio by the Beach documentation photos
```

### Run locally

This is a static site, so no dependency installation is needed:

```bash
git clone https://github.com/RizkyAW/Rio-by-the-Beach.git
cd Rio-by-the-Beach
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser. You can also open `index.html` directly.

### Contributing

Fork the repository, create a new branch, and submit a pull request. Changes to `index.html`, `style.css`, and `script.js` are welcome — especially improvements to accessibility, image performance, and visitor information.

### Contact

Email: [rizkwick@gmail.com](mailto:rizkwick@gmail.com)
