# ChiliCare

Website statis untuk project akademik **Sistem Pakar Diagnosis Penyakit Tanaman Cabai Menggunakan Metode Certainty Factor**. Aplikasi menggunakan HTML, CSS, JavaScript vanilla, dan LocalStorage; tidak memerlukan server atau login.

## Menjalankan secara lokal

1. Unduh atau clone folder project.
2. Buka `index.html` pada browser modern. Untuk pengalaman yang lebih konsisten, jalankan server lokal statis, misalnya ekstensi VS Code **Live Server** lalu pilih **Open with Live Server**.
3. Pilih gejala dan tingkat keyakinan, kemudian tekan **Proses Diagnosis**.

Bootstrap, Bootstrap Icons, dan Google Fonts dimuat dari CDN sehingga internet diperlukan untuk gaya framework, ikon, dan font eksternal. Gambar cabai dibundel di project. Tampilan fallback tetap tersedia bila Bootstrap gagal dimuat; diagnosis dan riwayat selalu diproses di browser.

## Perhitungan Certainty Factor

- `CF Evidence = CF Pakar × CF User`.
- Kombinasi evidence berurutan: `CF Gabungan = CF1 + CF2 × (1 − CF1)`.
- Hasil akhir adalah `CF Gabungan × 100%`.
- Setiap penyakit dihitung terpisah menggunakan aturan gejala yang diberikan. Hasil diurutkan dari CF tertinggi.
- Nilai keyakinan pengguna yang tersedia: 0,0 (tidak mengalami), 0,4 (rendah), 0,6 (sedang), dan 0,8 (tinggi).

Contoh pengujian Phytophthora (G01=0,4; G02=0,6; G03=0,8) menghasilkan CF Evidence 0,24; 0,12; 0,64, lalu CF gabungan 0,759232 atau **75,92%**.

## Data dan validasi informasi

Data gejala, CF pakar, dan relasi penyakit berada di `js/data.js`; rumus berada di `js/cf.js`; antarmuka serta penyimpanan riwayat berada di `js/app.js`. Bobot dan aturan mengikuti basis pengetahuan yang diberikan. G14 berlabel “Daun menguning”, sedangkan G21 berlabel “Tulang daun menguning” agar kedua gejala dapat dibedakan.

Deskripsi ilmiah penyebab dan rekomendasi penanganan spesifik belum disediakan dalam sumber project. Karena itu, aplikasi menandainya secara eksplisit sebagai data yang perlu diverifikasi dan tidak membuat klaim terapi. Lengkapi dengan rujukan yang dapat dipertanggungjawabkan sebelum digunakan sebagai panduan budidaya.

Nama anggota kelompok merupakan placeholder pada bagian **Pengembang** di `index.html`; ganti dengan nama tim sebelum presentasi.

Riwayat tersimpan di LocalStorage browser, maksimal 50 entri. Data tidak disinkronkan antarperangkat. Pengguna dapat menghapusnya melalui tombol **Hapus riwayat**.

### Kredit gambar

Foto cabai dibundel di `assets/images/` agar ilustrasi tetap tampil tanpa meminta foto dari layanan eksternal. Gambar diadaptasi ukurannya dari Wikimedia Commons:

| File lokal | Karya dan kontributor | Lisensi |
| --- | --- | --- |
| `chilli-fruit.jpg` | [Chilli pepper plant 2](https://commons.wikimedia.org/wiki/File:Chilli_pepper_plant_2.jpg), Pascal Kings | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `chilli-plant.jpg` | [Chilli plant 2](https://commons.wikimedia.org/wiki/File:Chilli_plant_2.jpg), Challiyan | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `chilli-flower.jpg` | [Chilli plant flower](https://commons.wikimedia.org/wiki/File:Chilli_plant_flower.jpg), Miguel Angel Omaña Rojas | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `chilli-pot.jpg` | [Chilli plant in a pot 20](https://commons.wikimedia.org/wiki/File:Chilli_plant_in_a_pot_20.jpg), Netha Hussain | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `chilli-kerala.jpg` | [Chilli in kerala](https://commons.wikimedia.org/wiki/File:Chilli_in_kerala.jpg), Challiyan | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

## Deploy ke Netlify

### Netlify Drop

1. Pastikan `index.html`, `css/`, `js/`, dan `README.md` berada di folder project.
2. Buka [Netlify Drop](https://app.netlify.com/drop) dan masuk/daftar akun Netlify.
3. Seret folder project (atau arsip ZIP berisi isinya) ke area upload.
4. Tunggu proses deploy, lalu buka URL `*.netlify.app` yang diberikan.

### Deploy melalui GitHub

1. Push folder project ke repository GitHub.
2. Di Netlify pilih **Add new site → Import an existing project**, lalu hubungkan repository.
3. Karena ini website statis tanpa proses build, biarkan **Build command** kosong dan isi **Publish directory** dengan `.` (root repository).
4. Pilih **Deploy site**. Setiap push berikutnya dapat memicu deploy otomatis.

Tidak diperlukan konfigurasi build command atau backend. Untuk GitHub Pages, pilih repository pada **Settings → Pages**, gunakan branch utama dan folder root.

## Pengujian

Pengujian manual yang disarankan:

1. Navigasikan semua tautan navbar dan tombol utama; pastikan bagian target terbuka.
2. Proses tanpa memilih gejala; peringatan harus muncul dan tidak menyimpan diagnosis.
3. Pilih G01=0,4, G02=0,6, G03=0,8. Hasil Phytophthora harus menunjukkan evidence 0,24 / 0,12 / 0,64 dan gabungan 75,92%.
4. Pilih gejala dari beberapa aturan dan pastikan alternatif diurutkan dari persentase tertinggi; buka rincian perhitungan tiap penyakit.
5. Uji pilihan keyakinan 0,0, reset, diagnosis ulang, muat ulang browser, dan hapus riwayat.
6. Periksa tampilan pada lebar ponsel, tablet, dan desktop. Data riwayat tersimpan pada browser/perangkat yang sama.
