const toggleBtn = document.getElementById("toggle-theme-btn");
const addButtons = document.querySelectorAll(".btn-add");
const cartStatus = document.getElementById("cart-status");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

let cartCount = 0;

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("grid-glow-active");
});

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount += 1;
    const itemName = btn.dataset.name;
    cartStatus.textContent = `Bag items: ${cartCount} (last added: ${itemName})`;
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2) {
    formFeedback.style.color = "#ff2a85";
    formFeedback.textContent = "Please enter your full name (at least 2 characters).";
    return;
  }

  if (!emailValid) {
    formFeedback.style.color = "#ff2a85";
    formFeedback.textContent = "Please enter a valid email address.";
    return;
  }

  if (message.length < 10) {
    formFeedback.style.color = "#ff2a85";
    formFeedback.textContent = "Please enter a message of at least 10 characters.";
    return;
  }

  formFeedback.style.color = "#00f5d4";
  formFeedback.textContent = `Thanks, ${name}! Your inquiry has been recorded.`;
  contactForm.reset();
});