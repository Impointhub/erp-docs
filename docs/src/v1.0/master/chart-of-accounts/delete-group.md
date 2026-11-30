# Delete Chart of Account Group

- Location: `/master/chart-of-accounts/:id` (Delete Button)
- Required Permission: `chart-of-accounts:delete`

## Scenarios

| 3.1.7.S Success Scenarios |
| ---- |
| [3.1.7.S1. Delete chart of account group succeeds.](./delete-group/s1) |

| 3.1.7.F Failed Scenarios |
| ---- |
| [3.1.7.F1. Delete chart of account group fails when the user is not authenticated.](./delete-group/f1) |
| [3.1.7.F2. Delete chart of account group fails when the user does not have required permission.](./delete-group/f2) |
| [3.1.7.F3. Delete chart of account group fails when the group is referenced by other modules.](./delete-group/f3) |