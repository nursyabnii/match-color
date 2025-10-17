# 🎮 Macth Color (Neon Style)
Sebuah game web klasik berbasis memori yang menantang pemain untuk mengingat dan mengulangi urutan warna yang terus bertambah panjang. Didesain dengan estetika neon modern yang menarik secara visual.

## Deskripsi
"Match Color" adalah implementasi dari game elektronik populer "Simon". Komputer akan memberikan urutan warna yang menyala, dan pemain harus menirunya dengan benar. Setiap putaran yang berhasil akan meningkatkan level, menambah satu warna baru ke dalam urutan, dan membuatnya semakin menantang.

## ✨ Fitur Utama
1. Desain Neon Modern: Tampilan visual yang menarik dengan latar belakang gelap dan efek cahaya neon yang mencolok.
2. Gameplay Tanpa Batas: Terus mainkan hingga Anda membuat kesalahan. Seberapa tinggi level yang bisa Anda capai?
3. Penyimpanan Level Tertinggi: Game secara otomatis menyimpan skor tertinggi Anda di browser menggunakan localStorage, jadi Anda selalu bisa mencoba untuk mengalahkan rekor pribadi Anda.
4. Efek Suara Interaktif: Setiap tombol warna memiliki suara unik, memberikan umpan balik audio yang memuaskan saat bermain.
5. Desain Responsif: Dibuat agar dapat dimainkan dengan nyaman di berbagai ukuran layar.

## 💻 Teknologi yang Digunakan
- HTML5: Struktur dasar dan konten game.
- CSS3: Styling, desain neon, dan animasi.
- JavaScript (ES6): Logika game, manipulasi DOM, manajemen state, dan interaksi pengguna.

## 🚀 Cara Bermain
1. Buka File index.html: Jalankan game dengan membuka file index.html di browser web favorit Anda (seperti Chrome, Firefox, atau Edge).
2. Mulai Permainan: Klik tombol "Mulai" untuk memulai.
3. Perhatikan Urutan: Perhatikan baik-baik urutan warna yang ditampilkan oleh komputer.
4. Ulangi Urutan: Setelah komputer selesai, klik tombol-tombol warna dengan urutan yang sama persis.
5. Lanjut ke Level Berikutnya: Jika urutan Anda benar, Anda akan maju ke level berikutnya, dan satu warna baru akan ditambahkan ke urutan.
6. Game Over: Jika Anda salah menekan, permainan berakhir dan skor akhir Anda akan ditampilkan. Anda bisa menekan "Mulai Lagi" untuk mencoba kembali.

## 🛠️ Setup Lokal
Untuk menjalankan proyek ini di komputer lokal Anda, ikuti langkah-langkah berikut:
Clone atau Unduh Repositori
Jika menggunakan Git
```git clone https://github.com/NAMA_PENGGUNA_ANDA/NAMA_REPOSITORI_ANDA.git```
Atau cukup unduh file ZIP dan ekstrak.

Pastikan Struktur File Benar Pastikan Anda memiliki struktur folder seperti di bawah ini, terutama folder sounds untuk efek suara.
```
/project-folder
|-- index.html
|-- style.css
|-- game.js
|-- /sounds
    |-- green.wav
    |-- red.wav
    |-- yellow.wav
    |-- blue.wav
    |-- error.wav
```
Buka index.html Cukup buka file index.html di browser Anda. Tidak ada server atau dependensi yang perlu diinstal.