
import { getUserProfile } from '../services/user.service.js';
import ApiError from '../utils/ApiError.js';

export const getMe = async (req, res, next) => {
    try {
        const user = await getUserProfile(req.user.id);

        if (!user) {
            throw new ApiError(404, 'User not found');
        }

        res.status(200).json({
            success: true,
            message: 'User profile retrieved successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};
