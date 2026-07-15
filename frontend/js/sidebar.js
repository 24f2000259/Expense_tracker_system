async function loadSidebar() {
    try {
        const response = await fetch(
            "../components/sidebar.html"
        );
        const data = await response.text();
        document.getElementById(
            "sidebar-container"
        ).innerHTML = data;
    } catch (error) {
        console.log(error);
    }
}
loadSidebar();