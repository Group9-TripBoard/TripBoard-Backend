
import express from 'express';
import apiRoutes from './routes/index.js';

const app = express();

// Middleware
app.use(express.json());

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

export default app;
