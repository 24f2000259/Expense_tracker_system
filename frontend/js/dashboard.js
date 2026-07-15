const token = localStorage.getItem("token");
if (!token) {
    window.location.href =
        "../index.html";
}
const totalIncomeElement =
    document.getElementById(
        "totalIncome"
    );
const totalExpenseElement =
    document.getElementById(
        "totalExpense"
    );
const balanceElement =
    document.getElementById(
        "balance"
    );
const remainingBudgetElement =
    document.getElementById(
        "remainingBudget"
    );
async function fetchStats() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/stats",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const stats =
            await res.json();
        totalIncomeElement.innerText =
            `₹ ${stats.totalIncome}`;
        totalExpenseElement.innerText =
            `₹ ${stats.totalExpense}`;
        balanceElement.innerText =
            `₹ ${stats.balance}`;
    } catch (err) {
        console.log(err);
    }
}
async function fetchBudgetStatus() {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    try {
        const res = await fetch(
            `http://localhost:5000/api/budget/status?month=${month}&year=${year}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const data =
            await res.json();
        remainingBudgetElement.innerText =
            `₹ ${data.remaining}`;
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
    fetchStats();
     fetchBudgetStatus();
};