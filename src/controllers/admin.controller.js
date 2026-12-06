import {
    getAllUsers,
    getUserById,
    updateUserStatus
} from '../services/admin.service.js';

export const getUsers = async (req, res, next) => {
    try {
        const data = await getAllUsers();

        res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const getUser = async (req, res, next) => {
    try {
        const data = await getUserById(req.params.userId);

        res.status(200).json({
            success: true,
            message: 'User retrieved successfully',
            data
        });
    } catch (error) {
        next(error);
    }
};

export const changeUserStatus = async (req, res, next) => {
    try {
        const data = await updateUserStatus(
            req.params.userId,
            req.body.status
        );

        res.status(200).json({
            success: true,
            message: 'User account status updated successfully',
            data
        });
    } catch (error) {
        next(error);
    }
};