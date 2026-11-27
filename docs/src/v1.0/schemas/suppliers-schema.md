## Schema

Collection Name: `suppliers`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the supplier. |
| `supplier_group_id` | ObjectID | Reference to `supplier_groups._id` for grouping suppliers. |
| `code` | String | Unique code identifying the supplier. |
| `name` | String | Name of the supplier. |
| `email` | String | Contact email address of the supplier. |
| `phone` | String | Contact phone number of the supplier. |
| `address` | String | Physical address of the supplier. |
| `notes` | String | Extra notes about the supplier. |
| `is_archived` | Boolean | Shows whether the supplier record is archived. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the supplier. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the supplier. |
| `created_at` | Date | Date and time when the supplier was created. |
| `updated_at` | Date | Date and time when the supplier was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `supplier_group_id` | `supplier_groups._id` | Assigns each supplier to a supplier group. |
| `created_by_id` | `users._id` | Records which user created the supplier record. |
| `updated_by_id` | `users._id` | Records which user last updated the supplier record. |