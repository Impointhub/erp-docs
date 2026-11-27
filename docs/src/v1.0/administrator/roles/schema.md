# Schema

## Database

Collection Name: `roles`

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectID | Unique identifier for the roles. |
| `name` | String |  |
| `permissions` | String |  |
| `created_at` | String | Date and time when the role was created. |

`Permissions`

Selection Catalog / Template: When an administrator creates or edits a role in the UI, the app reads from the permissions catalog to display available permission checkboxes/options, descriptions, and groupings. Once saved, the selected permission strings are stored directly on the role document.