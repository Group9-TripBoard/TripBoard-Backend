import { getDashboard } from '../services/dashboard.service.js';

export const getUserDashboard = async (req, res, next) => {
    try {
        const data = await getDashboard(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Dashboard data retrieved successfully',
            data
        });
    } catch (error) {
        next(error);
    }
};