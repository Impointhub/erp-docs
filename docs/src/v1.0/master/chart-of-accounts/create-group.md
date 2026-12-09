# Create Chart of Account Group

A Group Account is a parent account used to organize related accounts in a Chart of Accounts.
It provides a hierarchical structure that makes accounts easier to manage, navigate, and understand.

- Location: `/master/chart-of-accounts/create-group`
- Required Permission: `chart-of-accounts:create`
- Required Fields: `code` `name`
- Unique Fields: `code` `name`

## Scenarios

| 3.1.1.S Success Scenarios |
| ---- |
| [3.1.1.S1. Create chart of account group succeeds.](./create-group/s1) |

| 3.1.1.F Failed Scenarios |
| ---- |
| [3.1.1.F1. Create chart of account group fails when the user is not authenticated.](./create-group/f1) |
| [3.1.1.F2. Create chart of account group fails when the user does not have required permission.](./create-group/f2) |
| [3.1.1.F3. Create chart of account group fails when required fields are missing.](./create-group/f3) |
| [3.1.1.F4. Create chart of account group fails when unique fields already exist.](./create-group/f4) |