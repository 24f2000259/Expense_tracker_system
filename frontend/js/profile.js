const token = localStorage.getItem("token");
async function loadProfile() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    const user = await response.json();
    document.getElementById("profileName").innerText =
      user.name;
    document.getElementById("profileEmail").innerText =
      user.email;
  } catch (error) {
    console.log(error);
  }
}
loadProfile();