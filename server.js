
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to accept JSON data
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.send('Welcome to TripBoard Backend!');
});

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        message: 'TripBoard API is running successfully',
        status: 'OK'
    });
});

// Test route for retrieving trips
app.get('/api/trips', (req, res) => {
    res.json({
        message: 'Trips retrieved successfully',
        trips: []
    });
});

// Test route for creating a trip
app.post('/api/trips', (req, res) => {
    const trip = req.body;

    res.status(201).json({
        message: 'Trip received successfully',
        data: trip
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`TripBoard server is running on port ${PORT}`);
});
