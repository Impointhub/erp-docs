# Update Chart of Account

- Location: `/master/chart-of-accounts/:id/edit`
- Required Permission: `chart-of-accounts:update`

## Scenarios

| 3.1.4.S Success Scenarios |
| ---- |
| [3.1.4.S1. Create chart of account group succeeds.](./create/s1) |
| [3.1.4.S2. Update chart of account succeeds.](./update/s2) |

| 3.1.4.F Failed Scenarios |
| ---- |
| [3.1.4.F1. Update chart of account fails when the user is not authenticated.](./update/f1) |
| [3.1.4.F2. Update chart of account fails when the user does not have required permission.](./update/f2) |
| [3.1.4.F3. Update chart of account fails when required fields are missing.](./update/f3) |
| [3.1.4.F4. Update chart of account fails when unique fields already exist.](./update/f4) |
| [3.1.4.F5. Update chart of account fails when the account already used.](./update/f5) |