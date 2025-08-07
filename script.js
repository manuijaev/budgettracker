let transactions = [];

document.getElementById('transactionForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const desc = document.getElementById('description').value;
  const amt = parseFloat(document.getElementById('amount').value);
  if (desc && !isNaN(amt)) {
    transactions.push({ description: desc, amount: amt });
    updateDisplay();
    saveToCookies();
    this.reset();
  }
});

function updateDisplay(filtered = transactions) {
  const tbody = document.querySelector('#transactionTable tbody');
  tbody.innerHTML = '';

  let totalIncome = 0;
  let totalExpense = 0;

  filtered.forEach((t, index) => {
    const row = document.createElement('tr');
    const type = t.amount >= 0 ? 'Income' : 'Expense';
    if (t.amount >= 0) totalIncome += t.amount;
    else totalExpense += Math.abs(t.amount);

    row.innerHTML = `
      <td>${t.description}</td>
      <td>${t.amount}</td>
      <td>${type}</td>
      <td><button onclick="removeTransaction(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById('totalIncome').textContent = totalIncome.toFixed(2);
  document.getElementById('totalExpense').textContent = totalExpense.toFixed(2);
}

function removeTransaction(index) {
  transactions.splice(index, 1);
  updateDisplay();
  saveToCookies();
}

function filterTransactions(type) {
  if (type === 'all') {
    updateDisplay(transactions);
  } else if (type === 'income') {
    const income = transactions.filter(t => t.amount >= 0);
    updateDisplay(income);
  } else if (type === 'expense') {
    const expense = transactions.filter(t => t.amount < 0);
    updateDisplay(expense);
  }
}

function saveToCookies() {
  document.cookie = `transactions=${JSON.stringify(transactions)}; path=/; max-age=604800`;
}

function loadFromCookies() {
  const match = document.cookie.match(/(^| )transactions=([^;]+)/);
  if (match) {
    try {
      transactions = JSON.parse(match[2]);
    } catch (e) {
      transactions = [];
    }
  }
  updateDisplay();
}

window.onload = loadFromCookies;
