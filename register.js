const API_URL = "https://image-generator-6eyj.onrender.com/api";
const registerBtn = document.getElementById("registerBtn");
const errorDiv = document.getElementById("error");

registerBtn.addEventListener("click", async () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!name) return errorDiv.textContent = "Enter your name";
  if (!emailRegex.test(email)) return errorDiv.textContent = "Invalid email";
  if (!passRegex.test(password)) return errorDiv.textContent = "Password must be 8+ chars with uppercase, lowercase, number & special char";

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");

    localStorage.setItem("token", data.token);
    localStorage.setItem("userName", name);
    window.location.href = "index.html";
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});