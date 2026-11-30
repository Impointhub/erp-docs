# Read Chart of Account

- Location: `/master/chart-of-accounts/:id`
- Required Permission: `chart-of-accounts:read`

## Scenarios

| 3.1.4.S Success Scenarios |
| ---- |
| [3.1.4.S1. Read chart of account succeeds.](./read/s1) |

| 3.1.4.F Failed Scenarios |
| ---- |
| [3.1.4.F1. Read chart of account fails when the user is not authenticated.](./read/f1) |
| [3.1.4.F2. Read chart of account fails when the user does not have required permission.](./read/f2) |