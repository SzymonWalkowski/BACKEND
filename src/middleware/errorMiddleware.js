// src/middleware/errorMiddleware.js
const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    // Wymaganie: Spójny format odpowiedzi błędów w JSON
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        // Szczegóły tylko w trybie deweloperskim
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = { globalErrorHandler };