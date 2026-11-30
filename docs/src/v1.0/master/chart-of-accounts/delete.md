# Delete Chart of Account

- Location: `/master/chart-of-accounts/:id` (Delete Button)
- Required Permission: `chart-of-accounts:delete`

## Scenarios

| 3.1.8.S Success Scenarios |
| ---- |
| [3.1.8.S1. Delete chart of account succeeds.](./delete/s1) |

| 3.1.8.F Failed Scenarios |
| ---- |
| [3.1.8.F1. Delete chart of account fails when the user is not authenticated.](./delete/f1) |
| [3.1.8.F2. Delete chart of account fails when the user does not have required permission.](./delete/f2) |
| [3.1.8.F3. Delete chart of account fails when the account is referenced by other modules.](./delete/f3) |