import {
    getTripMembers as getTripMembersService,
    updateMemberRole as updateMemberRoleService,
    removeTripMember as removeTripMemberService
} from '../services/member.service.js';

// Retrieve all members of a trip
export const getTripMembers = async (req, res, next) => {
    try {
        const members = await getTripMembersService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip members retrieved successfully',
            data: members
        });
    } catch (error) {
        next(error);
    }
};

// Update a trip member's role
export const updateMemberRole = async (req, res, next) => {
    try {
        const member = await updateMemberRoleService(
            req.params.tripId,
            req.params.memberId,
            req.user.id,
            req.body.role
        );

        res.status(200).json({
            success: true,
            message: 'Trip member role updated successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

// Remove a member from a trip
export const removeTripMember = async (req, res, next) => {
    try {
        await removeTripMemberService(
            req.params.tripId,
            req.params.memberId,
            req.user.id
        );

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};