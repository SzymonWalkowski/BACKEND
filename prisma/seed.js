const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');
require('dotenv').config();

// Tworzymy natywną pulę połączeń PostgreSQL (Connection Pooling - wymaganie 4%)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Start seedowania bazy przez Adapter...');

    // Czyścimy bazę
    await prisma.playlistTrack.deleteMany();
    await prisma.like.deleteMany();
    await prisma.playlist.deleteMany();
    await prisma.track.deleteMany();
    await prisma.user.deleteMany();

    // Dodajemy dane
    const user = await prisma.user.create({
        data: {
            email: 'admin@walsify.pl',
            username: 'Szymon',
            password: 'password123',
            playlists: {
                create: { name: 'Moje hity', isPrivate: false }
            }
        }
    });

    console.log(`✅ Sukces! Dodano użytkownika: ${user.username}`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(async () => { await prisma.$disconnect(); });