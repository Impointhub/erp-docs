## Schema

Collection Name: `finance_payment_orders`

| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectID | Unique identifier for the finance payment order. |
| `form_number` | String | Unique document number for the payment order (for example, `FPO/202601/0001`). |
| `date` | Date | Payment order date used for period filtering and reporting. |
| `payee_id` | ObjectID | Reference identifier for the payee record in `suppliers` or `customers` based on `payee_type`. |
| `payee_type` | String | Payee source collection type (`suppliers` or `customers`). |
| `payment_method` | String | Planned payment channel (for example, `cash` or `bank`). |
| `total_amount` | Decimal | Total payment order amount across all row details (sum of details.amount). |
| `paid_amount` | Decimal | Total paid amount across all active payment references on the payment order. |
| `remaining_amount` | Decimal | Total remaining unpaid amount across all row details on the payment order. |
| `details._id` | ObjectID | Unique identifier for the payment order row detail. |
| `details.allocation_id` | ObjectID | Reference to `allocations._id` for the target allocation bucket on the row detail. |
| `details.chart_of_account_id` | ObjectID | Reference to `chart_of_accounts._id` for the ledger account charged by the row detail. |
| `details.amount` | Decimal | Original row detail payment amount. |
| `details.description` | String | Line-level description explaining the payment item. |
| `details.paid_amount` | Decimal | Total amount paid for this row detail across active payment references. |
| `details.remaining_amount` | Decimal | Remaining unpaid balance for this row detail (`details.amount - details.paid_amount`). |
| `references` | Array | Chronologically ordered list of payment references linked to `cash payments` or `bank payments`. |
| `references.payment_type` | String | Source payment collection (`cash_payments` or `bank_payments`). |
| `references.payment_id` | ObjectID | Reference to `cash_payments._id` or `bank_payments._id`. |
| `references.payment_detail_id` | ObjectID | Reference to the specific row detail ID inside `cash_payments.details` or `bank_payments.details`. |
| `references.target_detail_id` | ObjectID | Reference to the targeted payment order row detail ID (`finance_payment_orders.details._id`). |
| `references.form_number` | String | Denormalized payment form number (for example, `CASH/202601/0001` or `BANK/202601/0001`). |
| `references.amount` | Decimal | Positive payment amount applied in this reference entry. |
| `references.date` | Date | Original payment date used to preserve chronological ordering. |
| `references.status` | String | Reference status (`active` or `cancelled`); cancelled entries remain in chronological order without contributing to `paid_amount`. |
| `references.cancelled_at` | Date | Timestamp when the linked payment was cancelled (when `status` is `cancelled`). |
| `notes` | String | Extra notes for internal use only. |
| `status` | String | Workflow or settlement status (for example, `draft`, `pending_approval`, `approved`, `rejected`, `partially_paid`, `paid`, `cancel_requested`, or `cancelled`). |
| `cancelled_at` | Date | Timestamp when the payment order was cancelled (when `status` is `cancelled`). |
| `cancelled_by_id` | ObjectID | Reference to `users._id` who cancelled the payment order. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the finance payment order. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the finance payment order. |
| `created_at` | Date | Date and time when the finance payment order was created. |
| `updated_at` | Date | Date and time when the finance payment order was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `payee_id` | `suppliers._id` or `customers._id` | References the payee record determined by `payee_type` (`suppliers` or `customers`). |
| `references.payment_id` | `cash_payments._id` or `bank_payments._id` | References the payment document `_id` based on `payment_type` (`cash_payments` or `bank_payments`). |
| `references.payment_detail_id` | `cash_payments.details._id` or `bank_payments.details._id` | References the payment row detail `_id` based on `payment_type` (`cash_payments` or `bank_payments`). |
| `references.target_detail_id` | `finance_payment_orders.details._id` | References the targeted row detail `_id` within the finance payment order. |
| `details.allocation_id` | `allocations._id` | Links each payment order row detail to an allocation bucket. |
| `details.chart_of_account_id` | `chart_of_accounts._id` | Associates each payment order row detail with a ledger account. |
| `cancelled_by_id` | `users._id` | Records which user cancelled the finance payment order. |
| `created_by_id` | `users._id` | Records which user created the finance payment order. |
| `updated_by_id` | `users._id` | Records which user last updated the finance payment order. |