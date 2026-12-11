# Audit Logs Module

The **Audit Logs** module records who did what, when, and which data changed. It is read-only: users can search, filter and inspect logs, but cannot create, edit or delete them.

## Pages

| Page | Location | Purpose |
| --- | --- | --- |
| [List](./list) | `/administrator/audit-logs` | One row per operation, with search, filters, sorting and table settings |
| [Read](./read) | `/administrator/audit-logs/:operationId` | Operation summary and before/after values of every changed record |

## Source

Scenarios and mockups follow `src/pages/administrator` of [point-hub/papp-starter](https://github.com/point-hub/papp-starter/tree/main/src/pages/administrator) at commit `bf4dc7e`. Mockups were captured from that frontend running with **sample data** and a simulated API, so names, IDs, dates, logo, avatar and some menu icons are placeholders.
