
// Get HTML elements
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionsContainer = document.getElementById("transactions");
const emptyMessage = document.getElementById("empty-message");

const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");
const balanceElement = document.getElementById("balance");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Set today's date by default
dateInput.value = new Date().toISOString().split("T")[0];

// Format currency
function formatCurrency(amount) {
    return "₹" + amount.toFixed(2);
}

// Save transactions in localStorage
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update summary cards
function updateSummary() {
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = income - expenses;

    totalIncome.textContent = formatCurrency(income);
    totalExpenses.textContent = formatCurrency(expenses);
    balanceElement.textContent = formatCurrency(balance);
}

// Display transactions
function displayTransactions() {
    transactionsContainer.innerHTML = "";

    if (transactions.length === 0) {
        transactionsContainer.innerHTML = `
            <p id="empty-message">
                No transactions yet. Add your first transaction!
            </p>
        `;
        return;
    }

    transactions.forEach(item => {
        const transactionItem = document.createElement("div");

        transactionItem.className = "transaction-item";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = item.description;

        const info = document.createElement("p");
        info.textContent =
            `${item.category} | ${item.date}`;

        details.appendChild(title);
        details.appendChild(info);

        const amount = document.createElement("strong");
        amount.className = item.type;

        const sign = item.type === "income" ? "+" : "-";
        amount.textContent = sign + formatCurrency(item.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        transactionItem.appendChild(details);
        transactionItem.appendChild(amount);
        transactionItem.appendChild(deleteButton);

        transactionsContainer.appendChild(transactionItem);
    });
}

// Add new transaction
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Validate inputs
    if (!description || !category || !date ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now().toString(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();
    updateSummary();

    form.reset();

    // Set today's date again
    dateInput.value = new Date().toISOString().split("T")[0];

    alert("Transaction added successfully!");
});

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(
        item => item.id !== id
    );

    saveTransactions();
    displayTransactions();
    updateSummary();
}

// Display saved data when page loads
displayTransactions();
updateSummary();
