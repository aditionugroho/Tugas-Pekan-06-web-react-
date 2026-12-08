# Ceria Belajar

Aplikasi pembelajaran anak untuk mengenal huruf, angka, dan warna. Frontend dibangun dengan React dan Vite, sedangkan backend dibangun dengan NestJS.

## Struktur Project

- `frontend/`: aplikasi React
- `backend/`: REST API NestJS + Prisma + PostgreSQL untuk data pelajaran
- `docs/screenshots/`: lokasi screenshot pengumpulan tugas

## Menjalankan Aplikasi

### Backend

```powershell
cd backend
npm install
```

Siapkan PostgreSQL dan jalankan migrasi:

```powershell
npm run db:up
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```

API berjalan di `http://localhost:3000`. Database PostgreSQL tersimpan melalui Docker volume `ceria_belajar_data`, sehingga datanya tetap ada setelah server atau container di-restart.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173`.

## Endpoint Pelajaran

- `GET /lessons`
- `GET /lessons/:id`
- `POST /lessons`
- `PATCH /lessons/:id`
- `DELETE /lessons/:id`

Pengujian endpoint tersedia di `backend/lessons.http`.

## PostgreSQL dan Prisma

- Prisma schema: `backend/prisma/schema.prisma`
- Model utama: `Lesson`
- Migrasi awal: `backend/prisma/migrations/`
- Provider database: `backend/src/prisma/prisma.service.ts`
- Konfigurasi Docker: `backend/docker-compose.yml`

## Screenshot Pengumpulan

Simpan screenshot tahapan implementasi dan tampilan desktop/mobile pada folder `docs/screenshots/`.
