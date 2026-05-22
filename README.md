# 🔥 100 Days With You — Panduan Customize

## 📁 Struktur Folder

```
100days/
│
├── index.html          ← file utama (konten teks, foto, dll)
├── css/
│   └── style.css       ← semua styling & warna
├── js/
│   └── main.js         ← logika, counter, animasi
└── assets/
    ├── audio/
    │   └── music.mp3   ← taruh lagu kamu di sini
    └── images/
        ├── foto1.jpg   ← foto timeline 1
        ├── foto2.jpg   ← foto timeline 2
        └── dst...
```

---

## 🚀 Cara Buka

Buka `index.html` di browser langsung sudah jalan.
Atau pakai ekstensi **Live Server** di VS Code supaya auto-reload.

---

## 🔧 Hal yang Perlu Diganti

### 1. Tanggal Mulai Bersama (PENTING!)
Buka `js/main.js` → baris paling atas:

```js
// Ganti ini:
const START_DATE = new Date(Date.now() - 100 * 24 * 60 * 60 * 1000);

// Jadi ini (sesuai tanggal asli):
const START_DATE = new Date('2024-10-08T20:00:00');
//                                ^^ ganti dengan tanggal kalian
```

---

### 2. Nama / Judul di Hero Section
Buka `index.html` → cari komentar `Section 1`:

```html
<!-- Ganti judul -->
<h1 class="hero-title">
  <span>100 Days</span>
  <span>With You</span>
</h1>

<!-- Ganti subtext -->
<p class="hero-sub">"dan aku masih pengen nambah ribuan hari lagi."</p>
```

---

### 3. Foto di Timeline
Buka `index.html` → cari `<div class="tl-img">` dan ganti:

```html
<!-- Sebelum (emoji) -->
<div class="tl-img">🌙</div>

<!-- Sesudah (pakai foto) -->
<img class="tl-img" src="assets/images/foto1.jpg" alt="hari pertama kenal">
```

Taruh foto di folder `assets/images/` dengan nama yang sesuai.

---

### 4. Konten Timeline
Di `index.html`, setiap kartu timeline punya 3 bagian:

```html
<div class="tl-date">Hari Pertama — 08 Oktober 2024</div>
<div class="tl-title">Judul Momen</div>
<div class="tl-caption">Deskripsi singkat cerita kamu di sini.</div>
```

#### Cara Tambah Kartu Baru:
Copy salah satu blok `<div class="tl-item">...</div>` dan paste setelahnya.
- Kartu ganjil (1,3,5...) = tampil di KIRI
- Kartu genap (2,4,6...) = tampil di KANAN (otomatis)

---

### 5. Flip Cards "Things I Like"
Di `index.html`, setiap kartu punya depan dan belakang:

```html
<div class="flip-card" onclick="spawnHearts(event)">
  <div class="flip-inner">
    <!-- Depan kartu -->
    <div class="flip-front">
      <div class="card-icon">😤</div>
      <div class="card-title">Cara kamu marah</div>
    </div>
    <!-- Belakang kartu (muncul saat hover) -->
    <div class="flip-back">
      <div class="card-back-text">"Teks lucu/romantis di sini."</div>
    </div>
  </div>
</div>
```

Copy-paste untuk tambah kartu baru.

---

### 6. Isi Voice Note (Teks)
Di `index.html`, cari `<div class="voice-text" id="voiceText">`:

```html
<div class="voice-text" id="voiceText">
  "tulis pesan kamu di sini..."
</div>
```

> Kalau mau pakai audio beneran, taruh file `.mp3` di `assets/audio/`
> lalu tambahkan player audio sendiri atau pakai tag `<audio>` yang sudah ada.

---

### 7. Isi Surat Digital
Di `index.html`, cari `<div class="letter-text" id="letterText">`:

```html
<div class="letter-text" id="letterText">
  <p>Buat kamu,</p>
  <p>Paragraf pertama...</p>
  <p>Paragraf kedua...</p>
  <!-- Setiap <p> muncul satu per satu saat surat dibuka -->
</div>
```

---

### 8. Lagu Background
1. Taruh file `.mp3` di `assets/audio/music.mp3`
2. Pastikan nama file sama persis
3. Klik tombol ♫ Music di pojok kanan atas

---

### 9. Ganti Warna Tema
Buka `css/style.css` → bagian `:root`:

```css
:root {
  --fire1: #FF4500;   /* merah api */
  --fire2: #FF6B35;   /* oranye */
  --fire3: #FF8C00;   /* oranye mid */
  --fire4: #FFA500;   /* kuning oranye */
  --fire5: #FFD700;   /* emas */
  --dark:  #0a0505;   /* background utama */
  --dark2: #0f0808;   /* background section alt */
}
```

Contoh ganti ke tema **pink/purple**:
```css
--fire1: #FF1493;
--fire2: #FF69B4;
--fire3: #DA70D6;
--fire4: #BA55D3;
--fire5: #9370DB;
--dark:  #050510;
--dark2: #0a0518;
```

---

## 🌐 Cara Deploy (Gratis)

### Netlify (paling gampang):
1. Buka [netlify.com](https://netlify.com)
2. Drag-drop folder `100days/` ke dashboard
3. Langsung jadi website! Dapat link seperti `random-name.netlify.app`

### Vercel:
1. Upload ke GitHub dulu
2. Buka [vercel.com](https://vercel.com) → import repo
3. Deploy otomatis

### Domain Lucu (opsional):
- [Porkbun.com](https://porkbun.com) — domain `.site` mulai $1/tahun
- Contoh: `100withyou.site`, `day100forus.site`, `api100kita.site`

---

## ✨ Tips Tambahan

- **Foto** — gunakan rasio 16:9 atau 4:3 supaya pas di timeline card
- **Audio** — format MP3, ukuran di bawah 5MB untuk loading cepat
- **Font** — sudah pakai Google Fonts (Playfair Display + Inter), butuh internet
- Untuk offline, download font dari Google Fonts dan taruh di `assets/fonts/`

---

Dibuat dengan 🔥 dan cinta. Semoga berhasil bikin dia nangis terharu ya!
