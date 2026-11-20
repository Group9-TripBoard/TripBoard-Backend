const express = require('express');
const router = express.Router();

const { getTrips } = require('../controllers/trip.controller');

router.get('/', getTrips);

module.exports = router;