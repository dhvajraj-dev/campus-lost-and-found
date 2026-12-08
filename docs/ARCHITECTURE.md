# Architecture and Design

CampusFind has three layers: a React frontend, an Express API and a SQL Server
database. The diagrams below render automatically on GitHub.

## System architecture

```mermaid
flowchart LR
  subgraph FE["React frontend (Vite, Tailwind CSS, React Router)"]
    P1["Home /"]
    P2["Login /login, Register /register"]
    P3["Report Item /report"]
    P4["Item Details /items/:id + claim form"]
    P5["My Claims /claims"]
    P6["Admin /admin"]
    API["services/api.js: Axios + Bearer token (localStorage)"]
    P1 & P2 & P3 & P4 & P5 & P6 --> API
  end
  subgraph BE["Express API (Node.js)"]
    MW["middleware/auth.js: verify JWT, set req.user"]
    RA["routes/auth.js"]
    RI["routes/items.js"]
    RC["routes/claims.js"]
    DB["config/db.js: mssql pool, parameterized queries"]
    MW --> RI & RC
    RA & RI & RC --> DB
  end
  SQL[("SQL Server: Users, Items, Claims")]
  API -- "HTTP + JSON (Bearer JWT)" --> MW
  API -- "register / login" --> RA
  DB -- "T-SQL" --> SQL
```

## Data model

```mermaid
erDiagram
  USERS ||--o{ ITEMS : reports
  USERS ||--o{ CLAIMS : submits
  ITEMS ||--o{ CLAIMS : receives
  USERS {
    int UserId PK
    nvarchar FullName
    nvarchar Email "unique"
    nvarchar PasswordHash
    nvarchar Role "User or Admin"
    datetime2 CreatedAt
  }
  ITEMS {
    int ItemId PK
    int UserId FK
    nvarchar ItemType "Lost or Found"
    nvarchar Title
    nvarchar Description
    nvarchar Category
    nvarchar Location
    date ItemDate
    nvarchar ImageUrl
    nvarchar Status "Active, Claimed or Removed"
    datetime2 CreatedAt
  }
  CLAIMS {
    int ClaimId PK
    int ItemId FK
    int ClaimantId FK
    nvarchar Description
    nvarchar ContactInfo
    nvarchar Status "Pending, Approved or Rejected"
    datetime2 CreatedAt
  }
```

Constraints (see `database/schema.sql`): identity primary keys, foreign keys,
unique `Email`, `CHECK` on `ItemType`, and defaults for `Status`, `Role` and
`CreatedAt`. Duplicate-claim prevention is enforced in the API code, not by a
database constraint.

## Status lifecycle

Item status:

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Active : report item
  Active --> Claimed : claim approved
  Active --> Removed : Admin removes
  Claimed --> Removed : Admin removes
```

Claim status:

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Pending : claimant submits
  Pending --> Approved : owner or Admin approves
  Pending --> Rejected : owner or Admin rejects
```

## Key engineering decisions

| Decision | Reason | Trade-off |
|---|---|---|
| Stateless JWT (7 days), role inside the token | No session store; simple for a local prototype | No server-side revocation; a role change needs a new login |
| Permissions enforced on the server | Hiding a link is not security | The Admin link shows for all logged-in users; admin routes return 403 |
| Parameterized queries (mssql `input`) | Prevents SQL injection | More verbose queries |
| bcryptjs cost 10, password 8 to 72 bytes | Hashed storage; 72 bytes is bcrypt's input limit | No password reset |
| Admin set through the database `Role` column | No public path to become an administrator | Manual SQL step (see README) |
| "Remove" is a soft delete | Preserves claim history | Removed items reachable by direct URL; no restore |
| Token in localStorage (changed in P4) | A refresh no longer logs users out | Readable by scripts; httpOnly cookies would be safer |
| Database mocked in automated tests | Fast, repeatable, leaves development data untouched | Tests do not run the SQL itself |
