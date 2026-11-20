const express = require('express');
const apiRoutes = require('./routes');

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

module.exports = app;