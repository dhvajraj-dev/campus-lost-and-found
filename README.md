# CampusFind: Thunder Bay Campus Lost & Found System

COMP 3415 Software Engineering, Lakehead University. **Group 12**

- Dhvajrajsinh Solanki (1240265)
- Tsz Chun Chui (1286089)

CampusFind is a web application where students and staff at the Thunder Bay
campus report lost and found items, search the listings, and submit ownership
claims. The person who reported an item reviews claims on it, and an
administrator can remove inappropriate reports.

## Features

- Register and log in (JWT authentication, bcrypt password hashing). The login
  survives a page refresh; Logout clears it.
- Report a Lost or Found item (title, description, category, location, date).
- Browse active items, search by text, and filter by Lost or Found.
- Item details page (`/items/:id`) with a claim form for logged-in users on
  active Found items.
- Submit an ownership claim with a description and contact information. You
  cannot claim your own item or claim the same item twice.
- **My Claims** (`/claims`): the item owner sees claims on their items and can
  approve or reject them. Approving a claim sets the item to `Claimed`, which
  removes it from the Home page. Administrators see all claims.
- **Admin** (`/admin`): an administrator sees every item and can remove one
  (status `Removed`). Claim history is kept.

## Technologies

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express, mssql, jsonwebtoken, bcryptjs |
| Database | Microsoft SQL Server |
| Testing | Vitest, Supertest |

## Project structure

```text
campus-lost-and-found/
├── client/                 React frontend (src/pages, src/services/api.js)
├── server/                 Express API (routes, middleware, config, tests)
│   ├── tests/api.test.js   Automated API tests
│   └── .env.example        Names of the environment variables
├── database/schema.sql     SQL Server script: database and tables
├── docs/                   Backlog, architecture, testing record
└── README.md
```

## Getting started

### Prerequisites

- Node.js
- Microsoft SQL Server (and SQL Server Management Studio, recommended)
- Git

### 1. Create the database

Open `database/schema.sql` in SQL Server Management Studio and run it. It
creates the `CampusLostAndFoundDB` database with the `Users`, `Items` and
`Claims` tables.

### 2. Start the backend

```powershell
cd server
copy .env.example .env
```

Open `server/.env` and fill in your values. The file is listed in
`.gitignore` and must never be committed.

| Variable | Meaning |
|---|---|
| `PORT` | API port (default `5000`; the frontend expects `5000`) |
| `JWT_SECRET` | Long random string used to sign login tokens |
| `SQL_SERVER` | SQL Server name, for example `localhost` or `localhost\SQLEXPRESS` |
| `SQL_DATABASE` | `CampusLostAndFoundDB` |
| `SQL_USER`, `SQL_PASSWORD` | SQL login. If either is empty, default authentication is used |
| `SQL_TRUST_SERVER_CERTIFICATE` | `true` for a local development server |

Then install and start:

```powershell
npm install
npm run dev
```

The API runs at `http://localhost:5000`. You should see
`SQL Server database connected successfully`.

### 3. Start the frontend

Open a second terminal:

```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. The backend must be running first.

### 4. Create an administrator

Register a normal account in the app, then promote it in SQL Server:

```sql
USE CampusLostAndFoundDB;
UPDATE Users SET Role = 'Admin' WHERE Email = 'your-email@example.com';
```

Log out and log in again so the new role is placed in your login token.

### 5. Run the automated tests

```powershell
cd server
npm test
```

The seven tests cover the root route, registration, login and item reporting.
The database and authentication middleware are mocked, so the tests do not
touch your database.

## How to use CampusFind

| You are | What you can do |
|---|---|
| Visitor | Browse, search and open item details. |
| Registered user | Report items, claim Found items reported by someone else. |
| Item owner | Open **My Claims**, read the claimant's reason and contact details, approve or reject. |
| Administrator | Open **Admin** to see all items and remove inappropriate ones. |

Typical flow: user A reports a Found item, user B opens it and submits a claim,
user A approves the claim in My Claims, and the item leaves the Home page.

## API overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in and receive a JWT |
| GET | `/api/items` | Public | List active items (`search`, `itemType`, `category`, `location`) |
| GET | `/api/items/:id` | Public | Item details |
| POST | `/api/items` | Logged in | Report an item |
| GET | `/api/items/admin/all` | Admin | List all items with status |
| PUT | `/api/items/:id/remove` | Admin | Set item status to `Removed` |
| POST | `/api/claims/:itemId` | Logged in | Submit a claim |
| GET | `/api/claims` | Logged in | Claims on your items (all claims for Admin) |
| GET | `/api/claims/item/:itemId` | Owner or Admin | Claims for one item |
| PUT | `/api/claims/:claimId` | Owner or Admin | Approve or reject (`{ "status": "Approved" }` or `"Rejected"`) |

## Documentation

- [Product backlog](docs/PRODUCT_BACKLOG.md)
- [Architecture and design](docs/ARCHITECTURE.md)
- [Testing record](docs/TESTING.md)

## Known limitations

- Claim approval is not a database transaction and does not stop a second
  approved claim on the same item.
- The claims API does not check that the item is still Active, and Claimed or
  Removed items can still be opened by direct URL.
- The Admin link is visible to all logged-in users (the server still blocks
  non-administrators).
- Automated tests cover authentication and item creation only; claims, admin
  and the frontend were tested manually.
- Login tokens are stored in localStorage and cannot be revoked before they
  expire (7 days).
- Claimants cannot yet view the status of their own submitted claims.
