document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");
  const btn = document.getElementById("loginBtn");
  const spinner = document.getElementById("spinner");

  const passwordInput = document.getElementById("password");
  const toggleBtn = document.getElementById("togglePassword");
  const toggleIcon = document.getElementById("toggleIcon");

  const API_BASE = "http://localhost:8080/api";

  // ---------------- LOGIN API ----------------
  async function loginApi(email, password) {

    const res = await fetch(`${API_BASE}/auth/login`, {
     method: "POST",
      mode: "cors",
     headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ email, password })
});
    const json = await res.json().catch(() => ({}));

    if (!res.ok || json.success === false) {
      throw new Error(json.message || "Login failed");
    }

    return json.data;
  }

  // ---------------- PASSWORD TOGGLE ----------------
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {

      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";

      if (toggleIcon) {
        toggleIcon.classList.toggle("fa-eye");
        toggleIcon.classList.toggle("fa-eye-slash");
      }
    });
  }

  // ---------------- LOGIN FORM ----------------
  loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    btn.disabled = true;
    spinner.style.display = "inline-block";

    try {

      const data = await loginApi(email, password);

      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userEmail", data?.email || email);

      if (data?.token) {
        localStorage.setItem("token", data.token);
      }

      btn.innerHTML = "Login Successful";
      btn.style.background = "#28a745";

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 700);

    } catch (err) {

      btn.innerHTML = err.message;
      btn.style.background = "#dc3545";

      setTimeout(() => {

        btn.innerHTML = "Login to Dashboard";
        btn.style.background = "";
        btn.disabled = false;
        spinner.style.display = "none";

      }, 1500);
    }
  });

});