const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');
require('dotenv').config();

// Tworzymy pulę połączeń (Connection Pooling - wymaganie 4%)
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const adapter = new PrismaPg(pool);

// Tworzymy jedną instancję klienta na całą aplikację
const prisma = new PrismaClient({ adapter });

module.exports = prisma;