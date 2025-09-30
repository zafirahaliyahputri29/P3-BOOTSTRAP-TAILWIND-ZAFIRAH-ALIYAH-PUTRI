# Pertanyaan dan Jawaban README (Tailwind CSS)

### 1. Jelaskan keputusan grid-cols/gap di tiap breakpoint — kenapa begitu?
- `grid-cols-1` di mobile → agar foto besar dan jelas.
- `grid-cols-2` / `grid-cols-3` di tablet → menampilkan lebih banyak foto tanpa terlalu kecil.
- `grid-cols-4` di desktop → tampilan lebih padat dan mirip Instagram asli.
- `gap-2` dipilih agar antar foto punya jarak yang nyaman dilihat.

---

### 2. Bagaimana kamu memanfaatkan utility responsive Tailwind untuk memecahkan masalah layout di mobile?
- Dengan `sm:`, `md:`, `lg:` layout otomatis menyesuaikan ukuran layar.
- Tombol **Follow/Edit Profile** disembunyikan di satu konteks dan ditampilkan di konteks lain:
  - `hidden sm:inline-block` → tampil di desktop/tablet.
  - `sm:hidden` → tampil di mobile navbar.
- Grid responsif (`grid-cols`) menata ulang feed sesuai ukuran layar.

---

### 3. Jelaskan trade-off antara memakai banyak utility classes vs membuat component CSS sendiri?
- **Utility classes (Tailwind)**  
  ✔ Cepat dipakai, fleksibel, konsisten.  
  ✘ HTML bisa jadi penuh dengan class, agak "berantakan".

- **Custom component CSS**  
  ✔ Lebih rapi, reusable, bisa dipakai ulang di banyak halaman.  
  ✘ Membutuhkan setup ekstra, kadang keluar dari prinsip utility-first.

---

## Cara Menjalankan
1. Simpan file sebagai `index.html`.
2. Letakkan file gambar (`Z0.jpg`, `Z1.jpg`, dll) di folder yang sama.
3. Buka `index.html` di browser.

# Penjelasan Desain

## ✨ Fitur Utama
1. **Navbar**
   - Fixed di atas, dengan background putih + shadow tipis.
   - Menampilkan logo "Instagram".
   - Tombol `Follow` dan `Edit Profile` otomatis muncul untuk layar kecil (mobile).

2. **Profile Section**
   - Foto profil berbentuk lingkaran (rounded-full).
   - Username, tombol follow/edit (hanya tampil pada layar medium ke atas).
   - Statistik profil: jumlah post, followers, dan following.
   - Bio singkat di bawah info.

3. **Feed (Galeri Foto)**
   - Grid responsif (`grid-cols-1 → grid-cols-4`).
   - Foto berbentuk **kotak (aspect-square)** dengan sudut rounded.
   - Menyesuaikan jumlah kolom sesuai ukuran layar.

4. **Footer**
   - Sederhana dengan border atas.
   - Teks kecil abu-abu di tengah.

---

## 🎨 Desain & Styling
- **Tailwind CSS** digunakan sepenuhnya untuk layouting & styling:
  - `flex`, `grid`, `rounded`, `shadow`, `text-sm`, dll.
  - Utilitas `aspect-square` menjaga feed foto tetap persegi.

---