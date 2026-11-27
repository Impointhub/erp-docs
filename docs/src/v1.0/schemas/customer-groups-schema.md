## Schema

Collection Name: `customer_groups`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the customer group. |
| `name` | String | Unique name of the customer group (e.g., `Retail`, `Corporate`). |
| `created_by_id` | ObjectID | Reference to `users._id` who created the customer group. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the customer group. |
| `created_at` | Date | Date and time when the customer group was created. |
| `updated_at` | Date | Date and time when the customer group was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `created_by_id` | `users._id` | Records which user created the customer group record. |
| `updated_by_id` | `users._id` | Records which user last updated the customer group record. |