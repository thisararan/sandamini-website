(function () {
  "use strict";

  const PROFILE_KEY = "adminProfile";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function validateEmailOptional(email) {
    const e = String(email ?? "").trim();
    if (!e) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "A";
    const first = parts[0][0] || "";
    const last = parts.length > 1 ? (parts[parts.length - 1][0] || "") : "";
    return (first + last).toUpperCase();
  }

  function getDefaultProfile() {
    const userEmail = localStorage.getItem("userEmail") || "admin@sadamini.com";
    return {
      fullName: "Administrator",
      role: "Administrator",
      email: userEmail,
      phone: "",
      updatedAt: ""
    };
  }

  function getProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      const obj = raw ? JSON.parse(raw) : null;
      if (!obj || typeof obj !== "object") return getDefaultProfile();
      return { ...getDefaultProfile(), ...obj };
    } catch {
      return getDefaultProfile();
    }
  }

  function setProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  function renderProfile(profile) {
    const name = profile.fullName || "Administrator";

    if ($("navUserName")) $("navUserName").textContent = name;

    if ($("profileAvatar")) $("profileAvatar").textContent = initials(name);
    if ($("profileName")) $("profileName").textContent = name;
    if ($("profileRole")) $("profileRole").textContent = profile.role || "Administrator";
    if ($("profileEmail")) $("profileEmail").textContent = profile.email || "-";
    if ($("profilePhone")) $("profilePhone").textContent = profile.phone ? profile.phone : "-";

    const updated = profile.updatedAt
      ? new Date(profile.updatedAt).toLocaleString()
      : "-";
    if ($("profileUpdated")) $("profileUpdated").textContent = updated;

    const loginEmail = localStorage.getItem("userEmail") || "-";
    if ($("profileLoginEmail")) $("profileLoginEmail").textContent = loginEmail;
  }

  window.loadProfile = function loadProfile() {
    const profile = getProfile();
    renderProfile(profile);
  };

  window.showEditProfileModal = function showEditProfileModal() {
    const profile = getProfile();

    const modalHTML = `
      <div class="modal active" id="edit-profile-modal">
        <div class="modal-content">
          <div class="modal-header">
            <h3><i class="fas fa-user-pen"></i> Edit Profile</h3>
            <button class="modal-close" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>

          <div class="modal-body">
            <form id="editProfileForm">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input class="form-control" id="adminFullName" type="text" value="${escapeHTML(profile.fullName)}" required>
              </div>

              <div class="form-group">
                <label class="form-label">Email (optional)</label>
                <input class="form-control" id="adminEmail" type="email" value="${escapeHTML(profile.email || "")}">
              </div>

              <div class="form-group">
                <label class="form-label">Phone (optional)</label>
                <input class="form-control" id="adminPhone" type="tel" value="${escapeHTML(profile.phone || "")}">
              </div>

              <div id="profileError" class="form-error" style="display:none;"></div>
            </form>
          </div>

          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">Cancel</button>
            <button class="btn-success" onclick="saveProfile()">
              <i class="fas fa-save"></i> Save
            </button>
          </div>
        </div>
      </div>
    `;

    const container = $("modals-container");
    if (container) container.innerHTML = modalHTML;
  };

  window.saveProfile = function saveProfile() {
    const fullName = $("adminFullName")?.value?.trim() || "";
    const email = $("adminEmail")?.value?.trim() || "";
    const phone = $("adminPhone")?.value?.trim() || "";

    const err = $("profileError");
    function showErr(msg) {
      if (!err) return alert(msg);
      err.style.display = "block";
      err.textContent = msg;
    }

    if (!fullName) return showErr("Full Name is required.");
    if (!validateEmailOptional(email)) return showErr("Email format invalid (or keep it empty).");

    const profile = getProfile();
    const updated = {
      ...profile,
      fullName,
      email,
      phone,
      updatedAt: new Date().toISOString(),
    };

    setProfile(updated);
    closeModal();
    renderProfile(updated);
  };

  window.resetProfileToDefault = function resetProfileToDefault() {
    const ok = confirm("Reset profile to default?");
    if (!ok) return;
    const def = getDefaultProfile();
    setProfile(def);
    renderProfile(def);
  };

  window.closeModal = function closeModal() {
    const container = $("modals-container");
    if (container) container.innerHTML = "";
  };

  // fallback logout (if app.js doesn't have)
  if (typeof window.logout !== "function") {
    window.logout = function logout() {
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("userEmail");
      window.location.href = "index.html";
    };
  }
})();