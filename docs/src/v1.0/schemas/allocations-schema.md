## Schema

Collection Name: `allocations`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the allocation. |
| `name` | String | Unique name of the allocation master record. |
| `notes` | String | Extra notes describing the allocation. |
| `is_archived` | Boolean | Shows whether the allocation is archived. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the allocation. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the allocation. |
| `created_at` | Date | Date and time when the allocation was created. |
| `updated_at` | Date | Date and time when the allocation was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `created_by_id` | `users._id` | Records which user created the allocation. |
| `updated_by_id` | `users._id` | Records which user last updated the allocation. |
| `payment_orders.allocation_id` | `allocations._id` | Links payment orders to a target allocation bucket. |
| `cash_payments.details.allocation_id` | `allocations._id` | Links individual cash payment line items to an allocation bucket. |
| `bank_payments.details.allocation_id` | `allocations._id` | Links individual bank payment line items to an allocation bucket. |