
import 'dotenv/config';
import app from './src/app.js';
import prisma from './src/config/database.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Establish database connection
        await prisma.$connect();
        console.log('Successfully connected to PostgreSQL!');

        // Start Express server
        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log(`TripBoard server is running on port ${PORT}`);
        });

        // Gracefully shut down the application
        const shutdown = async () => {
            console.log('Shutting down TripBoard server...');

            server.close(async () => {
                await prisma.$disconnect();
                console.log('Database connection closed.');
                process.exit(0);
            });
        };

        process.on('SIGINT', shutdown);
        process.on('SIGTERM', shutdown);

    } catch (error) {
        console.error('Failed to start TripBoard:', error.message);
        await prisma.$disconnect();
        process.exit(1);
    }
};

startServer();
