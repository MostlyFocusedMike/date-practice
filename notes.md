totalRevenue

- find earliest date
- find latest date
- total up all payments

client balances

- get the total clients from invoices (hash)
- add up the totals from the invoices to get total owed
- add up the totals from the payments against those totals

overdueInvoices

- hash the invoices by id (full object)
- hash the payments (combining when necessary)
- combine the invoices to the payments to get due
- any invoice overdue, calculate the days over
