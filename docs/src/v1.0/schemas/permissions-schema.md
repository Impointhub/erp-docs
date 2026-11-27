## Schema

Collection Name: `permissions`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the permissions. |
| `name` | String | Unique permission key/identifier (e.g., suppliers:create, suppliers:read) |

When the user creates or edits a role in the UI, the app reads from the permissions catalog to display available permission checkboxes/options. Once saved, the selected permission strings are stored directly on the role document.

## Why Audit & Ownership Fields Are Omitted

- **System-managed capability list:** Available permissions correspond to application features and authorization checks defined by the system/codebase, rather than records created or maintained by standard business users during daily operations.
- **No end-user record ownership:** Unlike business transactions or role definitions, catalog entries do not represent user-owned data that requires creator or modifier attribution (`created_by_id` / `updated_by_id`).
- **Auditability is tracked on roles:** Changes to granted access occur on the roles collection (permissions: string[]) and through system audit logging rather than mutating the permissions catalog template itself.

## Naming Rules

- Format: Use` <module>:<action>` (for example, invoices:create or users:read).
- Module (Left): Use plural module/resource nouns in snake_case, such as `invoices`, `payment_orders`, and `users`.
- Action (Right): Use standard operation names such as `create`, `read`, `update`, and `delete`.