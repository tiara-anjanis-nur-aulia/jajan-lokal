# Jajan Lokal – Full Website Project

Proyek pembangunan ulang website lengkap (**Full Website**) untuk **Jajan Lokal** (Kudapan Tradisional & Kuliner Otentik Surakarta), menggunakan arsitektur **Multi-Page Static (HTML5 + Tailwind CSS)** dengan **Data Terpusat berbasis JSON** (`data/menu.json` dan `data/artikel.json`).

---

## 🗺️ Struktur Halaman & Arsitektur Website

Website ini terdiri dari 5 halaman utama + 1 halaman detail artikel yang saling terhubung secara penuh:

1. **Beranda (`index.html`)**:
   - Hero section dengan background sosis solo otentik & dark overlay.
   - Section *Tentang Kami*, *Menu Unggulan* (kartu interaktif berharga & tombol order), *Paket Snack Box & Frozen Food*, *Cara Pemesanan 4 Langkah*, *Testimoni Pelanggan*, dan *Floating WhatsApp Button*.
2. **Tentang Kami (`tentang-kami.html`)**:
   - Kisah & perjalanan brand sejak awal berdiri di Surakarta.
   - 4 Pilar Komitmen Kualitas: Bahan Premium, Resep Otentik, Higienis & Bebas Pengawet, Kemasan Modern.
   - Visi & Misi bisnis Jajan Lokal.
3. **Menu Produk (`menu-produk.html`)**:
   - Katalog produk lengkap yang dimuat secara dinamis dari `data/menu.json`.
   - Filter kategori instan: *Semua Menu, Sosis Solo, Aneka Risol, Kue Tradisional, Paket Snack Box, Frozen Food*.
   - Tombol **`+ Tambah ke Keranjang`** pada setiap produk, terintegrasi dengan slide-over Shopping Cart Drawer dan fitur Checkout langsung ke WhatsApp dengan daftar pesanan otomatis.
4. **Artikel & Blog (`artikel.html`)**:
   - Daftar 5 artikel edukasi & inspirasi kuliner dari `data/artikel.json`.
   - Desain kartu majalah modern tanpa tabrakan teks seperti pada website aslinya.
   - Sidebar berisi profil singkat brand, artikel terbaru, dan CTA pemesanan.
5. **Detail Artikel (`artikel-detail.html`)**:
   - Tampilan baca artikel lengkap dengan tipografi nyaman, breadcrumb navigasi, gambar unggulan, dan kotak rekomendasi pesanan.
6. **Kontak Kami (`kontak-kami.html`)**:
   - Formulir pemesanan & pertanyaan interaktif yang langsung mengubah input form menjadi format chat WhatsApp resmi.
   - Kartu kontak lengkap (No. WA yang sudah diperbaiki, email, jam kerja dapur).
   - Sematan peta interaktif Kota Surakarta.

---

## 🗂️ Struktur Direktori Proyek

```text
d:\jajanlokal\
├── assets/                    # Seluruh aset visual foto & logo asli
│   ├── logo.png               # Logo utama Jajan Lokal
│   ├── hero-bg.jpg            # Foto sosis solo di atas daun pisang
│   ├── welcome.jpg            # Foto kudapan tradisional
│   ├── menu-1.jpg             # Sosis Solo Goreng
│   ├── menu-2.jpg             # Sosis Solo Basah (Kukus)
│   ├── menu-3.jpg             # Risol Mayo Premium
│   ├── kue-lumpur.jpg         # Kue Lumpur Tradisional
│   ├── klenyem.jpg            # Klenyem / Misro Lumer
│   ├── snackbox.jpg           # Paket Snack Box Acara
│   ├── frozen.jpg             # Pesanan Frozen Food
│   ├── cara-pesan.jpg         # Panduan cara pesan
│   ├── blog-banner.jpg        # Header artikel
│   └── footer-logo.jpg        # Logo footer
├── data/                      # Database lokal terpusat (JSON)
│   ├── menu.json              # Daftar produk, harga, kategori, dan deskripsi
│   └── artikel.json           # Artikel blog lengkap, kategori, tanggal, & isi
├── js/                        # Modul JavaScript
│   └── cart.js                # Sistem Keranjang Belanja & Checkout WhatsApp
├── index.html                 # Halaman Beranda
├── tentang-kami.html          # Halaman Profil & Visi Misi
├── menu-produk.html           # Halaman Katalog Produk & Filter
├── artikel.html               # Halaman Daftar Blog & Artikel
├── artikel-detail.html        # Halaman Baca Artikel Lengkap
├── kontak-kami.html           # Halaman Formulir Pemesanan & Kontak
├── package.json               # Konfigurasi npm / Vite dev tools
├── vite.config.js             # Konfigurasi local dev server
└── README.md                  # Dokumentasi proyek
```

---

## 🛠️ Step-by-Step Cara Mengembangkan & Menjalankan

### Langkah 1: Membuka Website Secara Langsung
Tidak memerlukan instalasi server atau node.js apapun:
- Masuk ke folder `d:\jajanlokal`.
- Klik ganda file `index.html` (atau file halaman manapun) untuk membukanya di browser Google Chrome, Edge, atau Firefox. Seluruh navigasi antar halaman berfungsi penuh.

### Langkah 2: Mengubah / Menambah Menu Baru
Untuk menambah kue baru atau mengganti harga, buka file `data/menu.json`:
```json
{
  "id": "lemper-ayam-spesial",
  "nama": "Lemper Ayam Bakar Spesial",
  "kategori": "kue-basah",
  "kategoriLabel": "Kue Tradisional",
  "harga": 3000,
  "hargaDisplay": "Rp 3.000 / pcs",
  "gambar": "assets/welcome.jpg",
  "deskripsi": "Ketan pulen dengan isian ayam suwir gurih berbalut daun pisang bakar harum.",
  "badge": "Menu Baru"
}
```
*Halaman `menu-produk.html` akan langsung menampilkan menu tersebut secara otomatis.*

### Langkah 3: Menambah Artikel Blog Baru
Buka file `data/artikel.json` dan tambahkan objek artikel baru dengan `slug`, `judul`, `kategori`, `tanggal`, `waktuBaca`, `ringkasan`, `gambar`, dan array paragraf `isi`.

### Langkah 4: Menjalankan dengan Dev Server (Opsional jika Node.js terpasang)
```bash
npm install
npm run dev
```

### Langkah 5: Publikasi ke Internet (Hosting Gratis)
Untuk membuat website online dengan URL publik:
1. Kunjungi [Netlify Drop](https://app.netlify.com/drop).
2. Tarik (*drag and drop*) seluruh folder `d:\jajanlokal` ke dalam kotak upload Netlify.
3. Website akan langsung aktif online dengan sertifikat HTTPS gratis dalam waktu kurang dari 1 menit!
