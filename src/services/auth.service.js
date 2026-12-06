
import bcrypt from 'bcryptjs';
import prisma from '../config/database.js';
import ApiError from '../utils/ApiError.js';
import { generateToken } from '../utils/token.js';

// Register a new user
export const registerUser = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    // Check if the email is already registered
    const existingUser = await prisma.user.findUnique({
        where: { email: normalizedEmail }
    });

    if (existingUser) {
        throw new ApiError(409, 'Email is already registered');
    }

    // Hash the password before saving it
    const passwordHash = await bcrypt.hash(password, 12);

    // Create the user
    const user = await prisma.user.create({
        data: {
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        },
        select: {
            id: true,
            name: true,
            email: true,
            platformRole: true,
            status: true,
            createdAt: true
        }
    });

    // Generate authentication token
    const token = generateToken(user.id);

    return { user, token };
};

// Log in an existing user
export const loginUser = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    // Find user by email
    const user = await prisma.user.findUnique({
        where: { email: normalizedEmail }
    });

    if (!user) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!isPasswordValid) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // Prevent suspended accounts from logging in
    if (user.status !== 'ACTIVE') {
        throw new ApiError(403, 'Your account is suspended');
    }

    // Generate authentication token
    const token = generateToken(user.id);

    // Never return the password hash
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        platformRole: user.platformRole,
        status: user.status,
        createdAt: user.createdAt
    };

    return {
        user: safeUser,
        token
    };
};
