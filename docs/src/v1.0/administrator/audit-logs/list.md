# List Audit Logs

- Location: `/administrator/audit-logs`
- Required Permission: `audit-logs:module`

## Scenarios

| 2.3.1.S Success Scenarios |
| ---- |
| [2.3.1.S1. List audit logs from the home page menu succeeds.](./list/s1) |
| [2.3.1.S2. List audit logs from the sidebar succeeds.](./list/s2) |
| [2.3.1.S3. List audit logs from the header notification succeeds.](./list/s3) |
| [2.3.1.S4. Search audit logs by keyword succeeds.](./list/s4) |
| [2.3.1.S5. Filter audit logs by column succeeds.](./list/s5) |
| [2.3.1.S6. Filter audit logs by date range succeeds.](./list/s6) |
| [2.3.1.S7. Sort audit logs by column succeeds.](./list/s7) |
| [2.3.1.S8. Paginate audit logs succeeds.](./list/s8) |
| [2.3.1.S9. Change table settings succeeds.](./list/s9) |
| [2.3.1.S10. Reset filter succeeds.](./list/s10) |
| [2.3.1.S11. Open the related record from the list succeeds.](./list/s11) |

| 2.3.1.F Failed Scenarios |
| ---- |
| [2.3.1.F1. List audit logs fails when the user is not authenticated.](./list/f1) |
| [2.3.1.F2. List audit logs fails when the user does not have required permission.](./list/f2) |
| [2.3.1.F3. List audit logs fails when the server returns an error.](./list/f3) |

## Open Questions

| No. | Question | Proposal used in the scenarios |
| --- | --- | --- |
| 1 | Should the audit log routes be blocked for users without `audit-logs:module`? | Yes, redirect to `/403`, like the users routes |
| 2 | Should a clicked column replace the default date sort? | Yes, the clicked column is the primary sort |
| 3 | Should Reset Filter also restore the default columns? | Yes |
| 4 | What should an unknown operation ID show? | "Data Not Found" |
| 5 | Is a separate `audit-logs:read` permission needed? | No, only `audit-logs:module` exists in the frontend |
