# Walsify API – Dokumentacja Techniczna i Wdrożeniowa 🎵

Kompletny system backendowy platformy muzycznej realizujący architekturę mikroserwisową, zaawansowane bezpieczeństwo oraz konteneryzację.

## 📁 Architektura i Struktura Projektu (File-by-File)

### `/src` – Serce aplikacji
* **`app.js`**: Główna konfiguracja Express. Integracja middleware (Helmet, CORS, Morgan), definicja tras i globalna obsługa błędów.
* **`server.js`**: Punkt wejścia. Obsługuje start serwera oraz **Graceful Shutdown** (bezpieczne zamykanie połączeń).

### `/src/config` – Połączenia z bazami
* **`db.js`**: Konfiguracja **Prisma Client** z adapterem `pg`. Zarządza pulą połączeń do PostgreSQL (SQL).
* **`mongo.js`**: Połączenie z **MongoDB** za pomocą Mongoose do celów logowania aktywności (NoSQL).

### `/src/controllers` – Logika biznesowa
* **`authController.js`**: Obsługa rejestracji, logowania i wydawania tokenów JWT.
* **`statsController.js`**: Agregacja danych z MongoDB (statystyki odtworzeń i logi).
* **`trackController.js`**: Zarządzanie bazą utworów muzycznych.

### `/src/middleware` – Warstwy pośrednie
* **`authMiddleware.js`**: Weryfikacja tokenów JWT i implementacja **RBAC** (sprawdzanie ról admin/user).
* **`errorMiddleware.js`**: Centralny mechanizm przechwytywania wyjątków (Global Error Handler).
* **`fileUpload.js`**: Integracja **Multer + Sharp**. Walidacja plików i procesowanie obrazów (resize/format).
* **`validators.js`**: Reguły walidacyjne **express-validator** dla danych wejściowych.

### `/src/models` – Modele danych
* **`Activity.js`**: Schemat Mongoose dla logów aktywności w MongoDB.
* *(Modele SQL definiowane są w `prisma/schema.prisma`)*

### `/src/routes` – Definicje ścieżek
* **`authRoutes.js`**: Endpointy tożsamości (Register, Login, Avatar Upload).
* **`statsRoutes.js`**: Endpointy analityczne.
* **`trackRoutes.js`**: Zarządzanie kontentem muzycznym.

### `/src/utils` – Narzędzia pomocnicze
* **`auth.js`**: Logika generowania JWT oraz hashowania haseł (**Bcrypt 12 rounds**).
* **`logger.js`**: Konfiguracja **Winston** (Structured JSON Logging z rotacją plików).

---

## 🚀 Istotne Komendy

### Developer Mode
```bash
npm run dev          # Uruchamia nodemon (hot-reload)


npx prisma generate  # Generuje klienta Prisma po zmianie schematu
npx prisma migrate dev # Tworzy migrację i aktualizuje strukturę Postgres

docker-compose up --build   # Buduje i uruchamia API, Postgres i Mongo
docker-compose down         # Zatrzymuje kontenery i czyści sieć



Metoda,Ścieżka,Opis,Zabezpieczenie
POST,/api/v1/auth/register,Tworzenie konta (Bcrypt),Publiczne
POST,/api/v1/auth/login,Logowanie (Zwraca JWT),Publiczne
POST,/api/v1/auth/upload-avatar,Upload & Resize awatara,JWT Required
GET,/api/v1/stats,Pobranie logów z MongoDB,JWT Admin
GET,/health,Status i uptime aplikacji,Publiczne
GET,/api-docs,Dokumentacja Swagger UI,Publiczne