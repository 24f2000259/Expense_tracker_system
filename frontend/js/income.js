const token = localStorage.getItem("token");
if (!token) {
    window.location.href =
        "../index.html";
}
const incomeForm =
    document.getElementById("incomeForm");
const incomeSource =
    document.getElementById("incomeSource");
const incomeAmount =
    document.getElementById("incomeAmount");
const incomeContainer =
    document.getElementById("incomeContainer");
incomeForm.addEventListener(
    "submit",
    async (e) => {
        e.preventDefault();
        try {
            await fetch(
                "http://localhost:5000/api/income",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        source:
                            incomeSource.value,
                        amount:
                            Number(
                                incomeAmount.value
                            )
                    })
                }
            );
            incomeForm.reset();
            fetchIncome();
        } catch (err) {
            console.log(err);
        }
    }
);
async function fetchIncome() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/income",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const incomes =
            await res.json();

        incomeContainer.innerHTML = "";
        incomes.forEach(income => {
            incomeContainer.innerHTML += `
                <div class="card mb-3 shadow-sm">
                    <div class="card-body">
                        <h5>
                            ${income.source}
                        </h5>
                        <p>
                            ₹ ${income.amount}
                        </p>
                        <button
                            class="btn btn-danger btn-sm"
                            onclick=
                            "deleteIncome('${income._id}')">
                            Delete
                        </button>
                    </div>
                </div>
            `;
        });
    } catch (err) {
        console.log(err);
    }
}
async function deleteIncome(id) {
    try {
        await fetch(
            `http://localhost:5000/api/income/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        fetchIncome();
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

    fetchIncome();
};