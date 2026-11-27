### 2.2. Roles

Based Access Control (RBAC) governs what users can see and do within the application. By grouping granular permissions into `Roles` and assigning those roles to `Users`, administrators can enforce the principle of least privilege across different departments.

#### 2.2.1. Create Role

| 2.2.1.S Success Scenarios |
| ---- |
| [2.2.1.S1. Create role succeeds.](./create/s1) |

| 2.2.1.F Failed Scenarios |
| ---- |
| [2.2.1.F1. Create role fails when the user is not authenticated.](./create/f1) |
| [2.2.1.F2. Create role fails when the user does not have required permission.](./create/f2) |
| [2.2.1.F3. Create role fails when required fields are missing.](./create/f3) |
| [2.2.1.F4. Create role fails when unique fields already exist.](./create/f4) |

#### 2.2.2. List Roles

| 2.2.2.S Success Scenarios |
| ---- |
| [2.2.2.S1. List roles succeeds.](./list/s1) |

| 2.2.2.F Failed Scenarios |
| ---- |
| [2.2.2.F1. List roles fails when the user is not authenticated.](./list/f1) |
| [2.2.2.F2. List roles fails when the user does not have required permission.](./list/f2) |

#### 2.2.3. Read Role

| 2.2.3.S Success Scenarios |
| ---- |
| [2.2.3.S1. Read role succeeds.](./read/s1) |

| 2.2.3.F Failed Scenarios |
| ---- |
| [2.2.3.F1. Read role fails when the user is not authenticated.](./read/f1) |
| [2.2.3.F2. Read role fails when the user does not have required permission.](./read/f2) |

#### 2.2.4. Update Role

| 2.2.4.S Success Scenarios |
| ---- |
| [2.2.4.S1. Update role succeeds.](./update/s1) |

| 2.2.4.F Failed Scenarios |
| ---- |
| [2.2.4.F1. Update role fails when the user is not authenticated.](./update/f1) |
| [2.2.4.F2. Update role fails when the user does not have required permission.](./update/f2) |
| [2.2.4.F3. Update role fails when required fields are missing.](./update/f3) |
| [2.2.4.F4. Update role fails when unique fields already exist.](./update/f4) |

#### 2.2.5. Delete Role

| 2.2.5.S Success Scenarios |
| ---- |
| [2.2.5.S1. Delete role succeeds.](./delete/s1) |

| 2.2.5.F Failed Scenarios |
| ---- |
| [2.2.5.F1. Delete role fails when the user is not authenticated.](./delete/f1) |
| [2.2.5.F2. Delete role fails when the user does not have required permission.](./delete/f2) |

#### 2.2.6. Archive Role

| 2.2.6.S Success Scenarios |
| ---- |
| [2.2.6.S1. Archive role succeeds.](./archive/s1) |

| 2.2.6.F Failed Scenarios |
| ---- |
| [2.2.6.F1. Archive role fails when the user is not authenticated.](./archive/f1) |
| [2.2.6.F2. Archive role fails when the user does not have required permission.](./archive/f2) |

#### 2.2.7. Restore Role

| 2.2.7.S Success Scenarios |
| ---- |
| [2.2.7.S1. Restore role succeeds.](./restore/s1) |

| 2.2.7.F Failed Scenarios |
| ---- |
| [2.2.7.F1. Restore role fails when the user is not authenticated.](./restore/f1) |
| [2.2.7.F2. Restore role fails when the user does not have required permission.](./restore/f2) |