// Scroll to reservation form when Reserve button clicked
document.getElementById("reserve-btn").addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Handle reservation form submit
const form = document.getElementById("reservation-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  // Basic validation
  if (!name || !email || !date || !time) {
    message.textContent = "⚠️ Please fill out all required fields.";
    message.style.color = "red";
    return;
  }

  // Simulate successful submission
  message.textContent = "✅ Reservation submitted successfully! We'll contact you soon.";
  message.style.color = "#28a745";

  // Clear form fields after submission
  form.reset();

  // Remove message after a few seconds
  setTimeout(() => {
    message.textContent = "";
  }, 4000);
});
