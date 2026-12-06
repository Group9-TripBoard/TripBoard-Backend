
import { randomBytes } from 'node:crypto';
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Create an invitation for a trip
export const createInvitation = async (tripId, userId, invitationData) => {
    const { email, role } = invitationData;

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
            'Only the organiser or co-organiser can invite members'
        );
    }

    const trip = await prisma.trip.findUnique({
        where: { id: tripId },
        select: {
            id: true,
            name: true,
            destination: true
        }
    });

    if (!trip) {
        throw new ApiError(404, 'Trip not found');
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await prisma.user.findUnique({
        where: {
            email: normalizedEmail
        },
        select: {
            id: true
        }
    });

    if (existingUser) {
        const existingMembership = await prisma.tripMember.findUnique({
            where: {
                tripId_userId: {
                    tripId,
                    userId: existingUser.id
                }
            }
        });

        if (existingMembership) {
            throw new ApiError(
                409,
                'This user is already a member of the trip'
            );
        }
    }

    const existingInvitation = await prisma.invitation.findFirst({
        where: {
            tripId,
            email: normalizedEmail,
            status: 'PENDING',
            expiresAt: {
                gt: new Date()
            }
        }
    });

    if (existingInvitation) {
        throw new ApiError(
            409,
            'A pending invitation already exists for this email address'
        );
    }

    const token = randomBytes(32).toString('hex');

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const invitation = await prisma.$transaction(async (tx) => {
        const newInvitation = await tx.invitation.create({
            data: {
                tripId,
                email: normalizedEmail,
                role,
                token,
                invitedById: userId,
                expiresAt
            },
            include: {
                trip: {
                    select: {
                        id: true,
                        name: true,
                        destination: true
                    }
                },
                invitedBy: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        if (existingUser) {
            await tx.notification.create({
                data: {
                    userId: existingUser.id,
                    tripId,
                    type: 'INVITATION',
                    title: 'New trip invitation',
                    message: `${newInvitation.invitedBy.name} invited you to join ${trip.name}.`
                }
            });
        }

        return newInvitation;
    });

    return invitation;
};


// Retrieve invitations belonging to a trip
export const getInvitations = async (tripId, userId) => {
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
            'You do not have permission to view invitations'
        );
    }

    const invitations = await prisma.invitation.findMany({
        where: {
            tripId
        },
        select: {
            id: true,
            tripId: true,
            email: true,
            role: true,
            status: true,
            invitedById: true,
            expiresAt: true,
            createdAt: true,
            updatedAt: true,
            invitedBy: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return invitations;
};


// Preview an invitation using its token
export const getInvitationByToken = async (token) => {
    const invitation = await prisma.invitation.findUnique({
        where: {
            token
        },
        select: {
            id: true,
            email: true,
            role: true,
            status: true,
            expiresAt: true,
            createdAt: true,
            trip: {
                select: {
                    id: true,
                    name: true,
                    destination: true,
                    departureDate: true,
                    returnDate: true,
                    description: true
                }
            },
            invitedBy: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });

    if (!invitation) {
        throw new ApiError(404, 'Invitation not found');
    }

    if (invitation.expiresAt <= new Date()) {
        if (invitation.status === 'PENDING') {
            await prisma.invitation.update({
                where: {
                    id: invitation.id
                },
                data: {
                    status: 'EXPIRED'
                }
            });
        }

        throw new ApiError(410, 'This invitation has expired');
    }

    if (invitation.status !== 'PENDING') {
        throw new ApiError(
            409,
            `This invitation is already ${invitation.status.toLowerCase()}`
        );
    }

    return invitation;
};


// Accept a trip invitation
export const acceptInvitation = async (token, userId, userEmail) => {
    const invitation = await prisma.invitation.findUnique({
        where: {
            token
        },
        select: {
            id: true,
            tripId: true,
            email: true,
            role: true,
            status: true,
            expiresAt: true
        }
    });

    if (!invitation) {
        throw new ApiError(404, 'Invitation not found');
    }

    if (invitation.email.toLowerCase() !== userEmail.toLowerCase()) {
        throw new ApiError(
            403,
            'This invitation was sent to a different email address'
        );
    }

    if (invitation.status !== 'PENDING') {
        throw new ApiError(
            409,
            `This invitation is already ${invitation.status.toLowerCase()}`
        );
    }

    if (invitation.expiresAt <= new Date()) {
        await prisma.invitation.update({
            where: {
                id: invitation.id
            },
            data: {
                status: 'EXPIRED'
            }
        });

        throw new ApiError(410, 'This invitation has expired');
    }

    try {
        const membership = await prisma.$transaction(async (tx) => {
            const updatedInvitation = await tx.invitation.updateMany({
                where: {
                    id: invitation.id,
                    status: 'PENDING',
                    expiresAt: {
                        gt: new Date()
                    }
                },
                data: {
                    status: 'ACCEPTED'
                }
            });

            if (updatedInvitation.count !== 1) {
                throw new ApiError(
                    409,
                    'This invitation is no longer available'
                );
            }

            const newMembership = await tx.tripMember.create({
                data: {
                    tripId: invitation.tripId,
                    userId,
                    role: invitation.role
                },
                include: {
                    trip: {
                        select: {
                            id: true,
                            name: true,
                            destination: true
                        }
                    },
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            });

            return newMembership;
        });

        return membership;
    } catch (error) {
        if (error.code === 'P2002') {
            throw new ApiError(
                409,
                'You are already a member of this trip'
            );
        }

        throw error;
    }
};


// Decline a trip invitation
export const declineInvitation = async (token, userEmail) => {
    const invitation = await prisma.invitation.findUnique({
        where: {
            token
        },
        select: {
            id: true,
            email: true,
            status: true,
            expiresAt: true
        }
    });

    if (!invitation) {
        throw new ApiError(404, 'Invitation not found');
    }

    if (invitation.email.toLowerCase() !== userEmail.toLowerCase()) {
        throw new ApiError(
            403,
            'This invitation was sent to a different email address'
        );
    }

    if (invitation.status !== 'PENDING') {
        throw new ApiError(
            409,
            `This invitation is already ${invitation.status.toLowerCase()}`
        );
    }

    if (invitation.expiresAt <= new Date()) {
        await prisma.invitation.update({
            where: {
                id: invitation.id
            },
            data: {
                status: 'EXPIRED'
            }
        });

        throw new ApiError(410, 'This invitation has expired');
    }

    const result = await prisma.invitation.updateMany({
        where: {
            id: invitation.id,
            status: 'PENDING',
            expiresAt: {
                gt: new Date()
            }
        },
        data: {
            status: 'DECLINED'
        }
    });

    if (result.count !== 1) {
        throw new ApiError(
            409,
            'This invitation is no longer available'
        );
    }

    return {
        id: invitation.id,
        status: 'DECLINED'
    };
};
