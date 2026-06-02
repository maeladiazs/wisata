# wisata

Projek pemrograman web — aplikasi wisata sederhana (Node.js + Express).

## Fitur

- Backend Express dengan REST API destinasi wisata
- Halaman frontend statis yang menampilkan daftar destinasi

## Menjalankan server

```bash
npm install
npm start
```

Server berjalan di `http://localhost:3000` (atau port dari variabel `PORT`).

## Endpoint API

| Method | Path                    | Keterangan                  |
| ------ | ----------------------- | --------------------------- |
| GET    | `/api/health`           | Status server               |
| GET    | `/api/destinations`     | Daftar semua destinasi      |
| GET    | `/api/destinations/:id` | Detail satu destinasi       |
