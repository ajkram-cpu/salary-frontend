const form = document.getElementById("salaryForm");
const result = document.getElementById("result");

// replace with your real API URL
const apiUrl = "https://YOUR-API-URL/predict";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    education: Number(document.getElementById("education").value),
    experience: Number(document.getElementById("experience").value),
    location: Number(document.getElementById("location").value),
    job_title: Number(document.getElementById("job_title").value),
    age: Number(document.getElementById("age").value),
    gender: Number(document.getElementById("gender").value)
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (data.prediction !== undefined) {
      result.textContent = `Predicted Salary: $${data.prediction}`;
    } else {
      result.textContent = `Error: ${data.error || "Unknown error"}`;
    }
  } catch (err) {
    result.textContent = `Request failed: ${err.message}`;
  }
});