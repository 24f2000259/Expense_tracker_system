const token = localStorage.getItem("token");
if (!token) {
    window.location.href =
        "../index.html";
}
const budgetInput =
    document.getElementById(
        "budgetAmount"
    );
const budgetInfo =
    document.getElementById(
        "budgetInfo"
    );
async function setBudget() {
    const amount =
        budgetInput.value;
    const now =
        new Date();
    const month =
        now.getMonth();
    const year =
        now.getFullYear();
    try {
        await fetch(
            "http://localhost:5000/api/budget/set",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                    Authorization:
                        `Bearer ${token}`
                },
                body: JSON.stringify({
                    month,
                    year,
                    amount:
                        Number(amount)
                })
            }
        );
        budgetInput.value = "";
        loadBudgetStatus();
    } catch (err) {
        console.log(err);
    }
}
async function loadBudgetStatus() {
    const now =
        new Date();
    const month =
        now.getMonth();
    const year =
        now.getFullYear();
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
        budgetInfo.innerHTML = `
            <h5>
                Budget:
                ₹ ${data.budget}
            </h5>
            <h5>
                Spent:
                ₹ ${data.spent}
            </h5>
            <h5>
                Remaining:
                ₹ ${data.remaining}
            </h5>
        `;
        if (data.exceeded) {
            budgetInfo.innerHTML += `
                <div class="alert alert-danger mt-3">
                    🚨 Budget Exceeded!!!!!!!!!
                </div>
            `;
        } else if (
            data.remaining
            <
            data.budget * 0.2
        ) {
            budgetInfo.innerHTML += `
                <div class="alert alert-warning mt-3">
                    ⚠ Near Budget Limit
                </div>
            `;
        }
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
    loadBudgetStatus();
};