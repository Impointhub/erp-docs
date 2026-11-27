### 1.1. Auth

The Auth handles all user authentication and access control.

#### 1.1.1. Signup

| 1.1.S Success Scenarios |
| ---- |
| [1.1.1.S1. Signup succeeds.](./s1/) |

| 1.1.1.F Failed Scenarios |
| --- |
| [1.1.1.F1. Signup fails when required fields are empty.](./f1/) |
| [1.1.1.F2. Signup fails when username already exists.](./f2/) |
| [1.1.1.F3. Signup fails when email already exists.](./f3/) |
| [1.1.1.F4. Signup fails when password is not strong enough.](./f4/) |
| [1.1.1.F5. Signup fails when password confirmation doesn't match.](./f5/) |

#### 1.1.2. Verify Email

| 1.1.2.S Success Scenarios |
| ---- |
| [1.1.2.S1. Verify email succeeds.](./s1/) |

| 1.1.2.F Failed Scenarios |
| ---- |
| [1.1.2.F1. Verify email fails when required fields are empty.](./f1/) |
| [1.1.2.F2. Verify email fails when verification code is invalid.](./f2/) |


#### 1.1.3. Signin

| 1.1.3.S Success Scenarios |
| ---- |
| [1.1.3.S1. Signin succeeds.](./s1/) |

| 1.1.3.F Failed Scenarios |
| ---- |
| [1.1.3.F1. Signin fails when credentials doesn't match.](./f1/) |

#### 1.1.4. Signout

| 1.1.4.S Success Scenarios |
| ---- |
| [1.1.4.S1. Signout succeeds.](./scenarios/s1/) |

#### 1.1.5. Forgot Password

| 1.1.5.S Success Scenarios |
| ---- |
| [1.1.5.S1. Forgot password succeeds.](./scenarios/s1/) |

| 1.1.5.F Failed Scenarios |
| --- |
| [1.1.5.F1. Forgot password request fails when required fields are empty.](./scenarios/f1/) |
| [1.1.5.F2. Forgot password request fails when email is not found.](./scenarios/f2/) |

#### 1.1.6. Reset Password

| 1.1.6.S Success Scenarios |
| ---- |
| [1.1.6.S1. Reset password succeeds.](./scenarios/s1/) |

| 1.1.6.F Failed Scenarios |
| ---- |
| [1.1.6.F1. Reset password fails when required fields are empty.](./scenarios/f1/) |
| [1.1.6.F2. Reset password fails when password is not strong enough.](./scenarios/f2/) |
| [1.1.6.F3. Reset password fails when password confirmation doesn't match.](./scenarios/f3/) |