const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "../index.html";
}
const titleInput =
    document.getElementById("title");
const amountInput =
    document.getElementById("amount");
const categoryDropdown =
    document.getElementById("category");
const searchKeyword =
    document.getElementById("searchKeyword");
const filterCategory =
    document.getElementById("filterCategory");
const startDate =
    document.getElementById("startDate");
const endDate =
    document.getElementById("endDate");
async function loadExpenses() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/expenses",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        const expenses = await res.json();
        renderExpenses(expenses);
    } catch (err) {
        console.log(err);
    }
}
function renderExpenses(expenses) {
    const table =
        document.getElementById("expenseTable");
    table.innerHTML = "";
    expenses.forEach(exp => {
        table.innerHTML += `
            <tr>
                <td>${exp.title}</td>
                <td>₹ ${exp.amount}</td>
                <td>
                    ${exp.category?.name || "N/A"}
                </td>
                <td>
                    ${new Date(exp.date)
                        .toLocaleDateString()}
                </td>
                <td>
                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteExpense('${exp._id}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}
async function addExpense() {
    try {
        await fetch(
            "http://localhost:5000/api/expenses",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: titleInput.value,
                    amount: Number(amountInput.value),
                    category: categoryDropdown.value
                })
            }
        );
        titleInput.value = "";
        amountInput.value = "";
        loadExpenses();
    } catch (err) {
        console.log(err);
    }
}
async function deleteExpense(id) {
    try {
        await fetch(
            `http://localhost:5000/api/expenses/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        loadExpenses();
    } catch (err) {
        console.log(err);
    }
}
async function applyFilters() {
    try {
        let query = [];
        if (searchKeyword.value)
            query.push(
                `keyword=${searchKeyword.value}`
            );
        if (filterCategory.value)
            query.push(
                `category=${filterCategory.value}`
            );
        if (startDate.value)
            query.push(
                `startDate=${startDate.value}`
            );

        if (endDate.value)
            query.push(
                `endDate=${endDate.value}`
            );
        const queryString =
            query.length
                ? "?" + query.join("&")
                : "";
        const res = await fetch(
            `http://localhost:5000/api/expenses/filter${queryString}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        const expenses = await res.json();
        renderExpenses(expenses);
    } catch (err) {
        console.log(err);
    }
}
function resetFilters() {
    searchKeyword.value = "";
    filterCategory.value = "";
    startDate.value = "";
    endDate.value = "";
    loadExpenses();
}
async function fetchCategories() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/categories",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        const categories =
            await res.json();
        categoryDropdown.innerHTML =
            `<option value="">
                Select Category
            </option>`;
        filterCategory.innerHTML =
            `<option value="">
                All Categories
            </option>`;
        categories.forEach(cat => {
            categoryDropdown.innerHTML += `
                <option value="${cat._id}">
                    ${cat.name}
                </option>
            `;
            filterCategory.innerHTML += `
                <option value="${cat._id}">
                    ${cat.name}
                </option>
            `;
        });
    } catch (err) {
        console.log(err);
    }
}
function logout() {
    localStorage.removeItem("token");
    window.location.href =
        "../index.html";
}
window.onload = () => {
    loadExpenses();
    fetchCategories();
};