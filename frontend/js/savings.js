const token = localStorage.getItem("token");
async function addSaving() {
    const amount =
    document.getElementById(
        "savingAmount"
    ).value;
    const month =
    document.getElementById(
        "savingMonth"
    ).value;
    await fetch(
        "http://localhost:5000/api/savings",
        {
            method: "POST",
            headers: {
                "Content-Type":
                "application/json",
                Authorization:
                `Bearer ${token}`
            },
            body: JSON.stringify({
                amount,
                month
            })
        }
    );
    loadSavings();
}
async function loadSavings() {
    const response = await fetch(
        "http://localhost:5000/api/savings",
        {
            headers: {
                Authorization:
                `Bearer ${token}`
            }
        }
    );
    const savings =
    await response.json();
    let html = "";
    savings.forEach((saving) => {
        html += `
        <div>
            <h4>
                ₹ ${saving.amount}
            </h4>
            <p>
                ${saving.month}
            </p>
        </div>
        `;
    });
    document.getElementById(
        "savingList"
    ).innerHTML = html;
}
loadSavings();