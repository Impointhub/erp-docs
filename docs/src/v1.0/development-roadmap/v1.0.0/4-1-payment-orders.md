### 4.1. Payment Orders

Payment orders represent formal instructions to disburse funds to a supplier, vendor, or payee to settle approved invoices, purchase orders, or financial obligations. 

Centralizing payment orders ensures authorization controls, accurate ledger reconciliation, and clear cash-outflow tracking.

#### 4.1.1. Create Payment Order

| 4.1.1.S Success Scenarios |
| ---- |
| [4.1.1.S1. Create payment order succeeds.](./create/s1) |

| 4.1.1.F Failed Scenarios |
| ---- |
| [4.1.1.F1. Create payment order fails when the user is not authenticated.](./create/f1) |
| [4.1.1.F2. Create payment order fails when the user does not have required permission.](./create/f2) |
| [4.1.1.F3. Create payment order fails when required fields are missing.](./create/f3) |
| [4.1.1.F4. Create payment order fails when unique fields already exist.](./create/f4) |

#### 4.1.2. List Payment Orders

| 4.1.2.S Success Scenarios |
| ---- |
| [4.1.2.S1. List payment orders succeeds.](./list/s1) |

| 4.1.2.F Failed Scenarios |
| ---- |
| [4.1.2.F1. List payment orders fails when the user is not authenticated.](./list/f1) |
| [4.1.2.F2. List payment orders fails when the user does not have required permission.](./list/f2) |

#### 4.1.3. Read Payment Order

| 4.1.3.S Success Scenarios |
| ---- |
| [4.1.3.S1. Read payment order succeeds.](./read/s1) |

| 4.1.3.F Failed Scenarios |
| ---- |
| [4.1.3.F1. Read payment order fails when the user is not authenticated.](./read/f1) |
| [4.1.3.F2. Read payment order fails when the user does not have required permission.](./read/f2) |

#### 4.1.4. Update Payment Order

| 4.1.4.S Success Scenarios |
| ---- |
| [4.1.4.S1. Update payment order succeeds.](./update/s1) |

| 4.1.4.F Failed Scenarios |
| ---- |
| [4.1.4.F1. Update payment order fails when the user is not authenticated.](./update/f1) |
| [4.1.4.F2. Update payment order fails when the user does not have required permission.](./update/f2) |
| [4.1.4.F3. Update payment order fails when required fields are missing.](./update/f3) |
| [4.1.4.F4. Update payment order fails when unique fields already exist.](./update/f4) |

#### 4.1.5. Cancel Payment Order

| 4.1.5.S Success Scenarios |
| ---- |
| [4.1.5.S1. Cancel payment order succeeds.](./delete/s1) |

| 4.1.5.F Failed Scenarios |
| ---- |
| [4.1.5.F1. Cancel payment order fails when the user is not authenticated.](./delete/f1) |
| [4.1.5.F2. Cancel payment order fails when the user does not have required permission.](./delete/f2) |

#### 4.1.6. Approve Payment Order Submission

| 4.1.6.S Success Scenarios |
| ---- |
| [4.1.6.S1. Approve payment order submission succeeds.](./archive/s1) |

| 4.1.6.F Failed Scenarios |
| ---- |
| [4.1.6.F1. Approve payment order submission fails when the user is not authenticated.](./archive/f1) |
| [4.1.6.F2. Approve payment order submission fails when the user does not have required permission.](./archive/f2) |

#### 4.1.7. Reject Payment Order Submission

| 4.1.7.S Success Scenarios |
| ---- |
| [4.1.7.S1. Reject payment order submission succeeds.](./restore/s1) |

| 4.1.7.F Failed Scenarios |
| ---- |
| [4.1.7.F1. Reject payment order submission fails when the user is not authenticated.](./restore/f1) |
| [4.1.7.F2. Reject payment order submission fails when the user does not have required permission.](./restore/f2) |

#### 4.1.8. Approve Payment Order Revision

| 4.1.8.S Success Scenarios |
| ---- |
| [4.1.8.S1. Approve payment order revision succeeds.](./archive/s1) |

| 4.1.8.F Failed Scenarios |
| ---- |
| [4.1.8.F1. Approve payment order revision fails when the user is not authenticated.](./archive/f1) |
| [4.1.8.F2. Approve payment order revision fails when the user does not have required permission.](./archive/f2) |

#### 4.1.9. Reject Payment Order Revision

| 4.1.9.S Success Scenarios |
| ---- |
| [4.1.9.S1. Reject payment order revision succeeds.](./restore/s1) |

| 4.1.9.F Failed Scenarios |
| ---- |
| [4.1.9.F1. Reject payment order revision fails when the user is not authenticated.](./restore/f1) |
| [4.1.9.F2. Reject payment order revision fails when the user does not have required permission.](./restore/f2) |