# Create Chart of Account

- Location: `/master/chart-of-accounts/create`
- Required Permission: `chart-of-accounts:create`
- Required Fields: `code` `name` `normal_balance` `is_group`
- Unique Fields: `code` `name`

## Scenarios

| 3.1.1.S Success Scenarios |
| ---- |
| [3.1.1.S1. Create chart of account group succeeds.](./create/s1) |
| [3.1.1.S2. Create chart of account succeeds.](./create/s2) |

| 3.1.1.F Failed Scenarios |
| ---- |
| [3.1.1.F1. Create chart of account fails when the user is not authenticated.](./create/f1) |
| [3.1.1.F2. Create chart of account fails when the user does not have required permission.](./create/f2) |
| [3.1.1.F3. Create chart of account fails when required fields are missing.](./create/f3) |
| [3.1.1.F4. Create chart of account fails when unique fields already exist.](./create/f4) |