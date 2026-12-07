# SinemaKampus — Katalog Film (Modul 4 Praktikum Web)

Proyek mandiri **Next.js 16 (App Router, JavaScript, Tailwind CSS)** bertema **Katalog Film** untuk **Tugas Terstruktur Modul 4 Praktikum Pemrograman Web (Data Fetching & Route Handlers API)**.

---

## Struktur Proyek

```text
praktikum-web-modul4/
├── app/
│   ├── api/
│   │   └── film/
│   │       ├── route.js              # GET & POST /api/film
│   │       └── [id]/
│   │           └── route.js          # GET, PATCH, DELETE /api/film/[id]
│   ├── components/
│   │   └── KatalogFilmClient.js      # Client Component UI utama Katalog Film
│   ├── inspirasi/
│   │   ├── page.js                   # Server Component fetch DummyJSON (no-store)
│   │   ├── loading.js                # Loading skeleton state
│   │   └── error.js                  # Error boundary ('use client') + reset()
│   ├── globals.css
│   ├── layout.js                     # Root Layout + navigasi antar-halaman
│   └── page.js                       # Halaman utama katalog film
└── lib/
    └── filmStore.js                  # Store globalThis + validasi payload
```

---

## Menjalankan Proyek

```bash
npm run dev
```

Buka di browser:
- **Halaman Utama (Katalog Film):** `http://localhost:3000`
- **Halaman Inspirasi Camilan Nonton (API Publik DummyJSON):** `http://localhost:3000/inspirasi`
- **Endpoint JSON API:** `http://localhost:3000/api/film`

---

## Panduan Skenario Uji Postman Lengkap

Pastikan server lokal berjalan (`npm run dev`) di `http://localhost:3000`.

### 1. Kasus Sukses (`200 OK` & `201 Created`)

| No | Skenario | Method & URL | Body (JSON) | Status & Ekspektasi |
|----|----------|--------------|-------------|---------------------|
| 1 | Ambil semua film | `GET http://localhost:3000/api/film` | `-` | `200 OK` — `{ total: 4, data: [...] }` |
| 2 | Cari judul (case-insensitive) | `GET http://localhost:3000/api/film?cari=dark` | `-` | `200 OK` — Mengembalikan `The Dark Knight` |
| 3 | Filter genre | `GET http://localhost:3000/api/film?genre=Sci-Fi` | `-` | `200 OK` — Mengembalikan film bergenre `Sci-Fi` |
| 4 | Tambah film baru | `POST http://localhost:3000/api/film` | `{"judul": "Dune: Part Two", "genre": "Sci-Fi", "tahun": 2024, "rating": 8.6}` | `201 Created` — Mengembalikan `id: 5`, `tersedia: true` |
| 5 | Ambil detail film by ID | `GET http://localhost:3000/api/film/5` | `-` | `200 OK` — Mengembalikan detail `Dune: Part Two` |
| 6 | Ubah status & rating | `PATCH http://localhost:3000/api/film/5` | `{"tersedia": false, "rating": 8.9}` | `200 OK` — Status dan rating terbarui |
| 7 | Hapus film by ID | `DELETE http://localhost:3000/api/film/5` | `-` | `200 OK` — Film dengan ID `5` terhapus |

### 2. Kasus Error (`400 Bad Request` & `404 Not Found`)

| No | Skenario | Method & URL | Body (JSON) | Status & Ekspektasi |
|----|----------|--------------|-------------|---------------------|
| 1 | `POST` judul kosong | `POST http://localhost:3000/api/film` | `{"judul": "   ", "genre": "Action", "tahun": 2024}` | `400 Bad Request` — Pesan validasi judul wajib diisi |
| 2 | `POST` tahun tidak valid | `POST http://localhost:3000/api/film` | `{"judul": "Film Uji", "genre": "Drama", "tahun": 1800}` | `400 Bad Request` — Tahun harus bilangan bulat `1900–2030` |
| 3 | `POST` rating di luar rentang | `POST http://localhost:3000/api/film` | `{"judul": "Film Uji", "genre": "Drama", "tahun": 2022, "rating": 15}` | `400 Bad Request` — Rating harus angka `0–10` |
| 4 | `POST` JSON rusak | `POST http://localhost:3000/api/film` | `{"judul": "Rusak"` (kurang `}`) | `400 Bad Request` — `Format JSON tidak valid.` |
| 5 | `GET` ID tidak ditemukan | `GET http://localhost:3000/api/film/999` | `-` | `404 Not Found` — `Film dengan ID 999 tidak ditemukan.` |
| 6 | `PATCH` tipe data salah | `PATCH http://localhost:3000/api/film/1` | `{"tersedia": "ya"}` | `400 Bad Request` — `Field tersedia harus berupa boolean (true/false).` |
| 7 | `PATCH` ID tidak ada | `PATCH http://localhost:3000/api/film/999` | `{"tersedia": false}` | `404 Not Found` — `Film dengan ID 999 tidak ditemukan.` |
| 8 | `DELETE` ID tidak ada | `DELETE http://localhost:3000/api/film/999` | `-` | `404 Not Found` — `Film dengan ID 999 tidak ditemukan.` |

---

## Draft Laporan Singkat Modul 4

### Judul
**Implementasi Katalog Film Fullstack Menggunakan Data Fetching & Route Handlers API pada Next.js 16**

### 1. Tujuan Praktikum
1. Memahami pembuatan RESTful API internal di Next.js 16 App Router menggunakan Route Handlers (`route.js`).
2. Menerapkan pengelolaan state sementara di memori server menggunakan `globalThis` (`lib/filmStore.js`).
3. Menerapkan validasi input dan status code HTTP yang tepat (`200`, `201`, `400`, `404`).
4. Menerapkan *Data Fetching* di **Client Component** (`useEffect` + `fetch`) dan **Server Component** (`async/await` + `cache: 'no-store'`) lengkap dengan `loading.js` dan `error.js`.

### 2. Arsitektur & Implementasi Singkat
- **Penyimpanan Server (`lib/filmStore.js`)**: Menyimpan 4 data awal film (`Interstellar`, `The Dark Knight`, `Parasite`, `Agak Laen`) pada `globalThis.daftarFilmStore` serta counter ID di `globalThis.filmNextIdStore` agar data tetap terjaga saat *Hot Reload*.
- **Route Handlers CRUD (`app/api/film/route.js` & `app/api/film/[id]/route.js`)**:
  - Mendukung `GET` (dengan query `?cari=` dan `?genre=`), `POST`, `GET [id]`, `PATCH [id]`, dan `DELETE [id]`.
  - Dynamic route menggunakan `const { id } = await params;` sesuai konvensi Next.js 16.
- **Antarmuka Utama (`app/components/KatalogFilmClient.js`)**: Menampilkan hero sinema dengan ringkasan KPI (Total Film, Tersedia, Arsip), form tambah film, filter genre & pencarian judul, serta grid kartu bergaya poster film dengan tombol `PATCH` (Arsipkan/Tayangkan) dan `DELETE` (Hapus) tanpa reload halaman.
- **Halaman API Publik (`app/inspirasi/`)**: Halaman **Inspirasi Camilan Nonton** yang mengambil data dari `https://dummyjson.com/recipes?limit=6` menggunakan `fetch(..., { cache: 'no-store' })` di Server Component dengan penanganan `loading.js` dan `error.js`.

### 3. Hasil Pengujian & Dokumentasi Tangkapan Layar

#### A. Pengujian Antarmuka Web
- **[Placeholder Gambar 1: Halaman Utama Katalog Film (`/`) — Tema Sinema Gelap, KPI, Form Tambah Film, Filter Genre, dan Kartu Poster Film]**
- **[Placeholder Gambar 2: Validasi Error Form Tambah Film — Pesan Error saat Judul Kosong atau Tahun Tidak Valid]**
- **[Placeholder Gambar 3: Halaman Inspirasi Camilan Nonton (`/inspirasi`) — Data dari API Publik `dummyjson.com/recipes`]**
- **[Placeholder Gambar 4: Tampilan State `loading.js` / `error.js` pada `/inspirasi`]**

#### B. Pengujian API Menggunakan Postman
- **[Placeholder Gambar 5: Postman `GET /api/film` dan `GET /api/film?cari=...&genre=...` (`200 OK`)]**
- **[Placeholder Gambar 6: Postman `POST /api/film` Data Valid (`201 Created`) & Data Tidak Valid (`400 Bad Request`)]**
- **[Placeholder Gambar 7: Postman `GET /api/film/[id]`, `PATCH /api/film/[id]`, dan `DELETE /api/film/[id]` (`200 OK`)]**
- **[Placeholder Gambar 8: Postman Kasus Error `404 Not Found` untuk ID Tidak Ditemukan]**

### 4. Kesimpulan
Aplikasi **SinemaKampus — Katalog Film** berhasil dibangun menggunakan Next.js 16 App Router dengan pemisahan yang jelas antara Route Handlers API (`app/api/film/...`), store memori server (`lib/filmStore.js`), Client Component bergaya katalog film (`KatalogFilmClient.js`), serta Server Component untuk konsumsi API publik DummyJSON (`app/inspirasi/page.js`) beserta penanganan `loading.js` dan `error.js`.
