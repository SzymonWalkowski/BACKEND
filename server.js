const app = require('./src/app');
const dotenv = require('dotenv');
const connectMongo = require('./src/config/mongo'); // Importujemy połączenie z Mongo

dotenv.config({ path: './.env' });

const PORT = process.env.PORT || 5000;

// Funkcja startowa, aby obsłużyć asynchroniczne połączenie z bazą
const startServer = async () => {
    try {
        // 1. Łączymy z MongoDB (Prisma/Postgres działa automatycznie przy zapytaniach)
        await connectMongo();

        // 2. Odpalamy serwer Express
        app.listen(PORT, () => {
            console.log(`🚀 Backend Walsify działa na porcie ${PORT}`);
            console.log(`🐘 Postgres (via Prisma) jest gotowy`);
        });
    } catch (error) {
        console.error('❌ Serwer nie mógł wystartować:', error);
        process.exit(1);
    }
};

const prisma = require('./src/config/db'); // Twój klient Prismy

// Funkcja obsługująca bezpieczne zamknięcie
const gracefulShutdown = async (signal) => {
    console.log(`\nRebound ${signal} received. Zamykanie serwera...`);

    // 1. Przestań przyjmować nowe zapytania
    server.close(async () => {
        console.log('HTTP server closed.');

        // 2. Zamknij połączenie z bazą danych (Prisma/Postgres)
        await prisma.$disconnect();
        console.log('Database connection closed.');

        // 3. Wyjdź z procesu
        process.exit(0);
    });
};

// Nasłuchiwanie na sygnały systemowe (np. CTRL+C lub restart Dockera)
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

startServer();