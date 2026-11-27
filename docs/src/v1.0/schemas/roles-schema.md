## Schema

Collection Name: `roles`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the role. |
| `name` | String | Unique human-readable name identifying the role (e.g., `Administrator`, `Supervisor`, or `Finance Staff`). |
| `permissions` | String[] | List of assigned permission keys selected from the permissions catalog. |
| `notes` | String | Extra notes about the role. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the role. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the role. |
| `created_at` | Date | Date and time when the role was created. |
| `updated_at` | Date | Date and time when the role was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `created_by_id` | `users._id` | Records which user created the role record. |
| `updated_by_id` | `users._id` | Records which user last updated the role record. |

## Logical Relationships

- Each item in `permissions` is a permission key (like `invoices:create` or `users:read`) picked from the `permissions` list when creating or editing a role.