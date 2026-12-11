---
aside: false
---

# Roles

Role-Based Access Control (RBAC) governs what users can see and do within the application. By grouping granular permissions into **Roles** and assigning those roles to **Users**, administrators can enforce the principle of least privilege across different departments.

<!--@include: ../../schemas/roles-schema.md-->

---

# Permissions

Each permission follows the `resource:action` naming convention:

* **`:module`** — Grants top-level navigation and access to an entire functional area (e.g., `finance:module`). Users generally require the parent module permission to view its child sub-modules in the interface.
* **`:create`** — Allows adding new records.
* **`:read`** — Allows viewing lists and record details.
* **`:update`** — Allows editing existing records.
* **`:delete`** — Allows permanently removing records.
* **`:cancel`** — Allows voiding or canceling financial transactions without deleting the audit trail.

| Module | Permissions |
| --- | --- |
| `administrator` | `administrator:module` |
| `users` | `users:create` `users:read` `users:update` `users:delete` |
| `roles` | `roles:create` `roles:read` `roles:update` `roles:delete` |
| `audit-logs` | `audit-logs:module` |
| `master` | `master:module` |
| `suppliers` | `suppliers:create` `suppliers:read` `suppliers:update` `suppliers:delete` |
| `customers` | `customers:create` `customers:read` `customers:update` `customers:delete` |
| `chart-of-accounts` | `chart-of-accounts:create` `chart-of-accounts:read` `chart-of-accounts:update` `chart-of-accounts:delete` |
| `allocations` | `allocations:create` `allocations:read` `allocations:update` `allocations:delete` |
| `finance` | `finance:module` |
| `payment-orders` | `payment-orders:create` `payment-orders:read` `payment-orders:update` `payment-orders:cancel` `payment-orders:approval` |
| `bank-payments` | `bank-payments:create` `bank-payments:read` `bank-payments:update` `bank-payments:cancel` `bank-payments:approval` |
| `cash-payments` | `cash-payments:create` `cash-payments:read` `cash-payments:update` `cash-payments:cancel` `cash-payments:approval` |
| `bank-report` | `bank-report:read` |
| `cash-report` | `cash-report:read` |
| `accounting` | `accounting:module` |
| `general-ledger` | `general-ledger:read` |

<!--@include: ../../schemas/permissions-schema.md-->