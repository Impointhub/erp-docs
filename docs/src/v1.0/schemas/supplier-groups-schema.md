## Schema

Collection Name: `supplier_groups`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the supplier group. |
| `name` | String | Unique name of the supplier group (e.g., `Distributor`, `Retail`). |
| `created_by_id` | ObjectID | Reference to `users._id` who created the supplier group. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the supplier group. |
| `created_at` | Date | Date and time when the supplier group was created. |
| `updated_at` | Date | Date and time when the supplier group was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `created_by_id` | `users._id` | Records which user created the supplier group record. |
| `updated_by_id` | `users._id` | Records which user last updated the supplier group record. |