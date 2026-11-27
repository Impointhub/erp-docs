## Schema

Collection Name: `customers`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the customer. |
| `customer_group_id` | ObjectID | Reference to `customer_groups._id` for grouping customers. |
| `code` | String | Unique code identifying the customer. |
| `name` | String | Name of the customer. |
| `email` | String | Contact email address of the customer. |
| `phone` | String | Contact phone number of the customer. |
| `address` | String | Physical address of the customer. |
| `notes` | String | Extra notes about the customer. |
| `is_archived` | Boolean | Shows whether the customer record is archived. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the customer. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the customer. |
| `created_at` | Date | Date and time when the customer was created. |
| `updated_at` | Date | Date and time when the customer was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `customer_group_id` | `customer_groups._id` | Assigns each customer to a customer group. |
| `created_by_id` | `users._id` | Records which user created the customer record. |
| `updated_by_id` | `users._id` | Records which user last updated the customer record. |