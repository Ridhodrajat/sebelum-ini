# Sebelum Ini

Website satu halaman untuk membuat kisah *past life* fiksi dari nama panggilan, bulan lahir, dan sifat. Setiap hasil memiliki ilustrasi tokoh dan bagian pekerjaan, kisah cinta, titik balik, serta warisan. Cerita dibuat langsung di browser tanpa login, layanan AI, atau penyimpanan data. Ilustrasi dibuat sekali dan disimpan sebagai aset statis.

## Menjalankan lokal

Jalankan server statis dari folder ini, misalnya `npx serve .`, lalu buka alamat yang ditampilkan. File `index.html` memakai JavaScript module sehingga sebaiknya tidak dibuka melalui `file://`.

## Pengujian

`node --test tests/story.test.mjs`

## Hosting

Deploy folder ini sebagai situs statis di Vercel. Tidak ada build command atau variabel lingkungan yang diperlukan.
