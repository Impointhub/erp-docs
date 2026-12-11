# Read Audit Log

- Location: `/administrator/audit-logs/:operationId`
- Required Permission: `audit-logs:module`

## Scenarios

| 2.3.2.S Success Scenarios |
| ---- |
| [2.3.2.S1. Read audit log succeeds.](./read/s1) |
| [2.3.2.S2. Open the actor from audit log succeeds.](./read/s2) |
| [2.3.2.S3. Open the changed record from audit log succeeds.](./read/s3) |
| [2.3.2.S4. Navigate with breadcrumbs succeeds.](./read/s4) |

| 2.3.2.F Failed Scenarios |
| ---- |
| [2.3.2.F1. Read audit log fails when the user is not authenticated.](./read/f1) |
| [2.3.2.F2. Read audit log fails when the user does not have required permission.](./read/f2) |
| [2.3.2.F3. Read audit log fails when the operation does not exist.](./read/f3) |
