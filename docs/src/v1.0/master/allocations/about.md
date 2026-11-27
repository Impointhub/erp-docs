---
aside: false
---

# Allocation

**Allocation** tags transactions, costs, and funds to a specific operational bucket, branch, department, or campaign — such as **`Digital Marketing Campaign Q4 2026`**, **`Warehouse Renovation`**, or **`Expo Event`** — so you can track spending and activity per initiative without duplicating accounts in your Chart of Accounts.

## Allocation vs. Chart of Accounts

**Chart of Accounts** and **Allocation** classify every transaction along two independent dimensions:

- **Chart of Accounts (COA):** Classifies the financial nature of the transaction (`10101 - Cash`, `50202 - Advertising Expense`, `50127 - Consultant Service Expense`) for standard financial statements such as the Balance Sheet and Profit and Loss.
- **Allocations:** Tags the operational bucket, branch, department, or campaign (`Digital Marketing Campaign Q4 2026`, `Expo Event`) to track dedicated budgets and spending per initiative.

Separating these two dimensions keeps the Chart of Accounts standardized across the company while allowing flexible cost and budget reporting across any number of campaigns, branches, or projects.

## How Allocation Connects Across Modules

Allocation operates across three layers in the ERP system:

1. **Master Data (`allocations`):**
   - Stores valid allocation name.
   - Serves as the single source of truth referenced via `allocation_id` across transactions.
2. **Source Transaction Modules (`payment_orders`, `cash_payments`, `bank_payments`):**
   - Stores `allocation_id` on the document header or individual line details when a single transaction splits across multiple allocations.
   - Posts entries to `allocation_entries` when the source document is created, updated, or canceled.
3. **Allocation Report:**
   - Stores chronological debit and credit ledger lines per allocation.

## Real-World Case Example: `Digital Marketing Campaign Q4 2026`

Suppose the marketing team creates an allocation bucket **`Digital Marketing Campaign Q4 2026`** and records transactions across different modules:

1. **Payment Order (`PO-2026-0118`):** Requests payment for promotional flyers, merchandise, and product photo props (`12,000,000` to `50202 - Advertising Expense`) tagged with `allocation_id`.
2. **Bank Payment (`BP-2026-0084`):** Pays a content creator agency (`15,000,000` to `50127 - Consultant Service Expense`) and social media ad placements (`10,000,000` to `50202 - Advertising Expense`) via bank transfer tagged with `allocation_id`.
3. **Cash Payment (`CP-2026-0219`):** Settles petty cash receipts for shoot location meals (`1,500,000` to `50116 - Office Catering Expense`) and influencer sample courier fees (`1,000,000` to `50111 - Delivery Expense`) tagged with `allocation_id`.

### Allocation Report

The **Allocation Report** displays all ledger entries for a selected allocation in chronological order with a multi-select **Module** filter so users can inspect specific transaction sources or all activity together.


| Date | Form Number | Module | Chart of Account | Description | Debit | Credit |
| :--- | :--- | :--- | :--- | :--- | ---: | ---: |
| 2026-10-05 | `PO-2026-0118` | `payment_orders` | `50202 - Advertising Expense` | Promotional flyers, merchandise, and product photo props | 12,000,000 | 0 |
| 2026-10-12 | `BP-2026-0084` | `bank_payments` | `50127 - Consultant Service Expense` | Content creator agency production retainer | 15,000,000 | 0 |
| 2026-10-12 | `BP-2026-0084` | `bank_payments` | `50202 - Advertising Expense` | Social media paid ad placements (Q4 boost) | 10,000,000 | 0 |
| 2026-10-18 | `CP-2026-0219` | `cash_payments` | `50116 - Office Catering Expense` | Shoot location meals for production crew | 1,500,000 | 0 |
| 2026-10-18 | `CP-2026-0219` | `cash_payments` | `50111 - Delivery Expense` | Local courier delivery of product samples | 1,000,000 | 0 |
| **Total** | | | | | **39,500,000** | **0** |

### Multi-Module Filter Usage

- **Allocation Cash Flow Report:** Select `cash_payments` and `bank_payments` in the module filter to view actual cash and bank movements only.
- **Payment Order View:** Select `payment_orders` to view payment requests tagged to the allocation.
- **All Activity View:** Leave the module filter unselected (or select all modules) to view every recorded entry across all modules.

<!--@include: ../../schemas/allocations-schema.md-->