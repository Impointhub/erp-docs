---
aside: true
---

# Chart of Accounts

A Chart of Accounts (COA) is a structured list of all accounts used by a company to record financial transactions. It organizes accounts into categories so transactions can be recorded properly and financial reports can be generated automatically.

| Features |
| --- |
| [3.1.1. Create Chart of Account Group](./create-group) |
| [3.1.2. Create Chart of Account](./create) |
| [3.1.3. List Chart of Accounts](./list) |
| [3.1.4. Read Chart of Account](./read) |
| [3.1.5. Update Chart of Account Group](./update-group) |
| [3.1.6. Update Chart of Account](./update) |
| [3.1.7. Delete Chart of Account Group](./delete-group) |
| [3.1.8. Delete Chart of Account](./delete) |
| [3.1.9. Archive Chart of Account](./archive) |
| [3.1.10. Restore Chart of Account](./restore) |

## Grouping

Grouping Chart of Accounts by **`type`** and **`category`** gives your financial reports a clear hierarchy so numbers roll up into the right sections automatically without hardcoding account numbers in report queries.

<script setup>
import Grouping from './grouping.vue'
</script>

<div style="width:100%;overflow: scroll;margin-top:24px;background:white;padding:12px"> 
  <Grouping />
</div>

### 1. Why `type` Separates Main Financial Statements

`type` sets the top-level financial statement and baseline accounting behavior:

- **Balance Sheet groups (`Asset`, `Liability`, `Equity`):** Show what the business owns, what it owes, and what belongs to the owners at a specific point in time.
- **Income Statement groups (`Income`, `Expense`):** Show what the business earns and spends over a selected period.

### 2. Why `category` Organizes Report Sections

Even inside a single `type`, individual accounts serve very different reporting roles. `category` breaks each `type` into logical sub-sections:

#### Assets (`Current Asset`, `Fixed Asset`, `Accumulated Depreciation`)

- **`Current Asset`** shows short-term liquidity and working capital (cash, bank balances, receivables, inventory).
- **`Fixed Asset`** shows long-term operational assets (equipment, vehicles, buildings, machinery).
- **`Accumulated Depreciation`** tracks cumulative wear-and-tear separately so reports can show gross fixed assets, accumulated depreciation, and net book value clearly.

#### Liabilities (`Current Liability`, `Long-Term Liability`)

- **`Current Liability`** highlights near-term obligations due within a year (payables, short-term accruals) so you can check short-term cash pressure.
- **`Long-Term Liability`** separates multi-year financing and loans from day-to-day obligations.

#### Equity (`Owner Equity`, `Dividend`, `Retained Earning`, `Net Income`)

- **`Owner Equity`** tracks capital contributed by owners or shareholders.
- **`Dividend`** tracks profit distributions paid out to owners or shareholders.
- **`Retained Earning`** holds accumulated earnings carried forward from prior periods.
- **`Net Income`** isolates current-period profit or loss before closing entries move it into retained earnings.

#### Income (`Operating Income`, `Non-Operating Income`)

- **`Operating Income`** isolates earnings from core business operations so you can see whether the main business model is profitable.
- **`Non-Operating Income`** separates secondary or incidental gains (interest, asset sale gains, foreign exchange gains) so one-off items do not distort core operating performance.

#### Expenses (`Cost of Sales`, `Factory Overhead Cost`, `Operating Expense`, `Non-Operating Expense`)

- **`Cost of Sales`** captures direct costs tied to selling goods or delivering services so you can calculate gross profit.
- **`Factory Overhead Cost`** isolates indirect production and plant costs for manufacturing or processing visibility.
- **`Operating Expense`** groups ongoing administrative, office, and operational costs to show operating profit.
- **`Non-Operating Expense`** separates non-core costs (interest expense, penalties, asset sale losses) below operating profit.

---

Below are the available `coa_type` and `coa_category` options used to classify accounts:

| Coa&nbsp;Type | Coa&nbsp;Category | Description |
| --- | --- | --- |
| Asset | Current Asset | Short-term assets expected to be converted into cash or used within one year (cash, receivables, inventory, prepaid expenses). |
| Asset | Fixed Asset | Long-term tangible assets used in operations (equipment, vehicles, buildings). |
| Asset | Accumulated Depreciation | Contra-asset account that reduces the book value of fixed assets over time. |
| Liability | Current Liability | Short-term obligations due within one year (accounts payable, accrued expenses, short-term loans). |
| Liability | Long-Term Liability | Obligations due after one year (bank loans, long-term financing). |
| Equity | Owner Equity | Capital invested by the owner or shareholders. |
| Equity | Dividend | Distribution of profits to the owner or shareholders. |
| Equity | Retained Earning | Accumulated profits retained in the business from previous periods. |
| Equity | Net Income | Current period profit or loss before closing to retained earnings. |
| Income | Operating Income | Revenue generated from the company’s primary business activities. |
| Income | Non-Operating Income | Income not directly related to core operations (interest income, asset sale gain, forex gain). |
| Expense | Cost of Sales | Direct costs incurred to produce goods or deliver services. |
| Expense | Factory Overhead Cost | Indirect production-related costs supporting manufacturing activities. |
| Expense | Operating Expense | Administrative and operational costs required to run the business. |
| Expense | Non-Operating Expense | Expenses not related to core business operations (interest expense, penalties, asset sale loss). |

## Hierarchy

The Chart of Accounts uses a fixed top structure for financial reporting and a flexible lower structure for user-defined accounts.

### Level 0: COA Type (Main Classification)

Level 0 groups accounts into five main classifications:

- `Asset`
- `Liability`
- `Equity`
- `Income`
- `Expense`

Users do not create or delete Level 0 groups. These levels separate Balance Sheet accounts (`Asset`, `Liability`, `Equity`) from Profit and Loss accounts (`Income`, `Expense`).

### Level 1: COA Category (Report Section)

Level 1 groups accounts into standard reporting sections inside each COA Type:

- Under `Asset`: `Current Asset`, `Fixed Asset`, `Accumulated Depreciation`
- Under `Liability`: `Current Liability`, `Long-Term Liability`
- Under `Equity`: `Owner Equity`, `Dividend`, `Retained Earning`, `Net Income`
- Under `Income`: `Operating Income`, `Non-Operating Income`
- Under `Expense`: `Cost of Sales`, `Factory Overhead Cost`, `Operating Expense`, `Non-Operating Expense`

Level 1 keeps financial statement sections consistent even when users add new accounts later.

### Level 2 and Deeper: User-Defined Accounts

Level 2 and deeper levels contain accounts created by users and linked through `parent_id`:

- Set `is_group: true` when an account acts as a sub-group or header node that holds child accounts.
- Set `is_group: false` when an account is a detail account where journal entries, payments, purchases, and sales post transactions.

### Posting and Reporting Rules

- Transactions only post to accounts where `is_group` is `false`.
- Level 0 and Level 1 act as structural grouping levels for tree display and financial report totals.
- Any account at Level 2 or deeper can have child accounts if `is_group` is `true`, or act as a final posting account if `is_group` is `false`.

### Example 1. (Default)

<pre style="font-family: var(--vp-font-family-mono); font-size: 14px; line-height: 1.6; overflow-x: auto;">
<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Asset (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Current Asset (Level 1: Category)</mark>
│   ├── 10101 - Cash
│   ├── 10199 - Cash Bank Transfer
│   ├── 10201 - Bank
│   ├── 10301 - Supplies
│   ├── 10401 - Raw Material Inventory
│   ├── 10402 - Indirect Material Inventory
│   ├── 10403 - Work in Process Inventory
│   ├── 10404 - Finished Goods Inventory
│   ├── 10405 - Inventory in Distribution
│   ├── 10501 - Notes Receivable
│   ├── 10502 - Accounts Receivable
│   ├── 10503 - Accounts Receivable – Management
│   ├── 10504 - Accounts Receivable – Employee
│   ├── 10599 - Other Accounts Receivable
│   ├── 10601 - Purchase Down Payment
│   ├── 10602 - Expedition Down Payment
│   ├── 10701 - Income Tax Receivable
│   ├── 10801 - Marketable Securities
│   ├── 10901 - Prepaid Advertising
│   ├── 10902 - Prepaid Rent
│   └── 10903 - Prepaid Insurance
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Fixed Asset (Level 1: Category)</mark>
│   ├── 11101 - Land
│   ├── 11201 - Factory Building
│   ├── 11301 - Office Building
│   ├── 11401 - Machine
│   ├── 11501 - Equipment
│   ├── 11601 - Factory Vehicle
│   ├── 11701 - Office Vehicle
│   └── 11801 - Intangible Fixed Assets
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Accumulated Depreciation (Level 1: Category)</mark>
    ├── 11202 - Accumulated Depreciation of Factory Building
    ├── 11302 - Accumulated Depreciation of Office Building
    ├── 11402 - Accumulated Depreciation of Machine
    ├── 11502 - Accumulated Depreciation of Equipment
    ├── 11602 - Accumulated Depreciation of Factory Vehicle
    ├── 11702 - Accumulated Depreciation of Office Vehicle
    └── 11802 - Accumulated Amortization of Intangible Fixed Assets

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Liability (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Current Liability (Level 1: Category)</mark>
│   ├── 20101 - Notes Payable
│   ├── 20201 - Accounts Payable
│   ├── 20301 - Sales Down Payment
│   ├── 20401 - Income Tax Payable
│   ├── 20501 - Accounts Payable – Expedition
│   ├── 20502 - Salary Payable
│   ├── 20602 - Interest Payable
│   ├── 20701 - Other Current Payables
│   └── 21101 - Bank Payable
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Long-Term Liability (Level 1: Category)</mark>
    ├── 21201 - Mortgage Payable
    ├── 21301 - Bonds Payable
    └── 21401 - Other Long-Term Payables

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Equity (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Owner Equity (Level 1: Category)</mark>
│   └── 30101 - Stock Capital
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Dividend (Level 1: Category)</mark>
│   └── 30102 - Dividend
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Retained Earning (Level 1: Category)</mark>
│   └── 30103 - Retained Earnings
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Net Income (Level 1: Category)</mark>
    ├── 30111 - Net Income for the Month
    └── 30112 - Net Income for the Year

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Income (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Operating Income (Level 1: Category)</mark>
│   ├── 40101 - Sales
│   ├── 40102 - Sales Return
│   └── 40103 - Sales Discount
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Non-Operating Income (Level 1: Category)</mark>
    ├── 41101 - Interest Income
    ├── 41102 - Exchange Rate Gain/Loss
    └── 41199 - Other Income

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Expense (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Cost of Sales (Level 1: Category)</mark>
│   └── 50101 - Cost of Sales
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Operating Expense (Level 1: Category)</mark>
│   ├── 50111 - Delivery Expense
│   ├── 50112 - Inventory Difference Expense
│   ├── 50113 - Salary Expense
│   ├── 50114 - Office Electricity Expense
│   ├── 50115 - Office Water Expense
│   ├── 50116 - Office Catering Expense
│   ├── 50117 - Office Maintenance Expense
│   ├── 50118 - Office Building Depreciation Expense
│   ├── 50119 - Equipment Depreciation Expense
│   ├── 50120 - Office Vehicle Depreciation Expense
│   ├── 50121 - Amortization Expense
│   ├── 50122 - Supplies Expense
│   ├── 50123 - Rent Expense
│   ├── 50124 - Insurance Expense
│   ├── 50125 - Telephone Expense
│   ├── 50126 - Internet Expense
│   ├── 50127 - Consultant Service Expense
│   ├── 50128 - Bank Administration Expense
│   ├── 50129 - Interest Expense
│   ├── 50130 - Tax Expense
│   ├── 50131 - Other Expense
│   ├── 50132 - Accommodation Expense
│   └── 50133 - Office Gasoline Expense
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Non-Operating Expense (Level 1: Category)</mark>
│   ├── 50201 - Entertainment Expense
│   ├── 50202 - Advertising Expense
│   └── 50203 - Sales Commission Expense
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Factory Overhead Cost (Level 1: Category)</mark>
    ├── 50301 - Factory Labor Wage Expense
    ├── 50302 - Factory Gasoline Expense
    ├── 50303 - Factory Electricity Expense
    ├── 50304 - Factory Water Expense
    ├── 50305 - Factory Catering Expense
    ├── 50306 - Factory Maintenance Expense
    ├── 50307 - Factory Building Depreciation Expense
    ├── 50308 - Factory Machine Depreciation Expense
    └── 50309 - Factory Vehicle Depreciation Expense
</pre>

### Example 2. (User Defined Group)

<pre style="font-family: var(--vp-font-family-mono); font-size: 14px; line-height: 1.6; overflow-x: auto;">
<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Asset (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Current Asset (Level 1: Category)</mark>
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Cash &amp; Bank (Level 2: User Defined Group)</mark>
│   │   ├── 10101 - Cash
│   │   ├── 10199 - Cash Bank Transfer
│   │   └── 10201 - Bank
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Supplies &amp; Inventory (Level 2: User Defined Group)</mark>
│   │   ├── 10301 - Supplies
│   │   ├── 10401 - Raw Material Inventory
│   │   ├── 10402 - Indirect Material Inventory
│   │   ├── 10403 - Work in Process Inventory
│   │   ├── 10404 - Finished Goods Inventory
│   │   └── 10405 - Inventory in Distribution
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Receivables (Level 2: User Defined Group)</mark>
│   │   ├── 10501 - Notes Receivable
│   │   ├── 10502 - Accounts Receivable
│   │   ├── 10503 - Accounts Receivable – Management
│   │   ├── 10504 - Accounts Receivable – Employee
│   │   ├── 10599 - Other Accounts Receivable
│   │   └── 10701 - Income Tax Receivable
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Down Payments &amp; Prepaids (Level 2: User Defined Group)</mark>
│       ├── 10601 - Purchase Down Payment
│       ├── 10602 - Expedition Down Payment
│       ├── 10801 - Marketable Securities
│       ├── 10901 - Prepaid Advertising
│       ├── 10902 - Prepaid Rent
│       └── 10903 - Prepaid Insurance
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Fixed Asset (Level 1: Category)</mark>
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Real Estate &amp; Buildings (Level 2: User Defined Group)</mark>
│   │   ├── 11101 - Land
│   │   ├── 11201 - Factory Building
│   │   └── 11301 - Office Building
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Machinery &amp; Equipment (Level 2: User Defined Group)</mark>
│   │   ├── 11401 - Machine
│   │   ├── 11501 - Equipment
│   │   └── 11801 - Intangible Fixed Assets
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Vehicles (Level 2: User Defined Group)</mark>
│       ├── 11601 - Factory Vehicle
│       └── 11701 - Office Vehicle
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Accumulated Depreciation (Level 1: Category)</mark>
    ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Building &amp; Intangible Depreciation (Level 2: User Defined Group)</mark>
    │   ├── 11202 - Accumulated Depreciation of Factory Building
    │   ├── 11302 - Accumulated Depreciation of Office Building
    │   └── 11802 - Accumulated Amortization of Intangible Fixed Assets
    └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Machinery &amp; Vehicle Depreciation (Level 2: User Defined Group)</mark>
        ├── 11402 - Accumulated Depreciation of Machine
        ├── 11502 - Accumulated Depreciation of Equipment
        ├── 11602 - Accumulated Depreciation of Factory Vehicle
        └── 11702 - Accumulated Depreciation of Office Vehicle

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Liability (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Current Liability (Level 1: Category)</mark>
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Trade &amp; Operational Payables (Level 2: User Defined Group)</mark>
│   │   ├── 20101 - Notes Payable
│   │   ├── 20201 - Accounts Payable
│   │   ├── 20501 - Accounts Payable – Expedition
│   │   └── 20701 - Other Current Payables
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Customer Deposits, Taxes &amp; Accruals (Level 2: User Defined Group)</mark>
│       ├── 20301 - Sales Down Payment
│       ├── 20401 - Income Tax Payable
│       ├── 20502 - Salary Payable
│       ├── 20602 - Interest Payable
│       └── 21101 - Bank Payable
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Long-Term Liability (Level 1: Category)</mark>
    └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Loans &amp; Financing (Level 2: User Defined Group)</mark>
        ├── 21201 - Mortgage Payable
        ├── 21301 - Bonds Payable
        └── 21401 - Other Long-Term Payables

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Equity (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Owner Equity (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Capital (Level 2: User Defined Group)</mark>
│       └── 30101 - Stock Capital
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Dividend (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Profit Distribution (Level 2: User Defined Group)</mark>
│       └── 30102 - Dividend
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Retained Earning (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Accumulated Earnings (Level 2: User Defined Group)</mark>
│       └── 30103 - Retained Earnings
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Net Income (Level 1: Category)</mark>
    └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Period Earnings (Level 2: User Defined Group)</mark>
        ├── 30111 - Net Income for the Month
        └── 30112 - Net Income for the Year

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Income (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Operating Income (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Core Sales &amp; Adjustments (Level 2: User Defined Group)</mark>
│       ├── 40101 - Sales
│       ├── 40102 - Sales Return
│       └── 40103 - Sales Discount
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Non-Operating Income (Level 1: Category)</mark>
    └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Secondary Income (Level 2: User Defined Group)</mark>
        ├── 41101 - Interest Income
        ├── 41102 - Exchange Rate Gain/Loss
        └── 41199 - Other Income

<mark style="background: rgba(59, 130, 246, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Expense (Level 0: Type)</mark>
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Cost of Sales (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Direct Cost (Level 2: User Defined Group)</mark>
│       └── 50101 - Cost of Sales
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Operating Expense (Level 1: Category)</mark>
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Personnel &amp; Office Operations (Level 2: User Defined Group)</mark>
│   │   ├── 50113 - Salary Expense
│   │   ├── 50114 - Office Electricity Expense
│   │   ├── 50115 - Office Water Expense
│   │   ├── 50116 - Office Catering Expense
│   │   ├── 50117 - Office Maintenance Expense
│   │   ├── 50122 - Supplies Expense
│   │   ├── 50123 - Rent Expense
│   │   ├── 50124 - Insurance Expense
│   │   ├── 50125 - Telephone Expense
│   │   ├── 50126 - Internet Expense
│   │   ├── 50127 - Consultant Service Expense
│   │   ├── 50132 - Accommodation Expense
│   │   └── 50133 - Office Gasoline Expense
│   ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Logistics, Finance &amp; Tax (Level 2: User Defined Group)</mark>
│   │   ├── 50111 - Delivery Expense
│   │   ├── 50112 - Inventory Difference Expense
│   │   ├── 50128 - Bank Administration Expense
│   │   ├── 50129 - Interest Expense
│   │   ├── 50130 - Tax Expense
│   │   └── 50131 - Other Expense
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Office Depreciation &amp; Amortization (Level 2: User Defined Group)</mark>
│       ├── 50118 - Office Building Depreciation Expense
│       ├── 50119 - Equipment Depreciation Expense
│       ├── 50120 - Office Vehicle Depreciation Expense
│       └── 50121 - Amortization Expense
├── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Non-Operating Expense (Level 1: Category)</mark>
│   └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Commercial &amp; Non-Core Expenses (Level 2: User Defined Group)</mark>
│       ├── 50201 - Entertainment Expense
│       ├── 50202 - Advertising Expense
│       └── 50203 - Sales Commission Expense
└── <mark style="background: rgba(16, 185, 129, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Factory Overhead Cost (Level 1: Category)</mark>
    ├── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Factory Labor &amp; Utilities (Level 2: User Defined Group)</mark>
    │   ├── 50301 - Factory Labor Wage Expense
    │   ├── 50302 - Factory Gasoline Expense
    │   ├── 50303 - Factory Electricity Expense
    │   ├── 50304 - Factory Water Expense
    │   └── 50305 - Factory Catering Expense
    └── <mark style="background: rgba(234, 179, 8, 0.25); color: inherit; padding: 1px 4px; border-radius: 3px;">Factory Maintenance &amp; Depreciation (Level 2: User Defined Group)</mark>
        ├── 50306 - Factory Maintenance Expense
        ├── 50307 - Factory Building Depreciation Expense
        ├── 50308 - Factory Machine Depreciation Expense
        └── 50309 - Factory Vehicle Depreciation Expense
</pre>

## Account Role

`account_role` is an optional classification field on `chart_of_accounts` that defines an account's role without hardcoding account codes, names, or IDs in application code.

While `type` and `category` govern financial statement grouping, `account_role` allows modules, UI selectors, and domain validation rules to dynamically discover eligible accounts as users create new accounts in the Chart of Accounts.

### Example

In Bank Payments Module, `account_role` is used when loading selectable bank accounts for the `bank_account_id` field.

### `account_role` Values

| `account_role` | Description | Consumers |
| :--- | :--- | :--- |
| `cash` | Cash accounts used to disburse or receive cash funds. | `cash_payments` |
| `bank` | Bank accounts used to disburse or receive bank funds. | `bank_payments` |

## Subledger

A Subledger is a detailed accounting record that supports and explains the balance of a General Ledger account.

For example, suppose your company has an Accounts Receivable account with a balance of Rp100 million.

The GL only shows the total:

| General Ledger Account | Balance |
|---|---:|
| Accounts Receivable | Rp100,000,000 |

The Accounts Receivable subledger provides the breakdown:

| Customer | Outstanding Balance |
|---|---:|
| Customer A | Rp40,000,000 |
| Customer B | Rp35,000,000 |
| Customer C | Rp25,000,000 |
| **Total** | **Rp100,000,000** |

### Subledger Account

| Subledger | Related General Ledger Account |
|---|---|
| Customer | Accounts Receivable |
| Supplier | Accounts Payable |
| Inventory | Inventory |
| Fixed Asset | Fixed Assets |
| Employee | Employee Advances / Payables |

Think of Subledger as a **detailed breakdown of financial balances**.

<!--@include: ../../schemas/chart-of-accounts-schema.md-->