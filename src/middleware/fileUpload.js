const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Konfiguracja pamięci (nie zapisujemy od razu na dysk, bo Sharp musi to najpierw obrobić)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Tylko obrazy są dozwolone!'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // Limit 2MB
    fileFilter: fileFilter
});

// Middleware do obróbki Sharp (Wymaganie 4% - przetwarzanie obrazów)
const resizeAvatar = async (req, res, next) => {
    if (!req.file) return next();

    // Generowanie unikalnej nazwy (Wymaganie: bezpieczne nazywanie)
    req.file.filename = `user-${Date.now()}.jpeg`;

    await sharp(req.file.buffer)
        .resize(300, 300) // Zmiana rozmiaru
        .toFormat('jpeg')
        .jpeg({ quality: 90 }) // Kompresja
        .toFile(`uploads/avatars/${req.file.filename}`); // Zapis na serwerze

    next();
};

module.exports = { upload, resizeAvatar };