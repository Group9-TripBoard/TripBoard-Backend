
import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import errorHandler from './middleware/error.middleware.js';

const app = express();

// CORS configuration
const defaultOrigins = [
    'http://localhost:5173',
    'http://localhost:3000'
];

const configuredOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim())
    : [];

const allowedOrigins = [...defaultOrigins, ...configuredOrigins];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(null, false);
    }
}));

// Middleware
app.use(express.json());

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use('/api', apiRoutes);

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to TripBoard Backend API',
        status: 'Running'
    });
});

// Health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        message: 'TripBoard API is healthy',
        status: 'OK'
    });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

export default app;
