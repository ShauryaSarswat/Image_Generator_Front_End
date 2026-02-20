const API_URL = "https://image-generator-6eyj.onrender.com/api";

// Elements
const navLinks = document.getElementById("navLinks");
const generateBtn = document.getElementById("generateBtn");
const promptInput = document.getElementById("promptInput");
const resultsDiv = document.getElementById("results");
const loadingDiv = document.getElementById("loading");
const notLoggedInAlert = document.getElementById("notLoggedInAlert");

// User info
let token = localStorage.getItem("token");
let userName = localStorage.getItem("userName");
let userImage = localStorage.getItem("userImage");

// Render navbar
function renderNavbar() {
  if (token) {
    const profileImg = userImage
      ? `<img src="${userImage}" class="rounded-circle" width="35" height="35" />`
      : `<i class="bi bi-person-circle fs-3"></i>`;
    navLinks.innerHTML = `
      <li class="nav-item d-flex align-items-center gap-2">
        ${profileImg}
        <span>${userName || "User"}</span>
      </li>
      <li class="nav-item ms-3">
        <button id="logoutBtn" class="btn btn-outline-danger btn-sm">Logout</button>
      </li>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.clear();
      window.location.reload();
    });
  } else {
    navLinks.innerHTML = `
      <li class="nav-item me-2"><a class="btn btn-outline-primary" href="login.html">Login</a></li>
      <li class="nav-item"><a class="btn btn-primary" href="register.html">Register</a></li>
    `;
  }
}

renderNavbar();

// Generate image
generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value.trim();
  if (!token) {
    notLoggedInAlert.style.display = "block";
    return;
  }
  if (!prompt) {
    alert("Please enter a prompt!");
    return;
  }

  loadingDiv.style.display = "block";

  try {
    const res = await fetch(`${API_URL}/generations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to generate image");

    // Save first image as profile if user has none
    if (!userImage) {
      localStorage.setItem("userImage", data.generation.imageUrl);
      userImage = data.generation.imageUrl;
      renderNavbar();
    }

    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card">
        <img src="${data.generation.imageUrl}" class="card-img-top" alt="${prompt}" />
        <div class="card-body">
          <p class="card-text">${prompt}</p>
        </div>
      </div>
    `;
    resultsDiv.prepend(col);
    promptInput.value = "";
  } catch (err) {
    console.error(err);
    alert(err.message);
  } finally {
    loadingDiv.style.display = "none";
  }
});