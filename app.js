const toast = document.querySelector("#toast");
const sidebar = document.querySelector("#sidebar");
const loginModal = document.querySelector("#login-modal");
const loginForm = document.querySelector("#department-login-form");
const loginError = document.querySelector("#login-error");
const passwordToggle = document.querySelector(".password-toggle");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openLogin() {
  if (!loginModal) return;
  loginModal.hidden = false;
  document.body.classList.add("modal-open");
  if (loginError) loginError.textContent = "";
  window.setTimeout(() => document.querySelector("#department-id")?.focus(), 60);
}

function closeLogin() {
  if (!loginModal) return;
  loginModal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.addEventListener("click", (event) => {
  const loginTrigger = event.target.closest("[data-login-trigger]");
  if (loginTrigger) {
    event.preventDefault();
    openLogin();
    return;
  }

  if (event.target.closest("[data-close-login]") || event.target === loginModal) {
    closeLogin();
    return;
  }

  const action = event.target.closest("[data-message]");
  if (action) {
    event.preventDefault();
    showToast(action.dataset.message);
  }

  if (event.target.closest(".mobile-menu") && sidebar) {
    sidebar.classList.toggle("open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLogin();
});

passwordToggle?.addEventListener("click", () => {
  const passwordInput = document.querySelector("#department-password");
  const isVisible = passwordInput.type === "text";
  passwordInput.type = isVisible ? "password" : "text";
  passwordToggle.classList.toggle("is-visible", !isVisible);
  passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
  passwordToggle.setAttribute("aria-pressed", String(!isVisible));
});

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!loginForm.checkValidity()) {
    loginForm.reportValidity();
    return;
  }

  const submitButton = loginForm.querySelector("button[type='submit']");
  const departmentId = document.querySelector("#department-id").value.trim();
  const password = document.querySelector("#department-password").value;

  submitButton.disabled = true;
  submitButton.textContent = "Checking...";
  loginError.textContent = "";

  try {
    const response = await fetch("api/login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ departmentId, password })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Login failed");
    }

    window.location.href = "update-event.php";
  } catch (error) {
    loginError.textContent = error.message;
    submitButton.disabled = false;
    submitButton.textContent = "Continue";
  }
});
