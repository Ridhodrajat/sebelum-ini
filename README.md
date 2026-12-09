# Sebelum Ini

Website satu halaman untuk membuat kisah *past life* fiksi dari nama panggilan, bulan lahir, dan sifat. Cerita dibuat langsung di browser tanpa login, layanan AI, atau penyimpanan data.

## Menjalankan lokal

Jalankan server statis dari folder ini, misalnya `npx serve .`, lalu buka alamat yang ditampilkan. File `index.html` memakai JavaScript module sehingga sebaiknya tidak dibuka melalui `file://`.

## Pengujian

`node --test tests/story.test.mjs`

## Hosting

Deploy folder ini sebagai situs statis di Vercel. Tidak ada build command atau variabel lingkungan yang diperlukan.
