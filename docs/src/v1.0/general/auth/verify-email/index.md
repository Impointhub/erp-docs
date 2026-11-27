---
prev:
  text: 'Signup'
  link: '../signup'
next:
  text: 'Signin'
  link: '../signin'
---

# Verify Email

The Verify Email feature confirms that the email address provided during signup belongs to the user. This process helps ensure account security and prevents the use of invalid or unauthorized email addresses.

After a user completes the signup process, the system sends a verification link to the registered email address. The user must click the link to activate their account.

- Location: `/verify-email`

## Scenarios

| 1.2.S Success Scenarios |
| ---- |
| [1.2.S1. Verify email succeeds.](./scenarios/s1/) |

| 1.2.F Failed Scenarios |
| ---- |
| [1.2.F1. Verify email fails when required fields are empty.](./scenarios/f1/) |
| [1.2.F2. Verify email fails when verification code is invalid.](./scenarios/f2/) |
