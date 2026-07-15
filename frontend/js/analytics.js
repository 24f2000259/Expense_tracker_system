const token = localStorage.getItem("token");
if (!token) {

    window.location.href =
        "../index.html";
}
let categoryChart = null;
let monthlyChart = null;
let incomeExpenseChart = null;
async function loadCategoryChart() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/stats/category",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const data =
            await response.json();
        const canvas =
            document.getElementById(
                "categoryChart"
            );
        const ctx =
            canvas.getContext("2d");
        if (categoryChart) {
            categoryChart.destroy();
        }
        const labels =
            data.map(item => item._id);
        const values =
            data.map(item => item.total);
        categoryChart = new Chart(ctx, {
            type: "pie",
            data: {
                labels,
                datasets: [{
                    data: values,
                    backgroundColor: [
                        "#FF6384",
                        "#36A2EB",
                        "#FFCE56",
                        "#4BC0C0",
                        "#9966FF",
                        "#FF9F40",
                        "#8BC34A"
                    ]
                }]
            }
        });
    } catch (err) {
        console.log(err);
    }
}
async function loadMonthlyChart() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/stats/monthly",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const data =
            await res.json();
        const labels =
            data.map(item =>
                `Month ${item._id}`
            );
        const values =
            data.map(item =>
                item.total
            );
        if (monthlyChart)
            monthlyChart.destroy();
        monthlyChart = new Chart(
            document.getElementById(
                "monthlyChart"
            ),
            {
                type: "bar",
                data: {
                    labels,
                    datasets: [{
                        label: "Expenses",
                        data: values
                    }]
                }
            }
        );
    } catch (err) {
        console.log(err);
    }
}
async function loadIncomeExpenseChart() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/stats/income-expense",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const data =
            await res.json();
        if (incomeExpenseChart)
            incomeExpenseChart.destroy();
        incomeExpenseChart =
            new Chart(
                document.getElementById(
                    "incomeExpenseChart"
                ),
                {
                    type: "bar",
                    data: {
                        labels: [
                            "Income",
                            "Expense"
                        ],
                        datasets: [{
                            label: "Amount",
                            data: [
                                data.income,
                                data.expense
                            ]
                        }]
                    }
                }
            );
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
    loadCategoryChart();
    loadMonthlyChart();
    loadIncomeExpenseChart();
};