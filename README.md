# TripBoard Backend

## 1. Project Overview

TripBoard is a collaborative trip planning application designed to help users organise and manage trips.

This repository contains the backend application responsible for providing APIs and handling server-side operations for the TripBoard platform.

The backend is currently under development.

## 2. Technology Stack

The backend currently uses:

- **Node.js:** JavaScript runtime environment.
- **Express.js:** Backend web framework.
- **PostgreSQL:** Relational database management system.
- **Prisma ORM:** Database access and schema management.
- **JavaScript (ES Modules):** Backend development module system.

## 3. Project Structure

```text
TripBoard-Backend/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── controllers/
│   │   └── trip.controller.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │   ├── index.js
│   │   └── trip.routes.js
│   ├── services/
│   └── app.js
├── .gitignore
├── package.json
├── package-lock.json
├── prisma.config.ts
└── server.js
```

## 4. Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm
- PostgreSQL

### Installation

Clone the repository:

```bash
git clone https://github.com/Group9-TripBoard/TripBoard-Backend.git
```

Navigate into the project directory:

```bash
cd TripBoard-Backend
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root directory and configure your PostgreSQL connection:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/tripboard_db?schema=public"
```

Replace `YOUR_PASSWORD` with your local PostgreSQL password.

**Important:** Never commit your `.env` file or database credentials to GitHub.

### Running the Application

Start the development server:

```bash
npm run dev
```

The backend server runs on port `3000` by default.

Base URL:

```text
http://localhost:3000
```

## 5. Available API Endpoints

The following endpoints are currently implemented:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns the backend welcome message |
| GET | `/api/health` | Checks the API health status |
| GET | `/api/trips` | Retrieves the current trips response |

### Sample API Responses

**GET /**

```json
{
  "message": "Welcome to TripBoard Backend API",
  "status": "Running"
}
```

**GET /api/health**

```json
{
  "message": "TripBoard API is healthy",
  "status": "OK"
}
```

**GET /api/trips**

```json
{
  "message": "Trips retrieved successfully",
  "trips": []
}
```

Note: The trips endpoint currently returns an empty array as database integration and trip management functionality are still under development.

## 6. Interactive API Documentation (Swagger)

TripBoard Backend uses Swagger UI to provide interactive API documentation based on the OpenAPI 3.0 specification.

Swagger UI allows developers and other stakeholders to explore available API endpoints, view their descriptions, and execute API requests directly from a browser.

### Accessing Swagger UI

When running the backend locally, access the documentation at:

http://localhost:3000/api-docs

### Currently Documented Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | API health check |
| GET | `/api/trips` | Retrieve trips response |

Note: Swagger documentation is currently available on the local development server. Public access will be configured after backend deployment.

## 7. Database

The project uses PostgreSQL as its database and Prisma ORM for database schema management and database operations.

The development database is named `tripboard_db`.

Prisma has been installed and configured. Database models, migrations and application-level database integration are pending implementation.

## 8. Development Status

Current backend milestones:

- [x] Node.js and Express setup
- [x] Initial backend folder structure
- [x] API routing configuration
- [x] PostgreSQL installation and database creation
- [x] Prisma installation and configuration
- [x] Prisma schema validation
- [ ] Database model definition
- [ ] Database migrations
- [ ] Prisma Client integration
- [ ] User authentication and authorization
- [ ] Trip management APIs
- [ ] Additional application features
- [ ] API documentation and testing

## 9. Repository and Collaboration

GitHub Repository:

https://github.com/Group9-TripBoard/TripBoard-Backend

The backend team uses feature branches for development and collaboration.

## 10. Documentation Updates

This documentation will be updated as new backend features, API endpoints, database models and integrations are implemented.