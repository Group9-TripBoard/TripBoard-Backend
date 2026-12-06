import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Check whether the requesting user is an authorised trip manager
const getTripManager = async (tripId, userId) => {
    const membership = await prisma.tripMember.findUnique({
        where: {
            tripId_userId: {
                tripId,
                userId
            }
        }
    });

    if (!membership) {
        throw new ApiError(404, 'Trip not found');
    }

    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage trip members'
        );
    }

    return membership;
};

// Retrieve all members of a trip
export const getTripMembers = async (tripId, userId) => {
    const membership = await prisma.tripMember.findUnique({
        where: {
            tripId_userId: {
                tripId,
                userId
            }
        }
    });

    if (!membership) {
        throw new ApiError(404, 'Trip not found');
    }

    const members = await prisma.tripMember.findMany({
        where: { tripId },
        select: {
            id: true,
            tripId: true,
            role: true,
            expectedContribution: true,
            joinedAt: true,
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            joinedAt: 'asc'
        }
    });

    return members;
};

// Update a trip member's role
export const updateMemberRole = async (
    tripId,
    memberId,
    userId,
    role
) => {
    await getTripManager(tripId, userId);

    const targetMember = await prisma.tripMember.findFirst({
        where: {
            id: memberId,
            tripId
        }
    });

    if (!targetMember) {
        throw new ApiError(404, 'Trip member not found');
    }

    if (targetMember.role === 'ORGANISER') {
        throw new ApiError(
            403,
            'The organiser role cannot be changed'
        );
    }

    const updatedMember = await prisma.tripMember.update({
        where: { id: memberId },
        data: { role },
        select: {
            id: true,
            tripId: true,
            role: true,
            joinedAt: true,
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });

    return updatedMember;
};

// Remove a member from a trip
export const removeTripMember = async (
    tripId,
    memberId,
    userId
) => {
    const manager = await getTripManager(tripId, userId);

    const targetMember = await prisma.tripMember.findFirst({
        where: {
            id: memberId,
            tripId
        }
    });

    if (!targetMember) {
        throw new ApiError(404, 'Trip member not found');
    }

    if (targetMember.role === 'ORGANISER') {
        throw new ApiError(
            409,
            'The organiser cannot be removed from the trip'
        );
    }

    if (targetMember.id === manager.id) {
        throw new ApiError(
            403,
            'You cannot remove yourself using this endpoint'
        );
    }

    await prisma.tripMember.delete({
        where: { id: memberId }
    });
};