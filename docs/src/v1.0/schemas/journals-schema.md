## Schema

Collection Name: `journals`

| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectID | Unique identifier for the journal line. |
| `date` | Date | Posting or transaction timestamp used for period filtering and reporting. |
| `form_number` | String | Source document number linking the journal line to the originating form (for example, `CASH/202601/0001`). |
| `coa_id` | ObjectID | Reference to `chart_of_accounts._id` for the posted account. |
| `coa_number` | String | Denormalized account code from `chart_of_accounts` (for example, `10101`). |
| `coa_name` | String | Denormalized account name from `chart_of_accounts` (for example, `Cash`). |
| `subledger` | String | Optional party, entity, allocation, or subledger reference. |
| `description` | String | Line-level description explaining the ledger entry (for example, `Sales cash`). |
| `debit` | Decimal / Number | Debit amount for the account line (for example, `10000000.00`). |
| `credit` | Decimal / Number | Credit amount for the account line (for example, `0.00`). |
| `created_by_id` | ObjectID | Reference to `users._id` who created the journal entry. |
| `created_at` | Date | Date and time when the journal entry was recorded. |

## Relationships

| Field | Reference | Description |
| --- | --- | --- |
| `coa_id` | `chart_of_accounts._id` | Links the journal line to the ledger account. |
| `created_by_id` | `users._id` | Records which user created the journal record. |
| `updated_by_id` | `users._id` | Records which user last updated the journal record. |