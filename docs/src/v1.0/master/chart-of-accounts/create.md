# Create Chart of Account

- Location: `/master/chart-of-accounts/create`
- Required Permission: `chart-of-accounts:create`
- Required Fields: `code` `name` `normal_balance`
- Unique Fields: `code` `name`

::: info
The `normal_balance` field uses radio buttons, so exactly one option must always be selected. Users cannot deselect the selected option without choosing another option, ensuring the required value is fulfilled.
:::

## Scenarios

| 3.1.2.S Success Scenarios |
| ---- |
| [3.1.2.S1. Create chart of account succeeds.](./create/s1) |

| 3.1.2.F Failed Scenarios |
| ---- |
| [3.1.2.F1. Create chart of account fails when the user is not authenticated.](./create/f1) |
| [3.1.2.F2. Create chart of account fails when the user does not have required permission.](./create/f2) |
| [3.1.2.F3. Create chart of account fails when required fields are missing.](./create/f3) |
| [3.1.2.F4. Create chart of account fails when unique fields already exist.](./create/f4) |