# Update User

- Location: `/administrator/users/:id`
- Required Permission: `users:update`
- Required Fields: `name` `role_id`
- Unique Fields: `name`

## Scenarios

| 3.5.4.S Success Scenarios |
| ---- |
| [3.5.4.S1. Update user succeeds.](./update/s1) |

| 3.5.4.F Failed Scenarios |
| ---- |
| [3.5.4.F1. Update user fails when the user is not authenticated.](./update/f1) |
