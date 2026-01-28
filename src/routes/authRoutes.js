const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { registerValidator } = require('../middleware/validators');
const { upload, resizeAvatar } = require('../middleware/fileUpload');
const Activity = require('../models/Activity'); // Ścieżka do pliku, który mi wysłałeś

/**
 * @swagger
 * /api/v1/auth/register:
 * post:
 * summary: Rejestracja nowego użytkownika
 * tags: [Auth]
 * responses:
 * 201:
 * description: Użytkownik zarejestrowany
 */
router.post('/register', registerValidator, authController.register);

/**
 * @swagger
 * /api/v1/auth/login:
 * post:
 * summary: Logowanie użytkownika
 * tags: [Auth]
 * responses:
 * 200:
 * description: Zalogowano pomyślnie
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/v1/auth/upload-avatar:
 * post:
 * summary: Upload i obróbka awatara (Sharp)
 * tags: [User]
 * responses:
 * 200:
 * description: Zdjęcie przetworzone
 */
router.post('/upload-avatar', upload.single('avatar'), resizeAvatar, (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Proszę przesłać plik!' });
    }

    res.status(200).json({
        status: 'success',
        message: 'Zdjęcie pomyślnie przetworzone przez Sharp!',
        imageUrl: `/avatars/${req.file.filename}`
    });
});

/**
 * @swagger
 * /api/v1/auth/stats:
 * get:
 * summary: Pobranie statystyk aktywności (MongoDB)
 * tags: [Stats]
 */
router.get('/stats', async (req, res) => {
    try {
        // Pobieramy 10 ostatnich aktywności
        const stats = await Activity.find()
            .sort({ createdAt: -1 })
            .limit(10);

        res.status(200).json({
            status: 'success',
            results: stats.length,
            data: { stats }
        });
    } catch (err) {
        console.error("Błąd MongoDB:", err);
        res.status(500).json({ status: 'error', message: 'Błąd bazy danych NoSQL' });
    }
});

module.exports = router;