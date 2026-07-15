const token = localStorage.getItem("token");
if (!token) {
    window.location.href =
        "../index.html";
}
const categoryForm =
    document.getElementById(
        "categoryForm"
    );
const categoryName =
    document.getElementById(
        "categoryName"
    );
const categoryList =
    document.getElementById(
        "categoryList"
    );
categoryForm.addEventListener(
    "submit",
    async (e) => {
        e.preventDefault();
        try {
            await fetch(
                "http://localhost:5000/api/categories",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json",
                        Authorization:
                            `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name:
                            categoryName.value
                    })
                }
            );
            categoryForm.reset();
            fetchCategories();
        } catch (err) {
            console.log(err);
        }
    }
);
async function fetchCategories() {
    try {
        const res = await fetch(
            "http://localhost:5000/api/categories",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        const categories =
            await res.json();
        categoryList.innerHTML = "";
        if (categories.length === 0) {
            categoryList.innerHTML = `
                <li class="list-group-item text-center text-muted">
                    No categories found
                </li>
            `;
            return;
        }
        categories.forEach(cat => {
            categoryList.innerHTML += `
                <li class="list-group-item d-flex justify-content-between align-items-center">

                    <span>
                        ${cat.name}
                    </span>
                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteCategory('${cat._id}')">
                        Delete
                    </button>
                </li>
            `;
        });
    } catch (err) {
        console.log(err);
    }
}
async function deleteCategory(id) {
    const confirmDelete =
        confirm("Delete this category?");

    if (!confirmDelete) return;
    try {
        await fetch(
            `http://localhost:5000/api/categories/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
        fetchCategories();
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
    fetchCategories();
};