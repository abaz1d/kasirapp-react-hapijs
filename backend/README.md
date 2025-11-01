# Kasir App Backend

Backend ini menyediakan REST API untuk aplikasi kasir berbasis React. Server dibangun menggunakan Hapi.js dan menyimpan data dalam berkas JSON sehingga cocok untuk kebutuhan praktikum tanpa database relasional.

## Struktur Proyek

```
backend/
├── package.json        # Konfigurasi npm, dependencies, dan scripts
├── server.js           # Entry point Hapi.js, inisialisasi server dan registrasi rute
├── src/
│   ├── data/
│   │   ├── db.json     # Sumber data utama (categories, products, keranjangs, pesanans)
│   │   └── dataAccess.js # Lapisan akses data yang membaca/menulis db.json
│   ├── handlers/
│   │   ├── categoryHandlers.js  # Logika bisnis untuk endpoint kategori
│   │   ├── keranjangHandlers.js # Logika bisnis cart (keranjangs)
│   │   ├── pesananHandlers.js   # Logika bisnis pesanan
│   │   └── productHandlers.js   # Logika bisnis produk
│   ├── routes/
│   │   ├── categories.js # Definisi endpoint kategori + validasi Joi
│   │   ├── keranjangs.js # Definisi endpoint keranjang
│   │   ├── pesanans.js   # Definisi endpoint pesanan
│   │   └── products.js   # Definisi endpoint produk
│   └── utils/
│       └── helpers.js    # Helper umum (perhitungan total, dsb.)
└── README.md             # Dokumentasi backend (berkas ini)
```

### Penjelasan Direktori

- **root**

  - `package.json` berisi daftar dependency seperti `@hapi/hapi`, `@hapi/joi`, dan `hapi-swagger`, serta script `npm start` / `npm run dev`.
  - `server.js` membuat instance Hapi server pada port 3001, mengaktifkan CORS, mendaftarkan plugin dokumentasi (Inert, Vision, Swagger), serta memuat rute dari folder `src/routes`.

- **src/data**

  - `db.json` menyimpan data kategori, produk, keranjang, dan pesanan dalam format JSON. Berkas ini bertindak sebagai database lokal.
  - `dataAccess.js` menyediakan fungsi CRUD untuk setiap koleksi, bertugas membaca dan menulis `db.json` menggunakan `fs.promises`.

- **src/handlers**

  - Setiap handler menangani logika bisnis sebelum/ sesudah akses data. Contoh: `keranjangHandlers` menghitung ulang `total_harga`, `pesananHandlers` merekap `total_bayar` dari daftar menu.
  - Handler juga menangani kesalahan dan mengembalikan HTTP status yang sesuai (200, 201, 404, 500).

- **src/routes**

  - Berkas rute memetakan HTTP method + path ke handler dan mendefinisikan validasi payload menggunakan Joi. Struktur dipisah per resource (`/categories`, `/products`, `/keranjangs`, `/pesanans`) guna memudahkan maintanability.

- **src/utils**
  - `helpers.js` menyimpan fungsi utilitas seperti menghitung total harga, memformat response, hingga pengecekan keberadaan file. Dapat diperluas untuk kebutuhan lain.

## Alur Kerja Backend

1. **Server Start**: Jalankan `npm install` kemudian `npm start` (atau `npm run dev` dengan nodemon). Hapi server aktif di `http://localhost:3001` dengan dashboard Swagger pada `/documentation`.
2. **Request Masuk**: Client (frontend React) memanggil endpoint, misal `GET /products`.
3. **Route -> Handler**: Rute memvalidasi request, lalu mengeksekusi handler terkait.
4. **Handler -> DataAccess**: Handler berinteraksi dengan `dataAccess` untuk membaca/mutakhirkan `db.json`.
5. **Response**: Handler menyiapkan response JSON dan mengembalikan status HTTP yang tepat.

## Endpoint Utama

- `GET /categories` : daftar kategori
- `GET /products` : daftar produk (mendukung filter query seperti `categoryId` atau `category.nama`)
- `GET /keranjangs` : isi keranjang, mendukung filter `product.id`
- `POST /keranjangs` : tambahkan item ke keranjang
- `PUT /keranjangs/{id}` / `DELETE /keranjangs/{id}` : ubah/hapus item keranjang
- `POST /pesanans` : simpan pesanan baru, otomatis menghitung `total_bayar`
- `GET /pesanans` : histori pesanan

## Cara Menjalankan

```bash
cd backend
npm install
npm start        # atau npm run dev untuk hot reload
```

API akan aktif pada `http://localhost:3001/` dan dokumentasi otomatis tersedia di `http://localhost:3001/documentation`.

## Catatan Pengembangan

- Backend ini tidak menggunakan database eksternal; semua perubahan data tersimpan di `src/data/db.json`. Pastikan melakukan backup sebelum deployment.
- Jika ingin berpindah ke database nyata (MySQL/PostgreSQL), cukup ganti implementasi di `dataAccess.js` sambil mempertahankan interface fungsinya.
- Validasi payload dapat diperketat lagi sesuai kebutuhan (mis. saat data sudah konsisten).

Dokumentasi ini dibuat sebagai laporan struktur backend untuk referensi praktikum / kuliah.
