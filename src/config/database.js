
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.ts';

// Check that the database connection string exists
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the .env file');
}

// Configure PostgreSQL adapter
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

// Initialize Prisma Client
const prisma = new PrismaClient({ adapter });

export default prisma;
