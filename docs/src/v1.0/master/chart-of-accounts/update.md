# Update Chart of Account

- Location: `/master/chart-of-accounts/:id/edit`
- Required Permission: `chart-of-accounts:update`
- Required Fields: `code` `name` `normal_balance`
- Unique Fields: `code` `name`

## Scenarios

| 3.1.6.S Success Scenarios |
| ---- |
| [3.1.6.S1. Update chart of account succeeds.](./update/s1) |

| 3.1.6.F Failed Scenarios |
| ---- |
| [3.1.6.F1. Update chart of account fails when the user is not authenticated.](./update/f1) |
| [3.1.6.F2. Update chart of account fails when the user does not have required permission.](./update/f2) |
| [3.1.6.F3. Update chart of account fails when required fields are missing.](./update/f3) |
| [3.1.6.F4. Update chart of account fails when unique fields already exist.](./update/f4) |
| [3.1.6.F5. Update chart of account fails when the account is referenced by other modules.](./update/f5) |