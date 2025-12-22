# Small Business Invoice Tracker

You're building a system for a small consulting business that needs to track their invoices and payments.

## The Problem

Write a Node.js program that processes a list of invoices and payments, then generates a report showing:

1. Outstanding balance for each client
1. Overdue invoices (invoices unpaid 30+ days after their due date)
1. Total revenue collected in a given date range

Input Format
You'll receive two arrays:

```js
[
  {
    id: "INV-001",
    clientName: "Acme Corp",
    amount: 1500.00,
    issueDate: "2024-10-01",
    dueDate: "2024-10-31"
  },
  // ... more invoices
]

[
  {
    invoiceId: "INV-001",
    amount: 1500.00,
    paymentDate: "2024-11-15"
  },
  // ... more payments
]
```

## Requirements

1. Handle partial payments (a payment might not cover the full invoice amount)
1. Multiple payments can be made against a single invoice
1. Calculate overdue status based on today's date vs the due date
1. Handle edge cases (invalid dates, negative amounts, missing data, payments exceeding invoice amounts, etc.)

return this

```js
{
  clientBalances: {
    "Acme Corp": 0,
    "TechStart Inc": 2500.00,
    //...
  },
  overdueInvoices: [
    {
      invoiceId: "INV-003",
      clientName: "...",
      daysOverdue: 45,
      amountDue: 1200
    }
  ],
  totalRevenue: {
    amount: 15000.00,
    startDate: "2024-11-01",
    endDate: "2024-11-30"
  },
}
```
