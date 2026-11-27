# Create User

Provisions a new user account in the system with initial profile attributes, credentials, and role / permission assignments.

- Location: `/administrator/users/create`
- Required Permission: `users:create`
- Required Fields: `email` `username` `password` `name` `role_id`
- Unique Fields: `email` `username` `name`

## Scenarios

| 2.1.1.S Success Scenarios |
| ---- |
| [2.1.1.S1. Create user succeeds.](./create/s1) |

| 2.1.1.F Failed Scenarios |
| ---- |
| [2.1.1.F1. Create user fails when the user is not authenticated.](./create/f1) |
| [2.1.1.F1. Create role fails when the user does not have required permission.](./create/f1) |
| [2.1.1.F1. Create role fails when required fields are missing.](./create/f1) |
| [2.1.1.F1. Create role fails when unique fields already exist.](./create/f1) |
