
import express from 'express';
import apiRoutes from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import errorHandler from './middleware/error.middleware.js';

const app = express();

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
