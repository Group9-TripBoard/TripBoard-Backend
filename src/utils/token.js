
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in the .env file');
}

// Generate an authentication token
export const generateToken = (userId) => {
    return jwt.sign(
        { sub: userId },
        JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d'
        }
    );
};

// Verify an authentication token
export const verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
};
