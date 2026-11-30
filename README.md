# CampusFind – Thunder Bay Campus Lost & Found System

CampusFind is a web application that helps students and staff report,
search, and manage lost and found items on the Thunder Bay campus.

Users can create an account, log in, report lost or found items, browse
active listings, and submit claims for items they believe belong to
them.

## Features

- User registration
- User login and logout
- Reporting lost or found items
- Browsing and searching active items
- Filtering items by Lost or Found status
- Claim submission, viewing, approval, and rejection through backend APIs
- JWT-based authentication
- Password hashing using bcrypt

## Technologies Used

### Frontend

- React
- Vite
- Tailwind CSS

### Backend

- Node.js
- Express
- SQL Server
- mssql
- JSON Web Tokens (JWT)
- bcryptjs

### Testing

- Vitest
- Supertest

## Project Structure

```text
campus-lost-and-found/
├── client/       React frontend
├── server/       Node.js and Express backend
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- SQL Server
- SQL Server Management Studio (SSMS), optional but recommended
- Git

## Backend Setup

1. Open a terminal in the `server` folder:

```powershell
cd server
```

2. Install the backend dependencies:

```powershell
npm install
```

3. Create a file named `.env` in the `server` folder.

4. Add the following environment variables:

```env
PORT=5000
JWT_SECRET=your-secret-key
SQL_SERVER=your-server-name
SQL_DATABASE=your-database-name
SQL_USER=your-database-username
SQL_PASSWORD=your-database-password
SQL_TRUST_SERVER_CERTIFICATE=true
```

Replace the database values with your own SQL Server details.

5. Start the backend server:

```powershell
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

## Frontend Setup

1. Open a new terminal in the `client` folder:

```powershell
cd client
```

2. Install the frontend dependencies:

```powershell
npm install
```

3. Start the frontend:

```powershell
npm run dev
```

The frontend will usually run on:

```text
http://localhost:5173
```

## Running Tests

Open a terminal in the `server` folder:

```powershell
cd server
```

Run the automated tests:

```powershell
npm test
```

The tests verify user registration, user login, and item reporting.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT token |
| POST | `/api/items` | Report a lost or found item |
| GET | `/api/items` | Get active items with optional filters |
| GET | `/api/items/:id` | Get details for one item |
| POST | `/api/claims` | Submit a claim for an item |
| GET | `/api/claims` | View claims as an owner or admin |
| PUT | `/api/claims/:id/approve` | Approve a claim |
| PUT | `/api/claims/:id/reject` | Reject a claim |

## Notes

- The backend must be running before using the frontend.
- The frontend currently keeps the login token in memory, so refreshing
  the page logs the user out.
- Claim approval changes the related item status to `Claimed`.