# Pertanyaan & Jawaban README (Bootstrap)

### 1. Mengapa memilih konfigurasi `col-` tertentu untuk tiap breakpoint?
Setiap ukuran layar butuh tampilan grid berbeda agar tetap rapi dan mudah dibaca:
- `col-12` → di layar kecil (mobile), 1 posting per baris supaya jelas.
- `col-sm-6` → di layar sedang, jadi 2 posting per baris.
- `col-md-4` → di layar lebih lebar, jadi 3 posting per baris.
- `col-lg-3` → di layar besar (desktop), jadi 4 posting per baris.

Pendekatan ini membuat tampilan **responsif** dan nyaman di semua perangkat.

---

### 2. Bagaimana memastikan tombol Follow/Edit Profile tetap mudah dijangkau di mobile?
Tombol dibuat dalam **dua versi**:
- `d-none d-sm-inline-block` → tampil di desktop/tablet (samping username).
- `d-sm-none` → tampil khusus di navbar saat mobile (posisi atas dan selalu terlihat).

Dengan cara ini, tombol selalu mudah dijangkau baik di layar besar maupun kecil.

---

### 3. Jika postingan bertambah jadi 50, apa potensi masalah dan bagaimana solusi grid mengatasinya?
**Potensi masalah:**
- Grid jadi sangat panjang → user harus scroll jauh.
- Loading gambar lebih lambat karena jumlah file bertambah.

**Solusi dengan grid:**
- Bootstrap grid otomatis menata semua gambar agar layout tetap rapi.
- Tambahkan **lazy loading** gambar untuk menjaga performa.
- Bisa ditambah **pagination** atau **infinite scroll** agar postingan tidak langsung menumpuk semua di satu halaman.

# Penjelasan Desain

## ✨ Fitur Utama
1. **Navbar**
   - Fixed di atas.
   - Menampilkan logo "Instagram".
   - Tombol `Follow` dan `Edit Profile` akan muncul otomatis sesuai ukuran layar.

2. **Profile Section**
   - Foto profil berbentuk lingkaran.
   - Informasi username, jumlah posting, followers, dan following.
   - Tombol `Follow / Unfollow` interaktif.
   - Bio singkat dengan tambahan musik mini-player:
     - Tombol play/pause.
     - Equalizer animasi aktif saat musik diputar.

3. **Feed (Galeri Foto)**
   - Grid responsif menggunakan Bootstrap (`col` system).
   - Setiap foto bisa diklik untuk membuka modal tampilan besar.

4. **Modal Gambar**
   - Menampilkan foto dengan ukuran lebih besar.
   - Tombol like dengan ikon hati (`♥`) yang bisa toggle (like/unlike).

5. **Footer**
   - Bagian bawah sederhana berisi copyright.

---

## 🎨 Desain & Styling
- **Bootstrap 5** → digunakan untuk grid system, navbar, tombol, dan modal.
- **Custom CSS**:
  - Foto profil bulat dengan ukuran tetap.
  - Efek hover pada card foto (sedikit zoom).
  - Modal transparan dengan tombol like bergaya Instagram.
  - Animasi equalizer musik dengan `@keyframes`.

---

## ⚙️ Interaksi dengan JavaScript
- **Music Player**  
  Play/pause musik bio + tampilkan/sembunyikan equalizer.
- **Follow Button**  
  Klik tombol akan toggle teks (`Follow ↔ Following`) dan warna tombol.
- **Image Modal**  
  Klik foto feed untuk membuka modal + tombol like interaktif.

---