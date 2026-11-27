## Schema

Collection Name: `bank_payments`

| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectID | Unique identifier for the bank payment. |
| `form_number` | String | Unique document number for the bank payment (for example, `BANK/202601/0001`). |
| `date` | Date | Payment transaction date used for period filtering, chronological ordering, and reporting. |
| `bank_account_id` | ObjectID | Reference to the company bank account or cash-in-bank ledger account record. |
| `payee_id` | ObjectID | Reference identifier for the payee record in `suppliers` or `customers` based on `payee_type`. |
| `payee_type` | String | Payee source collection type (`suppliers` or `customers`). |
| `total_amount` | Decimal | Total payment amount across all row details (sum of `details.amount`). |
| `details._id` | ObjectID | Unique identifier for the bank payment row detail (`payment_detail_id`). |
| `details.reference_type` | String | Source module/collection type being paid (for example, `finance_payment_orders` or future payable modules). |
| `details.reference_id` | ObjectID | Reference identifier for the source document in the collection specified by `details.reference_type`. |
| `details.target_detail_id` | ObjectID | Reference identifier for the specific row detail inside the source document being settled. |
| `details.allocation_id` | ObjectID | Reference to `allocations._id` for the target allocation bucket on the row detail. |
| `details.chart_of_account_id` | ObjectID | Reference to `chart_of_accounts._id` for the ledger account charged or credited by the row detail. |
| `details.amount` | Decimal | Payment amount applied on this row detail. |
| `details.description` | String | Line-level description explaining the bank payment item. |
| `notes` | String | Extra notes for internal use only. |
| `status` | String | Current lifecycle status (for example, `closed`, or `cancelled`). |
| `approval_status` | String | Outcome of the review action (`pending`, `approved`, or `rejected`). |
| `approval_at` | Date | Timestamp when the latest approval or rejection review decision was recorded. |
| `approval_by_id` | ObjectID | Reference to `users._id` who recorded the approval or rejection review decision. |
| `approval_reason` | String | Optional note or reason provided during approval or rejection review. |
| `cancellation_status` | String | Cancellation review state (`pending`, `rejected`, or `approved`). |
| `cancel_requested_at` | Date | Timestamp when cancellation was requested. |
| `cancel_requested_by_id` | ObjectID | Reference to `users._id` who requested cancellation. |
| `cancelled_at` | Date | Timestamp when the bank payment was cancelled (when `status` is `cancelled`). |
| `cancelled_by_id` | ObjectID | Reference to `users._id` who cancelled the bank payment. |
| `created_by_id` | ObjectID | Reference to `users._id` who created the bank payment. |
| `updated_by_id` | ObjectID | Reference to `users._id` who last updated the bank payment. |
| `created_at` | Date | Date and time when the bank payment was created. |
| `updated_at` | Date | Date and time when the bank payment was last updated. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `bank_account_id` | `chart_of_accounts._id` | References the postable bank ledger account (account_role: "bank", is_postable: true) in chart_of_accounts used to disburse or receive funds. |
| `payee_id` | `suppliers._id` or `customers._id` | References the supplier or customer record, depending on `payee_type` (`suppliers` or `customers`). |
| `details.reference_id` | Collection specified by `details.reference_type` | References the source document. For example, `finance_payment_orders._id` when `details.reference_type` is `finance_payment_orders`. |
| `details.target_detail_id` | `finance_payment_orders.details._id` | References the specific row detail within the source document identified by `details.reference_id`. |
| `details.allocation_id` | `allocations._id` | References an allocation record to link each bank payment row detail to an allocation bucket. |
| `details.chart_of_account_id` | `chart_of_accounts._id` | References a chart of accounts record to associate each row detail with a ledger account. |
| `approval_by_id` | `users._id` | References the user who performed the approval or rejection review. |
| `cancel_requested_by_id` | `users._id` | References the user who requested cancellation. |
| `cancelled_by_id` | `users._id` | References the user who cancelled the bank payment. |
| `created_by_id` | `users._id` | References the user who created the bank payment. |
| `updated_by_id` | `users._id` | References the user who last updated the bank payment. |