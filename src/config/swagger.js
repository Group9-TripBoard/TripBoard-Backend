
const swaggerSpec = {
    openapi: '3.0.0',

    info: {
        title: 'TripBoard Backend API',
        version: '1.0.0',
        description: 'API documentation for the TripBoard collaborative trip planning application.'
    },

    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Local development server'
        }
    ],

    paths: {
        '/': {
            get: {
                summary: 'Welcome endpoint',
                description: 'Returns a welcome message from the TripBoard backend.',
                responses: {
                    '200': {
                        description: 'Backend is running successfully.'
                    }
                }
            }
        },

        '/api/health': {
            get: {
                summary: 'API health check',
                description: 'Checks whether the TripBoard API is operational.',
                responses: {
                    '200': {
                        description: 'API is healthy.'
                    }
                }
            }
        },

        '/api/trips': {
            get: {
                summary: 'Retrieve trips',
                description: 'Retrieves the current trips response.',
                responses: {
                    '200': {
                        description: 'Trips retrieved successfully.'
                    }
                }
            }
        }
    }
};

export default swaggerSpec;
