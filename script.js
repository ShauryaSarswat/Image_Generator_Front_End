const API_URL = "https://image-generator-6eyj.onrender.com/api";

const generateBtn = document.getElementById("generateBtn");
const promptInput = document.getElementById("promptInput");
const resultsDiv = document.getElementById("results");
const loadingDiv = document.getElementById("loading");

// JWT token (for logged-in user)
// For now, we can hardcode it, or you can build login later
let token = localStorage.getItem("token") || "";

generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    alert("Please enter a prompt!");
    return;
  }

  // Show loading spinner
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

    // Add new image to results
    const gen = data.generation;
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card">
        <img src="${gen.imageUrl}" class="card-img-top" alt="${gen.prompt}" />
        <div class="card-body">
          <p class="card-text">${gen.prompt}</p>
        </div>
      </div>
    `;
    resultsDiv.prepend(col); // newest first
    promptInput.value = "";
  } catch (err) {
    console.error(err);
    alert(err.message);
  } finally {
    loadingDiv.style.display = "none";
  }
});