## Schema

Collection Name: `users`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the user. |
| `role_id` | ObjectID | Reference to `roles._id` assigned to the user. |
| `name` | String | Full name of the user. |
| `username` | String | Unique username used to sign in. |
| `email` | String | Unique email address of the user. |
| `avatar_url` | String | Link to the user profile picture. |
| `password` | String | Hashed password for account authentication. |
| `notes` | String | Extra notes about the user. |
| `email_verifications` | Object[] | List of email verification attempts and history. |
| `email_verifications.email` | String | Email address being verified. |
| `email_verifications.code` | String | Verification code sent to confirm the email. |
| `email_verifications.url` | String | Verification link sent to the user. |
| `email_verifications.requested_at` | Date | Date and time when verification was requested. |
| `email_verifications.verified_at` | Date | Date and time when the email was verified. |
| `request_password` | Object | Details for an active password reset request. |
| `request_password.requested_at` | Date | Date and time when password reset was requested. |
| `request_password.code` | String | Reset code sent to the user. |
| `request_password.url` | String | Password reset link sent to the user. |
| `is_verified` | Boolean | Shows whether the email is verified. |
| `is_archived` | Boolean | Shows whether the user account is archived. |
| `last_seen` | Date | Date and time when the user was last active. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the user record. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the user record. |
| `created_at` | Date | Date and time when the user account was created. |
| `updated_at` | Date | Date and time when the user account was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `role_id` | `roles._id` | Defines the user's assigned role and access permissions. |
| `created_by_id` | `users._id` | Records which user created the account. |
| `updated_by_id` | `users._id` | Records which user last updated the account. |