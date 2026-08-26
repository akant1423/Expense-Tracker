// ================================
// EXPENSE TRACKER
// ================================


// Get HTML elements

const expenseForm =
    document.getElementById("expenseForm");

const expenseList =
    document.getElementById("expenseList");

const totalAmount =
    document.getElementById("totalAmount");

const transactionCount =
    document.getElementById("transactionCount");

const highestExpense =
    document.getElementById("highestExpense");

const categorySummary =
    document.getElementById("categorySummary");


// ================================
// LOAD SAVED EXPENSES
// ================================

let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];


// ================================
// SET TODAY'S DATE
// ================================

document.getElementById("date").valueAsDate =
    new Date();


// ================================
// ADD EXPENSE
// ================================

expenseForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "expenseName"
            ).value.trim();


        const amount =
            Number(
                document.getElementById(
                    "amount"
                ).value
            );


        const category =
            document.getElementById(
                "category"
            ).value;


        const date =
            document.getElementById(
                "date"
            ).value;


        // Create expense object

        const expense = {

            id: Date.now(),

            name: name,

            amount: amount,

            category: category,

            date: date

        };


        // Add to array

        expenses.push(expense);


        // Save to browser

        saveExpenses();


        // Update screen

        renderExpenses();


        // Reset form

        expenseForm.reset();


        // Set date again

        document.getElementById(
            "date"
        ).valueAsDate = new Date();

    }
);


// ================================
// SAVE EXPENSES
// ================================

function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}


// ================================
// DELETE EXPENSE
// ================================

function deleteExpense(id) {

    expenses = expenses.filter(
        function (expense) {

            return expense.id !== id;

        }
    );


    saveExpenses();

    renderExpenses();

}


// ================================
// FORMAT MONEY
// ================================

function formatMoney(amount) {

    return "₹" +
        amount.toLocaleString(
            "en-IN"
        );

}


// ================================
// FORMAT DATE
// ================================

function formatDate(date) {

    const dateObject =
        new Date(date);

    return dateObject.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// ================================
// CATEGORY ICON
// ================================

function getCategoryIcon(category) {

    const icons = {

        Food: "F",

        Travel: "T",

        Shopping: "S",

        Education: "E",

        Entertainment: "E",

        Other: "O"

    };


    return icons[category] || "O";

}


// ================================
// DISPLAY EXPENSES
// ================================

function renderExpenses() {


    // Clear list

    expenseList.innerHTML = "";


    // Empty state

    if (expenses.length === 0) {

        expenseList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    ₹
                </div>

                <h3>
                    No expenses yet
                </h3>

                <p>
                    Add your first expense to get started.
                </p>

            </div>

        `;

        updateSummary();

        updateCategorySummary();

        return;
    }


    // Sort newest first

    const sortedExpenses =
        [...expenses].sort(
            function (a, b) {

                return b.id - a.id;

            }
        );


    sortedExpenses.forEach(
        function (expense) {


            const expenseElement =
                document.createElement(
                    "div"
                );


            expenseElement.className =
                "expense-item";


            expenseElement.innerHTML = `

                <div class="expense-info">

                    <div class="expense-category-icon">
                        ${getCategoryIcon(expense.category)}
                    </div>

                    <div>

                        <h3>
                            ${escapeHTML(expense.name)}
                        </h3>

                        <p>
                            ${expense.category}
                            •
                            ${formatDate(expense.date)}
                        </p>

                    </div>

                </div>


                <div class="expense-right">

                    <div class="expense-amount">
                        ${formatMoney(expense.amount)}
                    </div>

                    <button
                        class="delete-btn"
                        onclick="deleteExpense(${expense.id})"
                    >
                        Delete
                    </button>

                </div>

            `;


            expenseList.appendChild(
                expenseElement
            );

        }
    );


    updateSummary();

    updateCategorySummary();

}


// ================================
// UPDATE SUMMARY
// ================================

function updateSummary() {


    const total =
        expenses.reduce(
            function (sum, expense) {

                return sum + expense.amount;

            },
            0
        );


    const highest =
        expenses.length > 0
            ? Math.max(
                ...expenses.map(
                    expense =>
                        expense.amount
                )
            )
            : 0;


    totalAmount.textContent =
        formatMoney(total);


    transactionCount.textContent =
        expenses.length;


    highestExpense.textContent =
        formatMoney(highest);

}


// ================================
// CATEGORY SUMMARY
// ================================

function updateCategorySummary() {


    if (expenses.length === 0) {

        categorySummary.innerHTML = `

            <div class="category-empty">

                Add expenses to see
                your spending breakdown.

            </div>

        `;

        return;
    }


    const categories = {};


    expenses.forEach(
        function (expense) {

            if (!categories[expense.category]) {

                categories[expense.category] =
                    0;

            }


            categories[expense.category] +=
                expense.amount;

        }
    );


    categorySummary.innerHTML = "";


    Object.entries(categories).forEach(
        function ([category, amount]) {


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "category-card";


            card.innerHTML = `

                <p>
                    ${category}
                </p>

                <h3>
                    ${formatMoney(amount)}
                </h3>

            `;


            categorySummary.appendChild(
                card
            );

        }
    );

}


// ================================
// SECURITY
// ================================

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent = text;

    return div.innerHTML;

}


// ================================
// INITIAL LOAD
// ================================

renderExpenses();