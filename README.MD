# Laporan Hasil Praktikum: Final Project Aplikasi Berbasis Container

## Identitas Mahasiswa

- **Nama:** Naro Gabriel Sotarduga Pasaribu
- **NIM:** 2415354069
- **Kelas/Rombel:** D4 TRPL A
- **Tanggal Praktikum:** 20 Mei 2026

## Teknologi & Tools yang Digunakan

- **Sistem Operasi:** Windows 11 
- **Containerization:** Docker & Docker Hub
- **Bahasa Pemrograman / Framework:** Node.js
- **Tools Lain:** VS Code, Git, Browser

# Langkah-Langkah Praktikum & Dokumentasi

## Pengujian Docker Compose, Volume, Network, dan Container

### Menjalankan Docker Compose

Project dijalankan menggunakan perintah:

```bash
docker compose up --build
```

Hasil:[Build](img/compose_up.png)

* Container backend berhasil dijalankan.
* Container MySQL berhasil dijalankan.
* Backend berhasil terhubung dengan database MySQL.

Log berhasil:

```bash
MySQL Connected
Table users ready
Server running on port 3000
```

### Pengujian Container

Melihat container yang berjalan:

```bash
docker ps
```

Hasil:[Container](img/docker_ps.png)

* Container backend aktif.
* Container mysql aktif.

### Pengujian Docker Volume

Melihat volume Docker:

```bash
docker volume ls
```

Hasil:[Volume](img/docker_volume.png)

* Volume `mysql_data` berhasil dibuat untuk penyimpanan database.

### Pengujian Docker Network

Melihat network Docker:

```bash
docker network ls
```

Hasil:[network](img/docker_volume.png)

* Docker Compose otomatis membuat network agar service backend dan mysql dapat saling terhubung.


## Pengujian Endpoint

### 1. GET /users

Pengujian dilakukan melalui browser:

```txt
http://localhost:3000/users
```

Response awal:[get](img/get.png)

```json
[]
```

### 2. POST /users

Pengujian dilakukan menggunakan PowerShell:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users" `
-Method POST `
-Headers @{"Content-Type"="application/json"} `
-Body '{"name":"Naro","email":"sanglord12@gmail.com"}'
```

Response:[post](img/post_user.png)

```json
{
  "message": "User berhasil ditambahkan"
}
```

### 3. GET /users Setelah POST

Pengujian kembali dilakukan melalui browser:

```txt
http://localhost:3000/users
```

Response:[GetUser](img/get_user.png)

```json
[
  {
    "id": 1,
    "name": "Naro",
    "email": "sanglord12@gmail.com"
  }
]
```

### 4. PUT /users/:id

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users/1" `
-Method PUT `
-Headers @{"Content-Type"="application/json"} `
-Body '{"name":"Naro rispek","email":"skululu12@gmail.com"}'
```

Response:[Put](img/update.png)

```json
{
  "message": "User berhasil diupdate"
}
```

### 5. DELETE /users/:id

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/users/1" `
-Method DELETE
```

Response:[Delete](img/delete.png)

```json
{
  "message": "User berhasil dihapus"
}
```


## Pengujian Upload Docker Hub

### Login Docker Hub

```bash
docker login
```

### Build Image

```bash
docker build -t username/user-service .
```

### Tag Image

```bash
docker tag username/user-service username/user-service:latest
```

### Upload Image ke Docker Hub

```bash
docker push username/user-service:latest
```

Hasil:[Push](img/push.png)

* Image backend berhasil diupload ke Docker Hub.
* Image dapat diakses melalui repository Docker Hub pengguna.


## Pengujian Tambahan

### Pengujian Persistensi Data

Dilakukan restart container menggunakan:

```bash
docker compose down
docker compose up



