const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.hashPassword = async (password) => {
    return await bcrypt.hash(password, 12); // Minimum 10 rounds salt (wymaganie 5%)
};

exports.generateTokens = (userId, role) => {
    const accessToken = jwt.sign({ id: userId, role: role }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
};