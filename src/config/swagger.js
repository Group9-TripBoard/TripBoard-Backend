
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

    tags: [
        {
            name: 'General',
            description: 'General API information and health checks'
        },
        {
            name: 'Authentication',
            description: 'User registration and login'
        },
        {
            name: 'Users',
            description: 'User profile and account management'
        },
        {
            name: 'Dashboard',
            description: 'Dashboard information'
        },
        {
            name: 'Trips',
            description: 'Trip creation and management'
        },
        {
            name: 'Trip Members',
            description: 'Trip invitations and member management'
        },
        {
            name: 'Itinerary',
            description: 'Collaborative trip itinerary management'
        },
        {
            name: 'Activities',
            description: 'Activity suggestions, voting and comments'
        },
        {
            name: 'Budgets',
            description: 'Trip budgets, expenses and contributions'
        },
        {
            name: 'Bookings',
            description: 'Trip booking information'
        },
        {
            name: 'Packing List',
            description: 'Shared trip packing checklist'
        },
        {
            name: 'Tasks',
            description: 'Trip task assignment and tracking'
        },
        {
            name: 'Administration',
            description: 'Platform administration'
        }
    ],

    
components: {
    securitySchemes: {
        bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'Enter your JWT access token.'
        }
    },

    schemas: {
        User: {
    type: 'object',
    properties: {
        id: {
            type: 'string',
            example: 'cmx38hk0w0000xow0imfdkfta'
        },
        name: {
            type: 'string',
            example: 'John Test'
        },
        email: {
            type: 'string',
            format: 'email',
            example: 'johntest@example.com'
        },
        platformRole: {
            type: 'string',
            example: 'USER'
        },
        status: {
            type: 'string',
            example: 'ACTIVE'
        },
        createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2026-11-30T12:18:01.761Z'
        },
        updatedAt: {
            type: 'string',
            format: 'date-time',
            example: '2026-11-30T12:18:01.761Z'
        }
    }
},

        
        RegisterRequest: {
            type: 'object',
            required: ['name', 'email', 'password'],
            properties: {
                name: {
                    type: 'string',
                    example: 'John Agada'
                },
                email: {
                    type: 'string',
                    format: 'email',
                    example: 'john@example.com'
                },
                password: {
                    type: 'string',
                    format: 'password',
                    minLength: 8,
                    example: 'StrongPassword123'
                }
            }
        },

        
        LoginRequest: {
            type: 'object',
            required: ['email', 'password'],
            properties: {
                email: {
                    type: 'string',
                    format: 'email',
                    example: 'john@example.com'
                },
                
password: {
    type: 'string',
    format: 'password',
    minLength: 8,
    example: 'StrongPassword123'
}
            }
        },

        AuthResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Login successful'
                },
                data: {
                    type: 'object',
                    properties: {
                        
token: {
    type: 'string',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token used for Bearer authentication.'
},

                        user: {
                            $ref: '#/components/schemas/User'
                        }
                    }
                }
            }
        
        },

        SuccessResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Request completed successfully'
                },
                data: {
                    type: 'object',
                    additionalProperties: true
                }
            }
        },
        AcceptInvitationResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Invitation accepted successfully'
                },
                data: {
                    $ref: '#/components/schemas/TripMember'
                }
            }
        },
        DeclineInvitationResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Invitation declined successfully'
                },
                data: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            example: 'invitation_123456'
                        },
                        status: {
                            type: 'string',
                            enum: ['DECLINED'],
                            example: 'DECLINED'
                        }
                    }
                }
            }
        },

        ErrorResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: false
                },
                message: {
                    type: 'string',
                    example: 'An error occurred'
                }
            }
        },

        Trip: {
            type: 'object',
            required: ['id', 'name', 'destination', 'createdAt', 'updatedAt'],
            properties: {
                id: {
                    type: 'string',
                    example: 'trip_123456'
                },
                name: {
                    type: 'string',
                    example: 'Family Vacation'
                },
                destination: {
                    type: 'string',
                    example: 'Cape Town, South Africa'
                },
                departureDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-15'
                },
                returnDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-22'
                },
                travelMethod: {
                    type: 'string',
                    nullable: true,
                    enum: ['FLIGHT', 'BUS', 'TRAIN', 'PRIVATE_VEHICLE'],
                    example: 'FLIGHT'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Annual family holiday'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateTripRequest: {
            type: 'object',
            required: ['name', 'destination'],
            properties: {
                name: {
                    type: 'string',
                    example: 'Family Vacation'
                },
                destination: {
                    type: 'string',
                    example: 'Cape Town, South Africa'
                },
                departureDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-15'
                },
                returnDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-22'
                },
                travelMethod: {
                    type: 'string',
                    nullable: true,
                    enum: ['FLIGHT', 'BUS', 'TRAIN', 'PRIVATE_VEHICLE'],
                    example: 'FLIGHT'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Annual family holiday'
                }
            }
        },

        UpdateTripRequest: {
            type: 'object',
            description: 'All fields are optional. Only supplied fields will be updated.',
            properties: {
                name: {
                    type: 'string',
                    example: 'Updated Family Vacation'
                },
                destination: {
                    type: 'string',
                    example: 'Johannesburg, South Africa'
                },
                departureDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-16'
                },
                returnDate: {
                    type: 'string',
                    format: 'date',
                    nullable: true,
                    example: '2027-01-23'
                },
                travelMethod: {
                    type: 'string',
                    nullable: true,
                    enum: ['FLIGHT', 'BUS', 'TRAIN', 'PRIVATE_VEHICLE'],
                    example: 'FLIGHT'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Updated holiday details'
                }
            }
        },

        TripResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Trip retrieved successfully'
                },
                data: {
                    $ref: '#/components/schemas/Trip'
                }
            }
        },

        TripsResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Trips retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/Trip'
                    }
                }
            }
        },

        TripMember: {
    type: 'object',
    required: ['id', 'tripId', 'user', 'role', 'joinedAt'],
    properties: {
        id: {
            type: 'string',
            example: 'member_123456'
        },
        tripId: {
            type: 'string',
            example: 'trip_123456'
        },
        user: {
            $ref: '#/components/schemas/User'
        },
        role: {
            type: 'string',
            enum: ['ORGANISER', 'CO_ORGANISER', 'MEMBER'],
            example: 'MEMBER',
            description: 'The user’s role within the trip.'
        },
        joinedAt: {
            type: 'string',
            format: 'date-time'
        }
    }
},

                CreateInvitationRequest: {
            type: 'object',
            required: ['email'],
            properties: {
                email: {
                    type: 'string',
                    format: 'email',
                    example: 'friend@example.com'
                },
                role: {
                    type: 'string',
                    enum: ['CO_ORGANISER', 'MEMBER'],
                    default: 'MEMBER',
                    example: 'MEMBER',
                    description: 'Role to assign when the invitation is accepted.'
                }
            }
        },

        Invitation: {
            type: 'object',
            required: [
                'id',
                'tripId',
                'email',
                'role',
                'status',
                'expiresAt',
                'createdAt'
            ],
            properties: {
                id: {
                    type: 'string',
                    example: 'invitation_123456'
                },
                tripId: {
                    type: 'string',
                    example: 'trip_123456'
                },
                email: {
                    type: 'string',
                    format: 'email',
                    example: 'friend@example.com'
                },
                role: {
                    type: 'string',
                    enum: ['CO_ORGANISER', 'MEMBER'],
                    example: 'MEMBER'
                },
                status: {
                    type: 'string',
                    enum: ['PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED'],
                    example: 'PENDING'
                },
                expiresAt: {
                    type: 'string',
                    format: 'date-time'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        InvitationCreationResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Invitation created successfully'
                },
                data: {
                    type: 'object',
                    required: ['id', 'tripId', 'email', 'role', 'token', 'status', 'expiresAt', 'trip', 'invitedBy'],
                    properties: {
                        id: {
                            type: 'string',
                            example: 'invitation_123456'
                        },
                        tripId: {
                            type: 'string',
                            example: 'trip_123456'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'friend@example.com'
                        },
                        role: {
                            type: 'string',
                            enum: ['CO_ORGANISER', 'MEMBER'],
                            example: 'MEMBER'
                        },
                        token: {
                            type: 'string',
                            description: 'Unique invitation token. Share securely with the invited user.',
                            example: 'a1b2c3d4e5f67890'
                        },
                        status: {
                            type: 'string',
                            enum: ['PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED'],
                            example: 'PENDING'
                        },
                        expiresAt: {
                            type: 'string',
                            format: 'date-time'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time'
                        },
                        trip: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string'
                                },
                                name: {
                                    type: 'string'
                                },
                                destination: {
                                    type: 'string'
                                }
                            }
                        },
                        invitedBy: {
                            $ref: '#/components/schemas/User'
                        }
                    }
                }
            }
        },

        InvitationResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Invitation retrieved successfully'
                },
                data: {
                    type: 'object',
                    required: ['id', 'email', 'role', 'status', 'expiresAt', 'createdAt', 'trip', 'invitedBy'],
                    properties: {
                        id: {
                            type: 'string',
                            example: 'invitation_123456'
                        },
                        email: {
                            type: 'string',
                            format: 'email'
                        },
                        role: {
                            type: 'string',
                            enum: ['CO_ORGANISER', 'MEMBER']
                        },
                        status: {
                            type: 'string',
                            enum: ['PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED']
                        },
                        expiresAt: {
                            type: 'string',
                            format: 'date-time'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time'
                        },
                        trip: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string'
                                },
                                name: {
                                    type: 'string'
                                },
                                destination: {
                                    type: 'string'
                                },
                                departureDate: {
                                    type: 'string',
                                    format: 'date-time',
                                    nullable: true
                                },
                                returnDate: {
                                    type: 'string',
                                    format: 'date-time',
                                    nullable: true
                                },
                                description: {
                                    type: 'string',
                                    nullable: true
                                }
                            }
                        },
                        invitedBy: {
                            type: 'object',
                            properties: {
                                id: {
                                    type: 'string'
                                },
                                name: {
                                    type: 'string'
                                }
                            }
                        }
                    }
                }
            }
        },

        InvitationsResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Invitations retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/Invitation'
                    }
                }
            }
        },

        ItineraryItem: {
            type: 'object',
            required: [
                'id',
                'tripId',
                'title',
                'date',
                'createdBy',
                'createdAt',
                'updatedAt'
             ],
            properties: {
                id: {
                    type: 'string',
                    example: 'itinerary_123456'
                },
                tripId: {
                    type: 'string',
                    example: 'trip_123456'
                },
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Explore the mountain and enjoy the views.'
                },
                date: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-16'
                },
                startTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '09:00',
                    description: '24-hour time in HH:mm format.'
                },
                endTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '12:00',
                    description: '24-hour time in HH:mm format.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain, Cape Town'
                },
                createdBy: {
                    $ref: '#/components/schemas/User'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateItineraryItemRequest: {
            type: 'object',
            required: ['title', 'date'],
            properties: {
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Explore the mountain and enjoy the views.'
                },
                date: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-16'
                },
                startTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '09:00',
                    description: '24-hour time in HH:mm format.'
                },
                endTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '12:00',
                    description: '24-hour time in HH:mm format.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain, Cape Town'
                }
            }
        },

        UpdateItineraryItemRequest: {
            type: 'object',
            description: 'All fields are optional. Only supplied fields will be updated.',
            properties: {
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain and take the cableway'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Updated activity details.'
                },
                date: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-17'
                },
                startTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '10:00',
                    description: '24-hour time in HH:mm format.'
                },
                endTime: {
                    type: 'string',
                    nullable: true,
                    pattern: '^([01]\\d|2[0-3]):[0-5]\\d$',
                    example: '13:00',
                    description: '24-hour time in HH:mm format.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain Aerial Cableway, Cape Town'
                }
            }
        },

        ItineraryResponse: {
    type: 'object',
    required: ['success', 'message', 'data'],
    properties: {
        success: {
            type: 'boolean',
            example: true
        },
        message: {
            type: 'string',
            example: 'Itinerary item retrieved successfully'
        },
        data: {
            $ref: '#/components/schemas/ItineraryItem'
        }
    }
},

        ItineraryItemsResponse: {
    type: 'object',
    required: ['success', 'message', 'data'],
    properties: {
        success: {
            type: 'boolean',
            example: true
        },
        message: {
            type: 'string',
            example: 'Itinerary retrieved successfully'
        },
        data: {
            type: 'array',
            items: {
                $ref: '#/components/schemas/ItineraryItem'
            }
        }
    }
},

        // ACTIVITIES SCHEMAS

        ActivitySuggestion: {
            type: 'object',
            required: [
    'id',
    'tripId',
    'title',
    'suggestedBy',
    'yesVotes',
    'noVotes',
    'totalVotes',
    'createdAt',
    'updatedAt'
],
            properties: {
                id: {
                    type: 'string',
                    example: 'activity_123456'
                },
                tripId: {
                    type: 'string',
                    example: 'trip_123456'
                },
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Spend the morning exploring Table Mountain.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain, Cape Town'
                },
                suggestedBy: {
                    $ref: '#/components/schemas/User'
                },
                yesVotes: {
                    type: 'integer',
                    example: 8
                },
                noVotes: {
                    type: 'integer',
                    example: 2
                },
                totalVotes: {
                    type: 'integer',
                    example: 10
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateActivitySuggestionRequest: {
            type: 'object',
            required: ['title'],
            properties: {
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Spend the morning exploring Table Mountain.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain, Cape Town'
                }
            }
        },

        UpdateActivitySuggestionRequest: {
            type: 'object',
            description: 'All fields are optional. Only supplied fields will be updated.',
            properties: {
                title: {
                    type: 'string',
                    example: 'Visit Table Mountain and take the cableway'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Updated activity details.'
                },
                location: {
                    type: 'string',
                    nullable: true,
                    example: 'Table Mountain Aerial Cableway, Cape Town'
                }
            }
        },

        ActivityVote: {
            type: 'object',
            required: [
    'id',
    'activityId',
    'user',
    'vote',
    'createdAt',
    'updatedAt'
],
            properties: {
                id: {
                    type: 'string',
                    example: 'vote_123456'
                },
                activityId: {
                    type: 'string',
                    example: 'activity_123456'
                },
                user: {
                    $ref: '#/components/schemas/User'
                },
                vote: {
                    type: 'string',
                    enum: ['YES', 'NO'],
                    example: 'YES'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CastActivityVoteRequest: {
            type: 'object',
            required: ['vote'],
            properties: {
                vote: {
                    type: 'string',
                    enum: ['YES', 'NO'],
                    example: 'YES',
                    description: 'YES indicates support for the suggested activity. NO indicates that the member does not support it.'
                }
            }
        },

        ActivityComment: {
            type: 'object',
            required: [
    'id',
    'activityId',
    'user',
    'comment',
    'createdAt',
    'updatedAt'
],
            properties: {
                id: {
                    type: 'string',
                    example: 'comment_123456'
                },
                activityId: {
                    type: 'string',
                    example: 'activity_123456'
                },
                user: {
                    $ref: '#/components/schemas/User'
                },
                comment: {
                    type: 'string',
                    example: 'This would be a great activity for the group.'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateActivityCommentRequest: {
            type: 'object',
            required: ['comment'],
            properties: {
                comment: {
                    type: 'string',
                    minLength: 1,
                    maxLength: 1000,
                    example: 'This would be a great activity for the group.'
                }
            }
        },

        ActivityResponse: {
    type: 'object',
    required: ['success', 'message', 'data'],
    properties: {
        success: {
            type: 'boolean',
            example: true
        },
        message: {
            type: 'string',
            example: 'Activity suggestion retrieved successfully'
        },
        data: {
            $ref: '#/components/schemas/ActivitySuggestion'
        }
    }
},

        ActivitiesResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Activity suggestions retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/ActivitySuggestion'
                    }
                }
            }
        },

        ActivityVotesResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Activity votes retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/ActivityVote'
                    }
                }
            }
        },

        ActivityCommentsResponse: {
            type: 'object',
            required: ['success', 'message', 'data'],
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Activity comments retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/ActivityComment'
                    }
                }
            }
        },

        // =========================
        // BUDGET SCHEMAS
        // =========================

        Budget: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'budget_123456'
                },
                tripId: {
                    type: 'string',
                    example: 'trip_123456'
                },
                currency: {
                    type: 'string',
                    example: 'NGN',
                    description: 'ISO 4217 currency code.'
                },
                estimatedBudget: {
                    type: 'string',
                    example: '500000.00',
                    description: 'Estimated total trip budget.'
                },
                notes: {
                    type: 'string',
                    nullable: true,
                    example: 'Estimated budget for the group trip.'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateBudgetRequest: {
            type: 'object',
            required: ['currency', 'estimatedBudget'],
            properties: {
                currency: {
                    type: 'string',
                    example: 'NGN'
                },
                estimatedBudget: {
                    type: 'string',
                    example: '500000.00'
                },
                notes: {
                    type: 'string',
                    example: 'Estimated budget for the group trip.'
                }
            }
        },

        UpdateBudgetRequest: {
            type: 'object',
            description: 'All fields are optional. The budget currency cannot be changed after creation.',
            properties: {
                estimatedBudget: {
                    type: 'string',
                    example: '600000.00'
                },
                notes: {
                    type: 'string',
                    example: 'Updated trip budget estimate.'
                }
            }
        },

        Expense: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'expense_123456'
                },
                budgetId: {
                    type: 'string',
                    example: 'budget_123456'
                },
                title: {
                    type: 'string',
                    example: 'Hotel accommodation'
                },
                description: {
                    type: 'string',
                    nullable: true,
                    example: 'Three nights accommodation.'
                },
                category: {
                    type: 'string',
                    example: 'ACCOMMODATION'
                },
                amount: {
                    type: 'string',
                    example: '150000.00'
                },
                expenseDate: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-15'
                },
                recordedBy: {
                    $ref: '#/components/schemas/User'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateExpenseRequest: {
            type: 'object',
            required: ['title', 'category', 'amount', 'expenseDate'],
            properties: {
                title: {
                    type: 'string',
                    example: 'Hotel accommodation'
                },
                description: {
                    type: 'string',
                    example: 'Three nights accommodation.'
                },
                category: {
                    type: 'string',
                    example: 'ACCOMMODATION'
                },
                amount: {
                    type: 'string',
                    example: '150000.00'
                },
                expenseDate: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-15'
                }
            }
        },

        UpdateExpenseRequest: {
            type: 'object',
            description: 'All fields are optional. Only supplied fields will be updated.',
            properties: {
                title: {
                    type: 'string',
                    example: 'Updated hotel accommodation'
                },
                description: {
                    type: 'string',
                    nullable: true
                },
                category: {
                    type: 'string',
                    example: 'ACCOMMODATION'
                },
                amount: {
                    type: 'string',
                    example: '175000.00'
                },
                expenseDate: {
                    type: 'string',
                    format: 'date'
                }
            }
        },

        Contribution: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'contribution_123456'
                },
                budgetId: {
                    type: 'string',
                    example: 'budget_123456'
                },
                tripMemberId: {
                    type: 'string',
                    example: 'member_123456'
                },
                amount: {
                    type: 'string',
                    example: '50000.00'
                },
                contributionDate: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-10'
                },
                method: {
                    type: 'string',
                    nullable: true,
                    example: 'Bank Transfer'
                },
                reference: {
                    type: 'string',
                    nullable: true,
                    example: 'TRF-2027-001'
                },
                note: {
                    type: 'string',
                    nullable: true,
                    example: 'First instalment'
                },
                recordedBy: {
                    $ref: '#/components/schemas/User'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateContributionRequest: {
            type: 'object',
            required: ['tripMemberId', 'amount', 'contributionDate'],
            properties: {
                tripMemberId: {
                    type: 'string',
                    example: 'member_123456'
                },
                amount: {
                    type: 'string',
                    example: '50000.00'
                },
                contributionDate: {
                    type: 'string',
                    format: 'date',
                    example: '2027-01-10'
                },
                method: {
                    type: 'string',
                    example: 'Bank Transfer'
                },
                reference: {
                    type: 'string',
                    example: 'TRF-2027-001'
                },
                note: {
                    type: 'string',
                    example: 'First instalment'
                }
            }
        },

        UpdateContributionRequest: {
            type: 'object',
            description: 'All fields are optional. Only supplied fields will be updated.',
            properties: {
                amount: {
                    type: 'string',
                    example: '60000.00'
                },
                contributionDate: {
                    type: 'string',
                    format: 'date'
                },
                method: {
                    type: 'string',
                    nullable: true
                },
                reference: {
                    type: 'string',
                    nullable: true
                },
                note: {
                    type: 'string',
                    nullable: true
                }
            }
        },

        BudgetSummary: {
            type: 'object',
            properties: {
                budget: {
                    $ref: '#/components/schemas/Budget'
                },
                totalExpenses: {
                    type: 'string',
                    example: '250000.00'
                },
                remainingBudget: {
                    type: 'string',
                    example: '250000.00'
                },
                totalContributionsReceived: {
                    type: 'string',
                    example: '180000.00'
                }
            }
        },

        BudgetResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Budget retrieved successfully'
                },
                data: {
                    $ref: '#/components/schemas/BudgetSummary'
                }
            }
        },

        ExpensesResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Expenses retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/Expense'
                    }
                }
            }
        },

       
        ContributionsResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Contributions retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/Contribution'
                    }
                }
            }
        },

        Booking: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'booking_123456'
                },
                tripId: {
                    type: 'string',
                    example: 'trip_123456'
                },
                createdById: {
                    type: 'string',
                    example: 'user_123456'
                },
                bookingType: {
                    type: 'string',
                    enum: ['ACCOMMODATION', 'TRANSPORT', 'ACTIVITY', 'OTHER'],
                    example: 'ACCOMMODATION'
                },
                provider: {
                    type: 'string',
                    example: 'Eko Hotels'
                },
                description: {
                    type: 'string',
                    example: 'Hotel reservation for the trip'
                },
                reference: {
                    type: 'string',
                    example: 'EKO-BOOK-2026-001'
                },
                bookingDate: {
                    type: 'string',
                    format: 'date',
                    example: '2026-11-26'
                },
                startDate: {
                    type: 'string',
                    format: 'date'
                },
                endDate: {
                    type: 'string',
                    format: 'date'
                },
                amount: {
                    type: 'string',
                    example: '250000.00'
                },
                currency: {
                    type: 'string',
                    example: 'NGN'
                },
                bookingUrl: {
                    type: 'string',
                    format: 'uri',
                    nullable: true
                },
                notes: {
                    type: 'string',
                    nullable: true
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateBookingRequest: {
            type: 'object',
            required: ['bookingType', 'provider'],
            properties: {
                bookingType: {
                    type: 'string',
                    enum: ['ACCOMMODATION', 'TRANSPORT', 'ACTIVITY', 'OTHER']
                },
                provider: {
                    type: 'string',
                    example: 'Eko Hotels'
                },
                description: {
                    type: 'string'
                },
                reference: {
                    type: 'string'
                },
                bookingDate: {
                    type: 'string',
                    format: 'date'
                },
                startDate: {
                    type: 'string',
                    format: 'date'
                },
                endDate: {
                    type: 'string',
                    format: 'date'
                },
                amount: {
                    type: 'string',
                    example: '250000.00'
                },
                currency: {
                    type: 'string',
                    example: 'NGN'
                },
                bookingUrl: {
                    type: 'string',
                    format: 'uri'
                },
                notes: {
                    type: 'string'
                }
            }
        },

        UpdateBookingRequest: {
            type: 'object',
            properties: {
                bookingType: {
                    type: 'string',
                    enum: ['ACCOMMODATION', 'TRANSPORT', 'ACTIVITY', 'OTHER']
                },
                provider: {
                    type: 'string'
                },
                description: {
                    type: 'string'
                },
                reference: {
                    type: 'string'
                },
                bookingDate: {
                    type: 'string',
                    format: 'date'
                },
                startDate: {
                    type: 'string',
                    format: 'date'
                },
                endDate: {
                    type: 'string',
                    format: 'date'
                },
                amount: {
                    type: 'string'
                },
                currency: {
                    type: 'string'
                },
                bookingUrl: {
                    type: 'string',
                    format: 'uri',
                    nullable: true
                },
                notes: {
                    type: 'string',
                    nullable: true
                }
            }
        },

        BookingResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Booking retrieved successfully'
                },
                data: {
                    $ref: '#/components/schemas/Booking'
                }
            }
        },

                BookingsResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Bookings retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/Booking'
                    }
                }
            }
        },

        PackingItem: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'packing-item-123'
                },
                tripId: {
                    type: 'string',
                    example: 'trip-123'
                },
                name: {
                    type: 'string',
                    example: 'Travel documents'
                },
                description: {
                    type: 'string',
                    example: 'Passport, visa and flight tickets'
                },
                quantity: {
                    type: 'integer',
                    example: 1
                },
                isPacked: {
                    type: 'boolean',
                    example: false
                },
                createdById: {
                    type: 'string',
                    example: 'user-123'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreatePackingItemRequest: {
            type: 'object',
            required: ['name'],
            properties: {
                name: {
                    type: 'string',
                    example: 'Travel documents'
                },
                description: {
                    type: 'string',
                    example: 'Passport, visa and flight tickets'
                },
                quantity: {
                    type: 'integer',
                    example: 1
                }
            }
        },

        UpdatePackingItemRequest: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    example: 'Travel documents'
                },
                description: {
                    type: 'string',
                    example: 'Passport, visa and flight tickets'
                },
                quantity: {
                    type: 'integer',
                    example: 2
                },
                isPacked: {
                    type: 'boolean',
                    example: true
                }
            }
        },

        PackingItemResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Packing item retrieved successfully'
                },
                data: {
                    $ref: '#/components/schemas/PackingItem'
                }
            }
        },

                PackingItemsResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Packing list retrieved successfully'
                },
                data: {
                    type: 'array',
                    items: {
                        $ref: '#/components/schemas/PackingItem'
                    }
                }
            }
        },

        Task: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    example: 'task-123'
                },
                tripId: {
                    type: 'string',
                    example: 'trip-123'
                },
                title: {
                    type: 'string',
                    example: 'Book airport transportation'
                },
                description: {
                    type: 'string',
                    example: 'Arrange transportation from the airport to the hotel.'
                },
                assignedToId: {
                    type: 'string',
                    nullable: true,
                    example: 'user-456'
                },
                createdById: {
                    type: 'string',
                    example: 'user-123'
                },
                dueDate: {
                    type: 'string',
                    format: 'date-time',
                    nullable: true
                },
                status: {
                    type: 'string',
                    enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
                    example: 'PENDING'
                },
                createdAt: {
                    type: 'string',
                    format: 'date-time'
                },
                updatedAt: {
                    type: 'string',
                    format: 'date-time'
                }
            }
        },

        CreateTaskRequest: {
            type: 'object',
            required: ['title'],
            properties: {
                title: {
                    type: 'string',
                    example: 'Book airport transportation'
                },
                description: {
                    type: 'string',
                    example: 'Arrange transportation from the airport to the hotel.'
                },
                assignedToId: {
                    type: 'string',
                    nullable: true,
                    example: 'user-456'
                },
                dueDate: {
                    type: 'string',
                    format: 'date-time',
                    nullable: true
                }
            }
        },

        UpdateTaskRequest: {
            type: 'object',
            properties: {
                title: {
                    type: 'string',
                    example: 'Book airport transportation'
                },
                description: {
                    type: 'string',
                    example: 'Confirm the airport pickup arrangement.'
                },
                assignedToId: {
                    type: 'string',
                    nullable: true,
                    example: 'user-456'
                },
                dueDate: {
                    type: 'string',
                    format: 'date-time',
                    nullable: true
                }
            }
        },

        UpdateTaskStatusRequest: {
            type: 'object',
            required: ['status'],
            properties: {
                status: {
                    type: 'string',
                    enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
                    example: 'COMPLETED'
                }
            }
        },

        TaskResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Task retrieved successfully'
                },
                data: {
                    $ref: '#/components/schemas/Task'
                }
            }
        },

        TasksResponse: {
    type: 'object',
    properties: {
        success: {
            type: 'boolean',
            example: true
        },
        message: {
            type: 'string',
            example: 'Tasks retrieved successfully'
        },
        data: {
            type: 'array',
            items: {
                $ref: '#/components/schemas/Task'
            }
        }
    }
},

AdminUsersResponse: {
    type: 'object',
    properties: {
        success: {
            type: 'boolean',
            example: true
        },
        message: {
            type: 'string',
            example: 'Users retrieved successfully'
        },
        data: {
            type: 'array',
            items: {
                $ref: '#/components/schemas/User'
            }
        }
    }
},


        UpdateUserStatusRequest: {
            type: 'object',
            required: ['status'],
            properties: {
                status: {
                    type: 'string',
                    enum: ['ACTIVE', 'SUSPENDED'],
                    example: 'SUSPENDED',
                    description: 'The new account status for the user.'
                }
            }
        },

        DashboardResponse: {
            type: 'object',
            properties: {
                success: {
                    type: 'boolean',
                    example: true
                },
                message: {
                    type: 'string',
                    example: 'Dashboard data retrieved successfully'
                },
                data: {
                    type: 'object',
                    properties: {
                        totalTrips: {
                            type: 'integer',
                            example: 5,
                            description: 'Total number of trips the user belongs to.'
                        },
                        upcomingTrips: {
                            type: 'integer',
                            example: 2,
                            description: 'Number of upcoming trips.'
                        },
                        completedTrips: {
                            type: 'integer',
                            example: 3,
                            description: 'Number of completed trips.'
                        },
                        pendingTasks: {
                            type: 'integer',
                            example: 4,
                            description: 'Number of tasks assigned to the user that are pending.'
                        }
                    }
                }
            }
        }
    }
},

paths: {
        '/': {
            get: {
                tags: ['General'],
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
                tags: ['General'],
                summary: 'API health check',
                description: 'Checks whether the TripBoard API is operational.',
                responses: {
                    '200': {
                        description: 'API is healthy.'
                    }
                }
            }
        },

        '/api/auth/register': {
            post: {
                tags: ['Authentication'],
                summary: 'Register a new user',
                description: 'Creates a new TripBoard user account.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/RegisterRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'User registered successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/AuthResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid registration details.'
                    },
                    '409': {
                        description: 'Email address is already registered.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/auth/login': {
            post: {
                tags: ['Authentication'],
                summary: 'Login user',
                description: 'Authenticates a registered user and returns an access token.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/LoginRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Login successful.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/AuthResponse'
                                }
                            }
                        }
                    },
                    '401': {
    description: 'Incorrect email or password.'
},
'403': {
    description: 'User account is suspended.'
},
'429': {
    description: 'Too many login attempts. Please try again after 15 minutes.'
},
'500': {
    description: 'Internal server error.'
}
                }
            }
        },

       
'/api/users/me': {
    get: {
        tags: ['Users'],
        summary: 'Get current user profile',
        description: 'Retrieves the profile of the currently authenticated user.',
        security: [
            {
                bearerAuth: []
            }
        ],
        responses: {
            '200': {
                description: 'User profile retrieved successfully.',
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                success: {
                                    type: 'boolean',
                                    example: true
                                },
                                message: {
                                    type: 'string',
                                    example: 'User profile retrieved successfully'
                                },
                                data: {
                                    $ref: '#/components/schemas/User'
                                }
                            }
                        }
                    }
                }
            },
            '401': {
                description: 'Authentication token is missing or invalid.'
            },
            '403': {
                description: 'User account is suspended.'
            },
            '404': {
                description: 'User not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    }
},

'/api/trips': {
            post: {
                tags: ['Trips'],
                summary: 'Create a new trip',
                description: 'Creates a trip. Only the trip name and destination are required. Other details can be added later.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateTripRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Trip created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TripResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid trip details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Trips'],
                summary: 'Retrieve all trips',
                description: 'Retrieves trips that the authenticated user belongs to.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    '200': {
                        description: 'Trips retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TripsResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}': {
            get: {
                tags: ['Trips'],
                summary: 'Retrieve a trip by ID',
                description: 'Retrieves details of a specific trip.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Trip retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TripResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to access this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
                
            },

            patch: {
                tags: ['Trips'],
                summary: 'Update a trip',
                description: 'Updates the details of an existing trip. Only supplied fields will be changed.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateTripRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Trip updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TripResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid trip details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Trips'],
                summary: 'Delete a trip',
                description: 'Deletes a trip. Access should be restricted to an authorised trip organiser.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Trip deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/members': {
            get: {
                tags: ['Trip Members'],
                summary: 'Get trip members',
                description: 'Retrieves all users who are members of the specified trip.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Trip members retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TripMembersResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/invitations': {
            get: {
                tags: ['Trip Members'],
                summary: 'Get trip invitations',
                description: 'Retrieves invitations associated with a trip. Access should be restricted to authorised trip managers.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Invitations retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/InvitationsResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view invitations.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            post: {
                tags: ['Trip Members'],
                summary: 'Invite a user to a trip',
                description: 'Sends an invitation to the supplied email address. The invitation includes a unique token and an expiry date. Only authorised trip managers can send invitations.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateInvitationRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Invitation created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/InvitationCreationResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid invitation details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to invite members.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '409': {
                        description: 'The user is already a member or has a pending invitation.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/invitations/{token}': {
            get: {
                tags: ['Trip Members'],
                summary: 'View invitation details',
                description: 'Retrieves invitation details using its unique token. This endpoint is public so an invited user can preview the invitation before signing in.',
                parameters: [
                    {
                        name: 'token',
                        in: 'path',
                        required: true,
                        description: 'Unique invitation token.',
                        schema: {
                            type: 'string',
                            example: 'a1b2c3d4e5f6g7h8'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Invitation details retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/InvitationResponse'
                                }
                            }
                        }
                    },
                    '404': {
                        description: 'Invitation not found.'
                    },
                    '410': {
                        description: 'Invitation has expired or is no longer valid.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/invitations/{token}/accept': {
            post: {
                        tags: ['Trip Members'],
                summary: 'Accept a trip invitation',
                description: 'Accepts an invitation and adds the authenticated user to the trip. The authenticated user must have the same email address as the invited email address.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'token',
                        in: 'path',
                        required: true,
                        description: 'Unique invitation token.',
                        schema: {
                            type: 'string',
                            example: 'a1b2c3d4e5f6g7h8'
                        }
                    }
                ],
                responses: {
                    '200': {
    description: 'Invitation accepted and user added to the trip.',
    content: {
        'application/json': {
            schema: {
                $ref: '#/components/schemas/AcceptInvitationResponse'
            }
        }
    }
},
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Authenticated user email does not match the invited email address.'
                    },
                    '404': {
                        description: 'Invitation not found.'
                    },
                    '409': {
                        description: 'Invitation has already been processed or user is already a member.'
                    },
                    '410': {
                        description: 'Invitation has expired.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/invitations/{token}/decline': {
            post: {
                        tags: ['Trip Members'],
                summary: 'Decline a trip invitation',
                description: 'Declines an invitation. The authenticated user must have the same email address as the invited email address.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'token',
                        in: 'path',
                        required: true,
                        description: 'Unique invitation token.',
                        schema: {
                            type: 'string',
                            example: 'a1b2c3d4e5f6g7h8'
                        }
                    }
                ],
                responses: {
                    '200': {
    description: 'Invitation declined successfully.',
    content: {
        'application/json': {
            schema: {
                $ref: '#/components/schemas/DeclineInvitationResponse'
            }
        }
    }
},
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Authenticated user email does not match the invited email address.'
                    },
                    '404': {
                        description: 'Invitation not found.'
                    },
                    '409': {
                        description: 'Invitation has already been processed.'
                    },
                    '410': {
                        description: 'Invitation has expired.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/members/{memberId}': {
            patch: {
                tags: ['Trip Members'],
                summary: 'Update a trip member role',
                description: 'Changes the role of an existing trip member. Only authorised trip managers can manage member roles. A member cannot promote themselves to organiser.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    },
                    {
                        name: 'memberId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip membership record.',
                        schema: {
                            type: 'string',
                            example: 'member_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['role'],
                                properties: {
                                    role: {
                                        type: 'string',
                                        enum: ['CO_ORGANISER', 'MEMBER'],
                                        example: 'CO_ORGANISER'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Trip member role updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid role supplied.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this member.'
                    },
                    '404': {
                        description: 'Trip or member not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Trip Members'],
                summary: 'Remove a trip member',
                description: 'Removes a user from a trip. The organiser should not be able to remove themselves through this endpoint.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    },
                    {
                        name: 'memberId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip membership record.',
                        schema: {
                            type: 'string',
                            example: 'member_123456'
                        }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Trip member removed successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to remove this member.'
                    },
                    '404': {
                        description: 'Trip or member not found.'
                    },
                    '409': {
                        description: 'The organiser cannot remove themselves from the trip.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/itinerary': {
            post: {
                tags: ['Itinerary'],
                summary: 'Add an itinerary item',
                description: 'Creates an itinerary item for a specific trip. The title and date are required. Time, description and location are optional.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateItineraryItemRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Itinerary item created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ItineraryResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid itinerary item details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to modify this trip itinerary.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Itinerary'],
                summary: 'Get trip itinerary',
                description: 'Retrieves the itinerary items for a trip. Items should be returned in date and start-time order.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Itinerary retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ItineraryItemsResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view this trip itinerary.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/itinerary/{itemId}': {
            get: {
                tags: ['Itinerary'],
                summary: 'Get an itinerary item',
                description: 'Retrieves the details of a specific itinerary item.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the itinerary item.',
                        schema: {
                            type: 'string',
                            example: 'itinerary_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Itinerary item retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ItineraryResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view this itinerary item.'
                    },
                    '404': {
                        description: 'Itinerary item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            patch: {
                tags: ['Itinerary'],
                summary: 'Update an itinerary item',
                description: 'Updates an existing itinerary item. Only supplied fields will be changed.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the itinerary item.',
                        schema: {
                            type: 'string',
                            example: 'itinerary_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateItineraryItemRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Itinerary item updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ItineraryResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid itinerary item details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this itinerary item.'
                    },
                    '404': {
                        description: 'Itinerary item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Itinerary'],
                summary: 'Delete an itinerary item',
                description: 'Deletes an itinerary item from the trip.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the itinerary item.',
                        schema: {
                            type: 'string',
                            example: 'itinerary_123456'
                        }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Itinerary item deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this itinerary item.'
                    },
                    '404': {
                        description: 'Itinerary item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        // Activities endpoints

        '/api/trips/{tripId}/activities': {
            post: {
                tags: ['Activities'],
                summary: 'Suggest an activity',
                description: 'Creates an activity suggestion for a trip. Only trip members can suggest activities.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateActivitySuggestionRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Activity suggestion created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivityResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid activity suggestion details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You must be a member of this trip to suggest an activity.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Activities'],
                summary: 'Get trip activity suggestions',
                description: 'Retrieves activity suggestions for a trip, including their YES and NO vote totals.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string',
                            example: 'trip_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Activity suggestions retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivitiesResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/activities/{activityId}': {
            get: {
                tags: ['Activities'],
                summary: 'Get an activity suggestion',
                description: 'Retrieves a specific activity suggestion and its vote totals.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Activity suggestion retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivityResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to view this activity.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            patch: {
                tags: ['Activities'],
                summary: 'Update an activity suggestion',
                description: 'Updates an activity suggestion. Only the creator or an authorised trip organiser/co-organiser should be permitted to make changes.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateActivitySuggestionRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Activity suggestion updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivityResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid activity suggestion details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this activity.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Activities'],
                summary: 'Delete an activity suggestion',
                description: 'Deletes an activity suggestion. Only the creator or an authorised trip organiser/co-organiser should be permitted to delete it.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Activity suggestion deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this activity.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/activities/{activityId}/votes': {
            post: {
                tags: ['Activities'],
                summary: 'Cast or update an activity vote',
                description: 'Records a YES or NO vote for an activity suggestion. Each trip member can have one active vote per activity. Submitting another vote updates that member’s existing vote.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CastActivityVoteRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Vote recorded or updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Vote recorded successfully'
                                        },
                                        data: {
                                            $ref: '#/components/schemas/ActivityVote'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Vote must be YES or NO.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Only members of the trip can vote.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Activities'],
                summary: 'Get activity votes',
                description: 'Retrieves the YES and NO votes submitted for an activity suggestion. Only trip members can view the votes.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Activity votes retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivityVotesResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Only members of the trip can view the votes.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/activities/{activityId}/comments': {
            post: {
                tags: ['Activities'],
                summary: 'Add a comment to an activity',
                description: 'Adds a comment to an activity suggestion. Only trip members can comment.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateActivityCommentRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Comment added successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: {
                                            type: 'boolean',
                                            example: true
                                        },
                                        message: {
                                            type: 'string',
                                            example: 'Comment added successfully'
                                        },
                                        data: {
                                            $ref: '#/components/schemas/ActivityComment'
                                        }
                                    }
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Comment cannot be empty.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Only members of the trip can comment.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Activities'],
                summary: 'Get activity comments',
                description: 'Retrieves comments associated with an activity suggestion.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Activity comments retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ActivityCommentsResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Only members of the trip can view comments.'
                    },
                    '404': {
                        description: 'Activity suggestion not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/activities/{activityId}/comments/{commentId}': {
            delete: {
                tags: ['Activities'],
                summary: 'Delete an activity comment',
                description: 'Deletes a comment. The comment author or an authorised trip organiser/co-organiser should be permitted to delete it.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'activityId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the activity suggestion.',
                        schema: {
                            type: 'string',
                            example: 'activity_123456'
                        }
                    },
                    {
                        name: 'commentId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the comment.',
                        schema: {
                            type: 'string',
                            example: 'comment_123456'
                        }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Comment deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this comment.'
                    },
                    '404': {
                        description: 'Activity or comment not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/budget': {
            post: {
                summary: 'Create a trip budget',
                description: 'Creates the budget for a trip. Each trip can have only one budget.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'tripId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateBudgetRequest'
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'Trip budget created successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/BudgetResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid budget details',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ErrorResponse'
                                }
                            }
                        }
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Trip not found'
                    },
                    409: {
                        description: 'A budget already exists for this trip'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            },
            get: {
                summary: 'Get trip budget',
                description: 'Retrieves the budget and financial summary for a trip.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'tripId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    200: {
                        description: 'Trip budget retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/BudgetResponse'
                                }
                            }
                        }
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget or trip not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/budgets/{budgetId}': {
            patch: {
                summary: 'Update trip budget',
                description: 'Updates the budget details. The currency cannot be changed after creation.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'budgetId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateBudgetRequest'
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Budget updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/BudgetResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid budget details'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/budgets/{budgetId}/expenses': {
            post: {
                summary: 'Record an expense',
                description: 'Records a new expense against a trip budget.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'budgetId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateExpenseRequest'
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'Expense recorded successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid expense details'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            },
            get: {
                summary: 'List budget expenses',
                description: 'Retrieves all expenses recorded against a trip budget.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'budgetId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    200: {
                        description: 'Expenses retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ExpensesResponse'
                                }
                            }
                        }
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/expenses/{expenseId}': {
            patch: {
                summary: 'Update an expense',
                description: 'Updates an existing trip expense.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'expenseId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateExpenseRequest'
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Expense updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid expense details'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Expense not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            },
            delete: {
                summary: 'Delete an expense',
                description: 'Removes an expense from the trip budget.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'expenseId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    204: {
                        description: 'Expense deleted successfully'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Expense not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/budgets/{budgetId}/contributions': {
            post: {
                summary: 'Record a contribution',
                description: 'Records a contribution made by a trip member. Multiple contributions per member are allowed.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'budgetId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateContributionRequest'
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'Contribution recorded successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid contribution details'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget or trip member not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            },
            get: {
                summary: 'List budget contributions',
                description: 'Retrieves all contributions recorded for a trip budget.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'budgetId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    200: {
                        description: 'Contributions retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/ContributionsResponse'
                                }
                            }
                        }
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Budget not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/contributions/{contributionId}': {
            patch: {
                summary: 'Update a contribution',
                description: 'Updates an existing contribution record.',
                tags: ['Budgets'],
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        in: 'path',
                        name: 'contributionId',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateContributionRequest'
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Contribution updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/SuccessResponse'
                                }
                            }
                        }
                    },
                    400: {
                        description: 'Invalid contribution details'
                    },
                    401: {
                        description: 'Authentication required'
                    },
                    403: {
                        description: 'Access denied'
                    },
                    404: {
                        description: 'Contribution not found'
                    },
                    500: {
                        description: 'Internal server error'
                    }
                }
            }
        },

        '/api/trips/{tripId}/bookings': {
            post: {
                tags: ['Bookings'],
                summary: 'Create a booking record',
                description: 'Records accommodation, transportation or other booking information for a trip.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string'
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateBookingRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Booking record created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/BookingResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid booking details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to access this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Bookings'],
                summary: 'Retrieve trip bookings',
                description: 'Retrieves all booking records associated with a trip.',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: {
                            type: 'string'
                        }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Trip bookings retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/BookingsResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to access this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

                
'/api/bookings/{bookingId}': {
    get: {
        tags: ['Bookings'],
        summary: 'Retrieve a booking by ID',
        description: 'Retrieves a specific booking record using its unique identifier.',
        security: [
            {
                bearerAuth: []
            }
        ],
        parameters: [
            {
                name: 'bookingId',
                in: 'path',
                required: true,
                description: 'Unique identifier of the booking.',
                schema: {
                    type: 'string'
                }
            }
        ],
        responses: {
            '200': {
                description: 'Booking retrieved successfully.',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/BookingResponse'
                        }
                    }
                }
            },
            '401': {
                description: 'Authentication required.'
            },
            '403': {
                description: 'You do not have permission to access this booking.'
            },
            '404': {
                description: 'Booking not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    },

    patch: {
        tags: ['Bookings'],
        summary: 'Update a booking',
        description: 'Updates an existing trip booking record.',
        security: [
            {
                bearerAuth: []
            }
        ],
        parameters: [
            {
                name: 'bookingId',
                in: 'path',
                required: true,
                description: 'Unique identifier of the booking.',
                schema: {
                    type: 'string'
                }
            }
        ],
        requestBody: {
            required: true,
            content: {
                'application/json': {
                    schema: {
                        $ref: '#/components/schemas/UpdateBookingRequest'
                    }
                }
            }
        },
        responses: {
            '200': {
                description: 'Booking updated successfully.',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/BookingResponse'
                        }
                    }
                }
            },
            '400': {
                description: 'Invalid booking details.'
            },
            '401': {
                description: 'Authentication required.'
            },
            '403': {
                description: 'You do not have permission to update this booking.'
            },
            '404': {
                description: 'Booking not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    },

    delete: {
        tags: ['Bookings'],
        summary: 'Delete a booking',
        description: 'Deletes an existing booking record from a trip.',
        security: [
            {
                bearerAuth: []
            }
        ],
        parameters: [
            {
                name: 'bookingId',
                in: 'path',
                required: true,
                description: 'Unique identifier of the booking.',
                schema: {
                    type: 'string'
                }
            }
        ],
        responses: {
            '200': {
                description: 'Booking deleted successfully.'
            },
            '401': {
                description: 'Authentication required.'
            },
            '403': {
                description: 'You do not have permission to delete this booking.'
            },
            '404': {
                description: 'Booking not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    }
},

        '/api/packing-list/{itemId}': {
            patch: {
                tags: ['Packing List'],
                summary: 'Update a packing item',
                description: 'Updates the details of an existing packing item.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the packing item.',
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdatePackingItemRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Packing item updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/PackingItemResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid packing item details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this item.'
                    },
                    '404': {
                        description: 'Packing item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Packing List'],
                summary: 'Delete a packing item',
                description: 'Removes an item from the trip packing list.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the packing item.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Packing item deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this item.'
                    },
                    '404': {
                        description: 'Packing item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

'/api/trips/{tripId}/packing-list': {
    post: {
        tags: ['Packing List'],
        summary: 'Add a packing item',
        description: 'Adds a new item to the packing checklist for a trip.',
        security: [{ bearerAuth: [] }],
        parameters: [
            {
                name: 'tripId',
                in: 'path',
                required: true,
                description: 'Unique identifier of the trip.',
                schema: { type: 'string' }
            }
        ],
        requestBody: {
            required: true,
            content: {
                'application/json': {
                    schema: {
                        $ref: '#/components/schemas/CreatePackingItemRequest'
                    }
                }
            }
        },
        responses: {
            '201': {
                description: 'Packing item added successfully.',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/PackingItemResponse'
                        }
                    }
                }
            },
            '400': {
                description: 'Invalid packing item details.'
            },
            '401': {
                description: 'Authentication required.'
            },
            '403': {
                description: 'You do not have permission to modify this trip.'
            },
            '404': {
                description: 'Trip not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    },

    get: {
        tags: ['Packing List'],
        summary: 'Retrieve trip packing list',
        description: 'Retrieves all packing items associated with a trip.',
        security: [{ bearerAuth: [] }],
        parameters: [
            {
                name: 'tripId',
                in: 'path',
                required: true,
                description: 'Unique identifier of the trip.',
                schema: { type: 'string' }
            }
        ],
        responses: {
            '200': {
                description: 'Trip packing list retrieved successfully.',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/PackingItemsResponse'
                        }
                    }
                }
            },
            '401': {
                description: 'Authentication required.'
            },
            '403': {
                description: 'You do not have permission to access this trip.'
            },
            '404': {
                description: 'Trip not found.'
            },
            '500': {
                description: 'Internal server error.'
            }
        }
    }
},

                '/api/packing-list/{itemId}/complete': {
            patch: {
                tags: ['Packing List'],
                summary: 'Mark packing item as completed',
                description: 'Updates the packing status of an item to indicate that it has been packed.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'itemId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the packing item.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Packing item marked as completed successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/PackingItemResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this item.'
                    },
                    '404': {
                        description: 'Packing item not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/trips/{tripId}/tasks': {
            post: {
                tags: ['Tasks'],
                summary: 'Create a trip task',
                description: 'Creates a task for a trip and optionally assigns it to a trip member.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/CreateTaskRequest'
                            }
                        }
                    }
                },
                responses: {
                    '201': {
                        description: 'Task created successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TaskResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid task details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to create tasks for this trip.'
                    },
                    '404': {
                        description: 'Trip or assigned user not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            get: {
                tags: ['Tasks'],
                summary: 'Retrieve trip tasks',
                description: 'Retrieves all tasks associated with a trip.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'tripId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the trip.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Trip tasks retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TasksResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to access this trip.'
                    },
                    '404': {
                        description: 'Trip not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/tasks/{taskId}': {
            get: {
                tags: ['Tasks'],
                summary: 'Retrieve a task',
                description: 'Retrieves the details of a specific trip task.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'taskId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the task.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '200': {
                        description: 'Task retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TaskResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to access this task.'
                    },
                    '404': {
                        description: 'Task not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            patch: {
                tags: ['Tasks'],
                summary: 'Update a task',
                description: 'Updates the details of an existing trip task.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'taskId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the task.',
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateTaskRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Task updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TaskResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid task details.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this task.'
                    },
                    '404': {
                        description: 'Task not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            },

            delete: {
                tags: ['Tasks'],
                summary: 'Delete a task',
                description: 'Deletes an existing task from the trip.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'taskId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the task.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '204': {
                        description: 'Task deleted successfully.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to delete this task.'
                    },
                    '404': {
                        description: 'Task not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        
        '/api/tasks/{taskId}/status': {
            patch: {
                tags: ['Tasks'],
                summary: 'Update task status',
                description: 'Changes the status of a task to pending, in progress or completed.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'taskId',
                        in: 'path',
                        required: true,
                        description: 'Unique identifier of the task.',
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateTaskStatusRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Task status updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/TaskResponse'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid task status.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'You do not have permission to update this task.'
                    },
                    '404': {
                        description: 'Task not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/dashboard': {
            get: {
                tags: ['Dashboard'],
                summary: 'Get user dashboard',
                description: 'Retrieves dashboard statistics for the authenticated user, including trip and task summaries.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': {
                        description: 'Dashboard data retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/DashboardResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },


        // ADMINISTRATION

        '/api/admin/users': {
            get: {
                tags: ['Administration'],
                summary: 'Get all users',
                description: 'Allows an administrator to retrieve a list of registered users.',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': {
                        description: 'Users retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/AdminUsersResponse'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Administrator access required.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/admin/users/{userId}': {
            get: {
                tags: ['Administration'],
                summary: 'Get a user by ID',
                description: 'Allows an administrator to retrieve the details of a specific user.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'userId',
                        in: 'path',
                        required: true,
                        description: 'The ID of the user to retrieve.',
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    '200': {
                        description: 'User retrieved successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/User'
                                }
                            }
                        }
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Administrator access required.'
                    },
                    '404': {
                        description: 'User not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        },

        '/api/admin/users/{userId}/status': {
            patch: {
                tags: ['Administration'],
                summary: 'Update user account status',
                description: 'Allows an administrator to activate or suspend a user account.',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'userId',
                        in: 'path',
                        required: true,
                        description: 'The ID of the user whose account status will be updated.',
                        schema: { type: 'string' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/UpdateUserStatusRequest'
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'User account status updated successfully.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/User'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Invalid user status supplied.'
                    },
                    '401': {
                        description: 'Authentication required.'
                    },
                    '403': {
                        description: 'Administrator access required.'
                    },
                    '404': {
                        description: 'User not found.'
                    },
                    '500': {
                        description: 'Internal server error.'
                    }
                }
            }
        }

    }
};

export default swaggerSpec;
