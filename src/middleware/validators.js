const { body, validationResult } = require('express-validator');

exports.registerValidator = [
    body('email').isEmail().withMessage('Podaj poprawny email').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Hasło musi mieć min. 8 znaków'),
    body('username').trim().notEmpty().withMessage('Nazwa użytkownika jest wymagana'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ status: 'fail', errors: errors.array() });
        }
        next();
    }
];