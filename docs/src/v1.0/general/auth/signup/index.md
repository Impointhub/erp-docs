---
prev:
  text: 'Schema'
  link: '../schema'
next:
  text: 'Verify Email'
  link: '../verify-email'
---

# Signup

The Signup feature allows new users to create an account in the application. It is the first step for accessing the system and using its attendance features.

- Location: `/signup`

## Scenarios

| 1.1.S Success Scenarios |
| ---- |
| [1.1.S1. Signup succeeds.](./scenarios/s1/) |

| 1.1.F Failed Scenarios |
| --- |
| [1.1.F1. Signup fails when required fields are empty.](./scenarios/f1/) |
| [1.1.F2. Signup fails when username already exists.](./scenarios/f2/) |
| [1.1.F3. Signup fails when email already exists.](./scenarios/f3/) |
| [1.1.F4. Signup fails when password is not strong enough.](./scenarios/f4/) |
| [1.1.F5. Signup fails when password confirmation doesn't match.](./scenarios/f5/) |