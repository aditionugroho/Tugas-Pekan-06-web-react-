# Ceria Belajar Backend

REST API NestJS untuk aplikasi pembelajaran anak. Data pelajaran disimpan permanen pada PostgreSQL menggunakan Prisma ORM.

## Persiapan

1. Jalankan Docker Desktop.
2. Aktifkan PostgreSQL:

```powershell
npm run db:up
```

3. Buat Prisma Client dan jalankan migrasi:

```powershell
npm run prisma:generate
npm run prisma:migrate
```

4. Jalankan backend:

```powershell
npm run start:dev
```

API tersedia di `http://localhost:3000`.

## Konfigurasi Database

- Database: `ceria_belajar`
- User: `ceria_user`
- Password: `ceria_password`
- Port: `5432`

Nilai tersebut dapat disesuaikan pada `.env` dan `docker-compose.yml`.

## Endpoint

- `GET /lessons`
- `GET /lessons/:id`
- `POST /lessons`
- `PATCH /lessons/:id`
- `DELETE /lessons/:id`

Contoh request tersedia di `lessons.http`.
