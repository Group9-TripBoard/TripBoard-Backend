
import {
    setExpectedContribution as setExpectedContributionService,
    createContribution as createContributionService,
    getTripContributions as getTripContributionsService,
    updateContribution as updateContributionService
} from '../services/contribution.service.js';

// Set a member's expected contribution
export const setExpectedContribution = async (req, res, next) => {
    try {
        const result = await setExpectedContributionService(
            req.params.tripId,
            req.params.memberId,
            req.user.id,
            req.body.expectedContribution
        );

        res.status(200).json({
            success: true,
            message: 'Expected contribution updated successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Record a contribution
export const createContribution = async (req, res, next) => {
    try {
        const result = await createContributionService(
            req.params.tripId,
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Contribution recorded successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Get all contributions and balances for a trip
export const getTripContributions = async (req, res, next) => {
    try {
        const result = await getTripContributionsService(
            req.params.tripId,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Trip contributions retrieved successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Update a contribution record
export const updateContribution = async (req, res, next) => {
    try {
        const result = await updateContributionService(
            req.params.tripId,
            req.params.contributionId,
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Contribution updated successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};
