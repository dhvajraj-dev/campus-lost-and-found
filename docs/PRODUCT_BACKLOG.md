# Final Product Backlog

Story IDs, points and priorities follow the P1 backlog (10 stories, 45 points).
P2 and P3 used shorter lists with different numbering; this file restores the P1
numbering.

**Result: 9 of 10 stories delivered (42 of 45 points). US-09 is deferred.**
US-08 and US-10 carry documented limitations.

| ID | Story | Points | Priority | Final status | Notes |
|---|---|---|---|---|---|
| US-01 | Register an account | 3 | Blocker | Completed | Validation, duplicate email rejected (409), bcrypt hashing. |
| US-02 | Log in and log out | 3 | Blocker | Completed | Token persists across refresh (localStorage). Logout is client-side; tokens are not revoked on the server. |
| US-03 | Report an item | 5 | Critical | Completed | Authenticated route; missing or invalid fields rejected. |
| US-04 | Browse and search items | 5 | Critical | Completed | Text search, Lost/Found filter, empty and error states. |
| US-05 | View item details | 3 | Major | Completed | Limitation: Claimed and Removed items still open by direct URL. |
| US-06 | Submit an ownership claim | 5 | Critical | Completed | Form shown only on Active Found items. API checks type, ownership and duplicates, not item status. |
| US-07 | Review claims | 5 | Critical | Completed | Owner or Admin only; the per-item claims route returns 403 to others. |
| US-08 | Approve or reject claims | 8 | Critical | Completed, with limitations | Approval sets the claim to Approved and the item to Claimed. The two updates are not in one transaction, and a second approved claim on the same item is not prevented. |
| US-09 | Track my claims | 3 | Major | **Deferred** | No claimant-facing page. The My Claims page serves item owners. Needs one new endpoint and page. |
| US-10 | Moderate reports | 5 | Major | Completed (changed) | Implemented as "Remove" (status `Removed`) instead of "hide". Rows are kept, so claim history is preserved. No restore. |

## Deferred or out-of-scope work

- Claimant claim-tracking page (US-09)
- Email notifications
- Image upload (the `ImageUrl` column exists; there is no upload)
- Fuller administrator dashboard with user management
- Restore for removed items
- Public deployment

## Out of scope since P1

Email verification, password reset, chat, AI matching, integration with
Lakehead systems.
