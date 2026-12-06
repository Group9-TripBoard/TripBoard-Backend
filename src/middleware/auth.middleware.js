
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';
import { verifyToken } from '../utils/token.js';

const authenticate = async (req, res, next) => {
    try {
        // Get the token from the Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new ApiError(401, 'Authentication token is required');
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            throw new ApiError(401, 'Authentication token is required');
        }

        // Verify the token
        const decoded = verifyToken(token);

        // Find the user associated with the token
        const user = await prisma.user.findUnique({
            where: { id: decoded.sub },
            select: {
                id: true,
                name: true,
                email: true,
                platformRole: true,
                status: true
            }
        });

        if (!user) {
            throw new ApiError(401, 'User account not found');
        }

        if (user.status !== 'ACTIVE') {
            throw new ApiError(403, 'Your account is suspended');
        }

        // Attach authenticated user to the request
        req.user = user;

        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError' ||
            error.name === 'NotBeforeError') {
            return next(new ApiError(401, 'Invalid or expired authentication token'));
        }

        next(error);
    }
};

export default authenticate;
