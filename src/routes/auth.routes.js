
import express from 'express';
import {
    register,
    login
} from '../controllers/auth.controller.js';

import validate from '../middleware/validate.middleware.js';
import { loginLimiter } from '../middleware/rateLimit.middleware.js';

import {
    registerSchema,
    loginSchema
} from '../validators/auth.validation.js';

const router = express.Router();

router.post('/register', validate(registerSchema), register);

router.post('/login', loginLimiter, validate(loginSchema), login);

export default router;
