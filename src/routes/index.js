const express = require('express');
const tripRoutes = require('./trip.routes');

const router = express.Router();

router.use('/trips', tripRoutes);

module.exports = router;