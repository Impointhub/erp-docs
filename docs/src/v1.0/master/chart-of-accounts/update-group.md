# Update Chart of Account Group

- Location: `/master/chart-of-accounts/:id/edit-group`
- Required Permission: `chart-of-accounts:update`
- Required Fields: `code` `name`
- Unique Fields: `code` `name`

## Scenarios

| 3.1.5.S Success Scenarios |
| ---- |
| [3.1.5.S1. Update chart of account group succeeds.](./update-group/s1) |

| 3.1.5.F Failed Scenarios |
| ---- |
| [3.1.5.F1. Update chart of account group fails when the user is not authenticated.](./update-group/f1) |
| [3.1.5.F2. Update chart of account group fails when the user does not have required permission.](./update-group/f2) |
| [3.1.5.F3. Update chart of account group fails when required fields are missing.](./update-group/f3) |
| [3.1.5.F4. Update chart of account group fails when unique fields already exist.](./update-group/f4) |
| [3.1.5.F5. Update chart of account group fails when the group has child accounts.](./update-group/f5) |