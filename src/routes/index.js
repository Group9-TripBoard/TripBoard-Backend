
import express from 'express';
import tripRoutes from './trip.routes.js';

const router = express.Router();

router.use('/trips', tripRoutes);

export default router;
