# Testing Record

## Automated tests

Seven API tests (Vitest and Supertest) in `server/tests/api.test.js`.
Run them with `npm test` in the `server` folder. The database and the
authentication middleware are mocked.

Result: **7 of 7 passed.**

| # | Test | Expected |
|---|---|---|
| 1 | Root route | 200, "Campus Lost & Found API is running" |
| 2 | Register with valid details | 201, "Account created successfully" |
| 3 | Register with an invalid email | 400, "Please enter a valid email address" |
| 4 | Log in with correct credentials | 200, JWT and user details returned |
| 5 | Log in with an incorrect password | 401, "Invalid email or password" |
| 6 | Logged-in user reports an item | 201, item inserted |
| 7 | Report an item without a token | 401 |

## Manual regression suite

Run with two normal test accounts and one administrator account.

| ID | Test | Steps | Expected |
|---|---|---|---|
| RT1 | Login | Log in with a test account | Login succeeds |
| RT2 | Report item | Submit a new item | It appears on Home |
| RT3 | Search | Search for a known item name | Only matching items show |
| RT4 | Claim | Log in as a second user and submit a claim | The claim is saved |
| RT5 | Approve | As the owner, approve the claim | The item becomes Claimed |
| RT6 | Reject | Reject a different claim | The item stays Active |
| RT7 | Admin remove | As Admin, remove an item | Status Removed; it leaves Home |
| RT8 | Blocked access | As a normal user, open `/admin` | "Admin access required" |
| RT9 | Refresh | Refresh while logged in | Still logged in |

## Defects found and resolved

| # | Defect | Resolution | Found in |
|---|---|---|---|
| 1 | Item details showed a blank reporter name (field-name mismatch) | Frontend uses the field the API returns (`ReportedBy`) | P3 |
| 2 | Claims query was not filtered by item | `WHERE c.ItemId = @ItemId` | P4 |
| 3 | Refresh logged the user out | Token saved in localStorage | P4 |
| 4 | Home listed Claimed and Removed items | Home and list API return only Active items | P4 |
| 5 | No administrator role; moderation unprotected | `Role` column and server-side Admin checks | P4 |
| 6 | Build error: `AdminPanel.jsx` imported but missing | Created `client/src/pages/AdminPanel.jsx` | P4 |
| 7 | `ReportItem.jsx` import did not match the file name `Reportitem.jsx` (fails on case-sensitive systems) | File renamed | P5 review |
| 8 | No database script, outdated README, no example environment file | Added `database/schema.sql`, `server/.env.example`, new README | P5 review |

## Not tested

- Performance target (95 of 100 list requests under 2 seconds): not measured.
- Responsive layout at 375 and 1366 pixels and keyboard accessibility: not
  formally verified.
- Automated tests for claims, administration and the React pages: not written.
