const API_URL = "https://image-generator-6eyj.onrender.com/api";
const loginBtn = document.getElementById("loginBtn");
const errorDiv = document.getElementById("error");

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!emailRegex.test(email)) return errorDiv.textContent = "Invalid email";
  if (!passRegex.test(password)) return errorDiv.textContent = "Password must be 8+ chars with uppercase, lowercase, number & special char";

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    localStorage.setItem("token", data.token);
    localStorage.setItem("userName", email.split("@")[0]); // or your API returns name
    window.location.href = "index.html";
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});