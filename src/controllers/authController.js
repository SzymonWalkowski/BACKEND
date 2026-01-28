const prisma = require('../config/db');
const authUtils = require('../utils/auth');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    try {
        const { email, username, password } = req.body;

        // 1. Hashujemy hasło (Wymaganie: Bezpieczne hashowanie bcrypt)
        const hashedPassword = await authUtils.hashPassword(password);

        // 2. Zapisujemy w Postgres (Prisma)
        const user = await prisma.user.create({
            data: {
                email,
                username,
                password: hashedPassword,
                role: 'user' // Domyślna rola dla RBAC
            }
        });

        res.status(201).json({ status: 'success', message: 'Użytkownik zarejestrowany' });
    } catch (err) {
        res.status(400).json({ status: 'error', message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Szukamy usera w Postgresie
        const user = await prisma.user.findUnique({ where: { email } });

        // Jeśli Prisma nie znalazła usera (bo rejestracja się nie udała przez błąd 'role')
        if (!user) {
            return res.status(401).json({ status: 'error', message: 'Błędny email lub hasło' });
        }

        // 2. Porównujemy hasła (bcrypt)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ status: 'error', message: 'Błędny email lub hasło' });
        }

        // 3. Generujemy tokeny korzystając z Twojego utils/auth.js
        // Przekazujemy userId i role (z bazy lub domyślną)
        const tokens = authUtils.generateTokens(user.id, user.role || 'user');

        // 4. Wysyłamy odpowiedź do Frontendu (Next.js)
        return res.status(200).json({
            status: 'success',
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                role: user.role || 'user'
            }
        });

    } catch (err) {
        console.error("KRYTYCZNY BŁĄD LOGOWANIA:", err);
        res.status(500).json({ status: 'error', message: 'Błąd serwera podczas logowania' });
    }
};