const API_URL = "https://image-generator-6eyj.onrender.com/api";

const loginBtn = document.getElementById("loginBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorDiv = document.getElementById("error");

loginBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    errorDiv.textContent = "Please enter email and password.";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    // Save token in localStorage
    localStorage.setItem("token", data.token);
    // Redirect to image generator page
    window.location.href = "index.html";
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});