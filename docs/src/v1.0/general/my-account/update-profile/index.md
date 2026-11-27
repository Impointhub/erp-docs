---
prev:
  text: 'Update Password'
  link: '../update-password'
next:
  text: 'Groups'
  link: '/v1.0/groups/about'
---

# Update Profile

The Update Profile page allows users to change their profile picture within the application.

- Location: `/my-account/profile`

## Notes

- The user can update only their profile picture.
- The name, username, and email fields are not editable.

## Scenarios

| 2.2.S Success Scenarios |
| ---- |
| [2.2.S1. User can update profile successfully.](./s1) |

| 2.2.F Failed Scenarios |
| ---- |
| [2.2.F1. Profile update fails when the user is not authenticated.](./f1) |