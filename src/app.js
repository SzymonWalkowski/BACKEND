const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const statsRoutes = require('./routes/statsRoutes');
const authRoutes = require('./routes/authRoutes');
const { globalErrorHandler } = require('./middleware/errorMiddleware');
const logger = require('./utils/logger');

const app = express();

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Walsify API',
            version: '1.0.0',
            description: 'Dokumentacja API platformy muzycznej',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        paths: {
            '/api/v1/auth/register': {
                post: {
                    summary: 'Rejestracja użytkownika',
                    tags: ['Auth'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        email: { type: 'string', example: 'user@test.pl' },
                                        username: { type: 'string', example: 'Szymon' },
                                        password: { type: 'string', example: 'haslo123' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Zarejestrowano' }
                    }
                }
            },
            '/api/v1/auth/login': {
                post: {
                    summary: 'Logowanie',
                    tags: ['Auth'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        email: { type: 'string', example: 'user@test.pl' },
                                        password: { type: 'string', example: 'haslo123' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Zalogowano' }
                    }
                }
            }
        }
    },
    apis: [],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());
app.use(morgan('dev'));

app.use('/avatars', express.static(path.join(__dirname, '../uploads/avatars')));

app.use((req, res, next) => {
    logger.info({
        method: req.method,
        path: req.url,
        ip: req.ip
    });
    next();
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        timestamp: new Date(),
        uptime: process.uptime()
    });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/stats', statsRoutes);

const trackRouter = express.Router();
trackRouter.get('/', (req, res) => res.json({ message: "Muzyka gra!" }));
app.use('/api/v1/tracks', trackRouter);

app.all('*', (req, res, next) => {
    const error = new Error(`Nie znaleziono ścieżki ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

app.use(globalErrorHandler);

module.exports = app;