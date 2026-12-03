import {
    createInvitation as createInvitationService,
    getInvitations as getInvitationsService,
    getInvitationByToken as getInvitationByTokenService,
    acceptInvitation as acceptInvitationService,
    declineInvitation as declineInvitationService
} from '../services/invitation.service.js';

// Create a new trip invitation
export const createInvitation = async (req, res, next) => {
    try {
        const invitation = await createInvitationService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Invitation created successfully',
            data: invitation
        });
    } catch (error) {
        next(error);
    }
};

// Retrieve invitations belonging to a trip
export const getInvitations = async (req, res, next) => {
    try {
        const invitations = await getInvitationsService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Invitations retrieved successfully',
            data: invitations
        });
    } catch (error) {
        next(error);
    }
};

// Preview an invitation using its token
export const getInvitationByToken = async (req, res, next) => {
    try {
        const invitation = await getInvitationByTokenService(
            req.params.token
        );

        res.status(200).json({
            success: true,
            message: 'Invitation retrieved successfully',
            data: invitation
        });
    } catch (error) {
        next(error);
    }
};

// Accept a trip invitation
export const acceptInvitation = async (req, res, next) => {
    try {
        const membership = await acceptInvitationService(
            req.params.token,
            req.user.id,
            req.user.email
        );

        res.status(200).json({
            success: true,
            message: 'Invitation accepted successfully',
            data: membership
        });
    } catch (error) {
        next(error);
    }
};

// Decline a trip invitation
export const declineInvitation = async (req, res, next) => {
    try {
        const result = await declineInvitationService(
    req.params.token,
    req.user.email
);

        res.status(200).json({
            success: true,
            message: 'Invitation declined successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};