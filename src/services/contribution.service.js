
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';

// Check that the user belongs to the trip
const getTripMembership = async (tripId, userId) => {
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

    return membership;
};

// Check organiser/co-organiser permissions
const checkManagerPermission = (membership) => {
    if (!['ORGANISER', 'CO_ORGANISER'].includes(membership.role)) {
        throw new ApiError(
            403,
            'Only the organiser or co-organiser can manage expected contributions'
        );
    }
};

// Set or update a member's expected contribution
export const setExpectedContribution = async (
    tripId,
    memberId,
    userId,
    expectedContribution
) => {
    const membership = await getTripMembership(tripId, userId);

    checkManagerPermission(membership);

    const targetMember = await prisma.tripMember.findFirst({
        where: {
            id: memberId,
            tripId
        }
    });

    if (!targetMember) {
        throw new ApiError(404, 'Trip member not found');
    }

    return prisma.tripMember.update({
        where: { id: memberId },
        data: { expectedContribution },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
};

// Record a contribution or instalment
export const createContribution = async (
    tripId,
    userId,
    contributionData
) => {
    const membership = await getTripMembership(tripId, userId);

    const targetMemberId = contributionData.tripMemberId || membership.id;

    const targetMember = await prisma.tripMember.findFirst({
        where: {
            id: targetMemberId,
            tripId
        }
    });

    if (!targetMember) {
        throw new ApiError(404, 'Trip member not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && targetMember.userId !== userId) {
        throw new ApiError(
            403,
            'You can only record your own contributions'
        );
    }

    return prisma.contribution.create({
        data: {
            tripMemberId: targetMember.id,
            amount: contributionData.amount,
            contributedAt: contributionData.contributedAt
                ? new Date(contributionData.contributedAt)
                : undefined,
            notes: contributionData.notes,
            recordedById: userId
        },
        include: {
            recordedBy: {
                select: {
                    id: true,
                    name: true
                }
            },
            tripMember: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            }
        }
    });
};

// Get contribution records and balances for all trip members
export const getTripContributions = async (tripId, userId) => {
    await getTripMembership(tripId, userId);

    const members = await prisma.tripMember.findMany({
        where: { tripId },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            contributions: {
                include: {
                    recordedBy: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                orderBy: {
                    contributedAt: 'desc'
                }
            }
        },
        orderBy: {
            joinedAt: 'asc'
        }
    });

    return members.map((member) => {
        const expectedContribution = Number(
            member.expectedContribution || 0
        );

        const totalContributed = member.contributions.reduce(
            (total, contribution) => {
                return total + Number(contribution.amount);
            },
            0
        );

        return {
            member: member.user,
            tripMemberId: member.id,
            role: member.role,
            expectedContribution: member.expectedContribution,
            totalContributed,
            outstandingBalance: Math.max(
                expectedContribution - totalContributed,
                0
            ),
            contributions: member.contributions
        };
    });
};

// Update a contribution record
export const updateContribution = async (
    tripId,
    contributionId,
    userId,
    contributionData
) => {
    const membership = await getTripMembership(tripId, userId);

    const contribution = await prisma.contribution.findFirst({
        where: {
            id: contributionId,
            tripMember: {
                tripId
            }
        }
    });

    if (!contribution) {
        throw new ApiError(404, 'Contribution record not found');
    }

    const isManager = ['ORGANISER', 'CO_ORGANISER'].includes(
        membership.role
    );

    if (!isManager && contribution.recordedById !== userId) {
        throw new ApiError(
            403,
            'You can only update contributions you recorded'
        );
    }

    return prisma.contribution.update({
        where: { id: contributionId },
        data: {
            ...contributionData,
            contributedAt: contributionData.contributedAt
                ? new Date(contributionData.contributedAt)
                : undefined
        },
        include: {
            recordedBy: {
                select: {
                    id: true,
                    name: true
                }
            },
            tripMember: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            }
        }
    });
};
