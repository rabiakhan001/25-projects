const form = document.getElementById("transactionForm");
const list = document.getElementById("transactionList");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

let transactions = [];

// Chart setup
const ctx = document.getElementById("expenseChart");
let chart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Income", "Expense"],
        datasets: [{
            data: [0, 0],
            backgroundColor: ["#198754", "#dc3545"]
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

// Add transaction
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;

    transactions.push({
        id: Date.now(),
        title,
        amount,
        date,
        category
    });

    updateUI();
    form.reset();
});

// Update UI
function updateUI() {
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(tx => {
        if (tx.category === "Income") {
            income += tx.amount;
        } else {
            expense += tx.amount;
        }

        const li = document.createElement("li");
        li.className = "list-group-item";

        li.innerHTML = `
            <div>
                <strong>${tx.title}</strong><br>
                <small class="text-muted">${tx.category} • ${tx.date}</small>
            </div>
            <div class="text-end">
                <div class="${tx.category === "Income" ? "amount-income" : "amount-expense"}">
                    Rs. ${tx.amount}
                </div>
                <button class="btn btn-sm btn-outline-danger mt-1" onclick="deleteTransaction(${tx.id})">
                    🗑
                </button>
            </div>
        `;

        list.appendChild(li);
    });

    incomeEl.textContent = income;
    expenseEl.textContent = expense;
    balanceEl.textContent = income - expense;

    chart.data.datasets[0].data = [income, expense];
    chart.update();
}

// Delete
function deleteTransaction(id) {
    transactions = transactions.filter(tx => tx.id !== id);
    updateUI();
}
