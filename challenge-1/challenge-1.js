import { invoices, payments } from "./invoices-payments.js";

const today = '2025-01-01';

// googled
function daysFrom(date1, date2) {
  // Convert date strings or objects to Date objects
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  // Convert to UTC timestamps at the start of the day to ignore time of day and DST
  const date1_utc = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const date2_utc = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());

  // Calculate the difference in milliseconds
  const differenceInMs = Math.abs(date2_utc - date1_utc);

  // Convert milliseconds to days (1000ms * 60s * 60m * 24h)
  const msPerDay = 1000 * 60 * 60 * 24;

  // Return the number of days
  return Math.floor(differenceInMs / msPerDay);
}

const formatDate = (dateObj) => {
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  return `${year}-${month.toString().padStart(2, 0)}-${day.toString().padStart(2, 0)}`
}

const handleTotalRevenue = (payments = []) => {
  let startDate = new Date(2030, 0, 0);
  let endDate = new Date(0);
  let totalAmount = 0;

  payments.forEach(({ amount, paymentDate }) => {
    totalAmount += amount
    if (new Date(paymentDate) < startDate) startDate = new Date(paymentDate);
    if (new Date(paymentDate) > endDate) endDate = new Date(paymentDate);
  })

  return {
    amount: totalAmount,
    startDate: formatDate(startDate),
    endDate: formatDate(endDate)
  }
}

const handleClients = (invoices = [], payments = []) => {
  const paymentsHash = payments.reduce((hash, payment) => {
    hash[payment.invoiceId] = (hash[payment.invoiceId] || 0) + payment.amount
    return hash
  }, {})


  const clientHash = invoices.reduce((hash, invoice) => {
    if (!hash[invoice.clientName]) {
      hash[invoice.clientName] = 0
    }

    hash[invoice.clientName] += invoice.amount - (paymentsHash[invoice.id] || 0)

    return hash;
  }, {})

  return clientHash;
}

const handleOverdue = (invoices = [], payments = []) => {
  const paymentsHash = payments.reduce((hash, payment) => {
    hash[payment.invoiceId] = (hash[payment.invoiceId] || 0) + payment.amount
    return hash
  }, {})

  const res = invoices.map(({ id, clientName, amount, dueDate }) => {
    let amountDue = amount - (paymentsHash[id] || 0)
    const daysOverdue = daysFrom(dueDate, today);
    if (amountDue <= 0 || daysOverdue < 30) return null

    return {
      invoiceId: id,
      clientName,
      daysOverdue,
      amountDue
    }
  }).filter(Boolean);

  return res
}

const handlePayments = (invoices = [], payments = []) => {
  const totalRevenue = handleTotalRevenue(payments);

  const clientBalances = handleClients(invoices, payments);
  const overdueInvoices = handleOverdue(invoices, payments)

  return {
    clientBalances,
    totalRevenue,
    overdueInvoices
  }
}

// handlePayments(invoices, payments)
console.log(handlePayments(invoices, payments));
