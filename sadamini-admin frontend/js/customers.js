(function () {
  "use strict";

  const API_BASE = "http://localhost:8080/api/customers";

  // Global variables for filtering
  let allCustomers = [];
  let currentFilter = { search: "", status: "" };

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizePhone(p) {
    return String(p ?? "").trim().replace(/\s+/g, " ");
  }

  function validateEmailOptional(email) {
    const e = String(email ?? "").trim();
    if (!e) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) {
      throw new Error(json.message || `Request failed (${res.status})`);
    }
    return json.data;
  }

  // ====== Search and Filter Functions ======
  window.searchCustomers = function searchCustomers() {
    const searchInput = document.getElementById("searchCustomers");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) {
      currentFilter.search = searchInput.value.trim().toLowerCase();
      if (clearBtn) clearBtn.style.display = currentFilter.search ? "block" : "none";
      applyFilters();
    }
  };

  window.clearSearch = function clearSearch() {
    const searchInput = document.getElementById("searchCustomers");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) {
      searchInput.value = "";
      currentFilter.search = "";
      if (clearBtn) clearBtn.style.display = "none";
      applyFilters();
    }
  };

  window.filterCustomers = function filterCustomers() {
    const statusFilter = document.getElementById("statusFilter");
    if (statusFilter) currentFilter.status = statusFilter.value;
    applyFilters();
  };

  function applyFilters() {
    let filtered = [...allCustomers];

    // Search filter
    if (currentFilter.search) {
      const s = currentFilter.search;
      filtered = filtered.filter((customer) => {
        const blob = [
          customer.username,
          customer.name,
          customer.phone1,
          customer.phone2,
          customer.email,
          customer.id,
          customer.address,
        ]
          .join(" ")
          .toLowerCase();
        return blob.includes(s);
      });
    }

    // Status filter
    if (currentFilter.status) {
      filtered = filtered.filter((customer) => customer.status === currentFilter.status);
    }

    renderCustomersTable(filtered);
  }

  window.clearAllFilters = function clearAllFilters() {
    const searchInput = document.getElementById("searchCustomers");
    const statusFilter = document.getElementById("statusFilter");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) searchInput.value = "";
    if (statusFilter) statusFilter.value = "";
    if (clearBtn) clearBtn.style.display = "none";

    currentFilter = { search: "", status: "" };
    applyFilters();
  };

  // ====== Load Customers Table ======
  function renderCustomersTable(customers) {
    const table = document.getElementById("customersTable");
    if (!table) return;

    if (customers.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="6" class="empty-state">
            <i class="fas fa-search"></i>
            <h4>No customers found</h4>
            <p>${
              currentFilter.search || currentFilter.status
                ? "Try adjusting your search or filter criteria"
                : "Add your first customer to get started"
            }</p>
            ${
              currentFilter.search || currentFilter.status
                ? '<button class="btn-secondary" onclick="clearAllFilters()">Clear Filters</button>'
                : '<button class="btn-primary" onclick="showAddCustomerModal()"><i class="fas fa-user-plus"></i> Add Customer</button>'
            }
          </td>
        </tr>
      `;
      return;
    }

    table.innerHTML = customers
      .map((customer) => {
        const status = customer.status || "Active";
        const badgeClass = status === "Active" ? "badge-success" : "badge-warning";

        return `
          <tr>
            <td><strong>${escapeHTML(customer.id)}</strong></td>
            <td>${escapeHTML(customer.username || "")}</td>
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.phone1 || "")}</td>
            <td><span class="badge ${badgeClass}">${escapeHTML(status)}</span></td>
            <td>
              <div class="action-buttons">
                <button class="btn-action btn-view" onclick="viewCustomer('${escapeHTML(customer.id)}')">
                  <i class="fas fa-eye"></i> View
                </button>
                <button class="btn-action btn-edit" onclick="editCustomer('${escapeHTML(customer.id)}')">
                  <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-action btn-delete" onclick="deleteCustomer('${escapeHTML(customer.id)}')">
                  <i class="fas fa-trash"></i> Delete
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // ✅ API Load
  window.loadCustomers = async function loadCustomers() {
    try {
      allCustomers = await apiFetch(API_BASE);
      allCustomers.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      applyFilters();

      // sidebar badge
      const badge = document.getElementById("customersCount");
      if (badge) badge.textContent = String(allCustomers.length);
      if (typeof window.updateSidebarCounts === "function") window.updateSidebarCounts();
    } catch (e) {
      alert(e.message);
    }
  };

  // ====== Modal close ======
  window.closeModal = function closeModal() {
    const container = document.getElementById("modals-container");
    if (container) container.innerHTML = "";
  };

  // ====== Add Modal (UNCHANGED UI) ======
  window.showAddCustomerModal = function showAddCustomerModal() {
    const modalHTML = `
      <div class="modal active" id="add-customer-modal">
        <div class="modal-content" style="max-width: 700px;">
          <div class="modal-header">
            <h3><i class="fas fa-user-plus"></i> Add New Customer</h3>
            <button class="modal-close" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>

          <div class="modal-body">
            <form id="add-customer-form">
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="customer-username" class="form-label">
                      <i class="fas fa-user"></i> Username *
                    </label>
                    <input type="text" class="form-control" id="customer-username"
                           placeholder="Enter username (e.g., thisara123)" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="customer-name" class="form-label">
                      <i class="fas fa-user-circle"></i> Full Name *
                    </label>
                    <input type="text" class="form-control" id="customer-name"
                           placeholder="Enter full name" required>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label for="customer-email" class="form-label">
                  <i class="fas fa-envelope"></i> Email (Optional)
                </label>
                <input type="email" class="form-control" id="customer-email"
                       placeholder="example@email.com">
              </div>

              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="customer-phone1" class="form-label">
                      <i class="fas fa-phone"></i> Phone Number 1 *
                    </label>
                    <input type="tel" class="form-control" id="customer-phone1"
                           placeholder="0712345678" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="customer-phone2" class="form-label">
                      <i class="fas fa-phone-alt"></i> Phone Number 2 (Optional)
                    </label>
                    <input type="tel" class="form-control" id="customer-phone2"
                           placeholder="0771234567">
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label for="customer-address" class="form-label">
                  <i class="fas fa-map-marker-alt"></i> Address *
                </label>
                <textarea class="form-control" id="customer-address" rows="3"
                          placeholder="Enter complete address" required></textarea>
              </div>
            </form>
          </div>

          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Cancel
            </button>
            <button class="btn-success" onclick="saveCustomer()">
              <i class="fas fa-save"></i> Save Customer
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modals-container").innerHTML = modalHTML;
  };

  // ====== Create (API) ======
  window.saveCustomer = async function saveCustomer() {
    const username = document.getElementById("customer-username")?.value?.trim() || "";
    const name = document.getElementById("customer-name")?.value?.trim() || "";
    const email = document.getElementById("customer-email")?.value?.trim() || "";
    const phone1 = normalizePhone(document.getElementById("customer-phone1")?.value);
    const phone2 = normalizePhone(document.getElementById("customer-phone2")?.value);
    const address = document.getElementById("customer-address")?.value?.trim() || "";

    if (!username || !name || !phone1 || !address) {
      alert("Please fill all required fields (Username, Full Name, Phone 1, Address).");
      return;
    }
    if (!validateEmailOptional(email)) {
      alert("Please enter a valid email or keep it empty.");
      return;
    }

    try {
      // optional: frontend-side duplicate check (friendly message)
      const existing = await apiFetch(API_BASE);
      if (existing.some(c => String(c.username).toLowerCase() === username.toLowerCase())) {
        alert("Username already exists. Please choose a different username.");
        return;
      }

      await apiFetch(API_BASE, {
        method: "POST",
        body: JSON.stringify({
          username,
          name,
          email: email || "",
          phone1,
          phone2: phone2 || "",
          address,
          status: "Active"
        })
      });

      closeModal();
      await window.loadCustomers();
      alert("Customer added successfully!");
    } catch (e) {
      alert(e.message);
    }
  };

  // ====== View (API) ======
  window.viewCustomer = async function viewCustomer(customerId) {
    try {
      const customer = await apiFetch(`${API_BASE}/${customerId}`);
      if (!customer) return;

      const modalHTML = `
        <div class="modal active" id="view-customer-modal">
          <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
              <h3><i class="fas fa-user"></i> Customer Details</h3>
              <button class="modal-close" onclick="closeModal()">
                <i class="fas fa-times"></i>
              </button>
            </div>

            <div class="modal-body">
              <div class="customer-details">
                <div class="detail-row"><strong>Customer ID:</strong> ${escapeHTML(customer.id)}</div>
                <div class="detail-row"><strong>Username:</strong> ${escapeHTML(customer.username || "")}</div>
                <div class="detail-row"><strong>Full Name:</strong> ${escapeHTML(customer.name)}</div>
                <div class="detail-row"><strong>Email:</strong> ${customer.email ? escapeHTML(customer.email) : "-"}</div>
                <div class="detail-row"><strong>Phone 1:</strong> ${escapeHTML(customer.phone1 || "")}</div>
                <div class="detail-row"><strong>Phone 2:</strong> ${customer.phone2 ? escapeHTML(customer.phone2) : "-"}</div>
                <div class="detail-row"><strong>Address:</strong> ${customer.address ? escapeHTML(customer.address) : "-"}</div>
                <div class="detail-row"><strong>Total Orders:</strong> ${escapeHTML(String(customer.ordersCount ?? 0))}</div>
                <div class="detail-row"><strong>Status:</strong> ${escapeHTML(customer.status || "Active")}</div>
                <div class="detail-row"><strong>Created:</strong> ${customer.createdAt ? escapeHTML(new Date(customer.createdAt).toLocaleString()) : "-"}</div>
                <div class="detail-row"><strong>Last Updated:</strong> ${customer.updatedAt ? escapeHTML(new Date(customer.updatedAt).toLocaleString()) : "-"}</div>
              </div>
            </div>

            <div class="modal-footer">
              <button class="btn-secondary" onclick="closeModal()">
                <i class="fas fa-times"></i> Close
              </button>
              <button class="btn-primary" onclick="editCustomer('${escapeHTML(customerId)}'); closeModal();">
                <i class="fas fa-edit"></i> Edit Customer
              </button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("modals-container").innerHTML = modalHTML;
    } catch (e) {
      alert(e.message);
    }
  };

  // ====== Edit (API) ======
  window.editCustomer = async function editCustomer(customerId) {
    try {
      const customer = await apiFetch(`${API_BASE}/${customerId}`);
      if (!customer) return;

      const modalHTML = `
        <div class="modal active" id="edit-customer-modal">
          <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
              <h3><i class="fas fa-edit"></i> Edit Customer - ${escapeHTML(customer.username || customer.name)}</h3>
              <button class="modal-close" onclick="closeModal()">
                <i class="fas fa-times"></i>
              </button>
            </div>

            <div class="modal-body">
              <form id="edit-customer-form">
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="edit-customer-username" class="form-label">
                        <i class="fas fa-user"></i> Username *
                      </label>
                      <input type="text" class="form-control" id="edit-customer-username"
                             value="${escapeHTML(customer.username || "")}" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="edit-customer-name" class="form-label">
                        <i class="fas fa-user-circle"></i> Full Name *
                      </label>
                      <input type="text" class="form-control" id="edit-customer-name"
                             value="${escapeHTML(customer.name)}" required>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="edit-customer-email" class="form-label">
                    <i class="fas fa-envelope"></i> Email (Optional)
                  </label>
                  <input type="email" class="form-control" id="edit-customer-email"
                         value="${escapeHTML(customer.email || "")}">
                </div>

                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="edit-customer-phone1" class="form-label">
                        <i class="fas fa-phone"></i> Phone Number 1 *
                      </label>
                      <input type="tel" class="form-control" id="edit-customer-phone1"
                             value="${escapeHTML(customer.phone1 || "")}" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="edit-customer-phone2" class="form-label">
                        <i class="fas fa-phone-alt"></i> Phone Number 2 (Optional)
                      </label>
                      <input type="tel" class="form-control" id="edit-customer-phone2"
                             value="${escapeHTML(customer.phone2 || "")}">
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="edit-customer-address" class="form-label">
                    <i class="fas fa-map-marker-alt"></i> Address *
                  </label>
                  <textarea class="form-control" id="edit-customer-address" rows="3" required>${escapeHTML(customer.address || "")}</textarea>
                </div>
              </form>
            </div>

            <div class="modal-footer">
              <button class="btn-secondary" onclick="closeModal()">
                <i class="fas fa-times"></i> Cancel
              </button>
              <button class="btn-success" onclick="updateCustomer('${escapeHTML(customerId)}')">
                <i class="fas fa-save"></i> Update Customer
              </button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("modals-container").innerHTML = modalHTML;
    } catch (e) {
      alert(e.message);
    }
  };

  // ====== Update (API) ======
  window.updateCustomer = async function updateCustomer(customerId) {
    const username = document.getElementById("edit-customer-username")?.value?.trim() || "";
    const name = document.getElementById("edit-customer-name")?.value?.trim() || "";
    const email = document.getElementById("edit-customer-email")?.value?.trim() || "";
    const phone1 = normalizePhone(document.getElementById("edit-customer-phone1")?.value);
    const phone2 = normalizePhone(document.getElementById("edit-customer-phone2")?.value);
    const address = document.getElementById("edit-customer-address")?.value?.trim() || "";

    if (!username || !name || !phone1 || !address) {
      alert("Please fill all required fields (Username, Full Name, Phone 1, Address).");
      return;
    }
    if (!validateEmailOptional(email)) {
      alert("Please enter a valid email or keep it empty.");
      return;
    }

    try {
      // friendly duplicate check
      const existing = await apiFetch(API_BASE);
      if (existing.some(c => c.id !== customerId && String(c.username).toLowerCase() === username.toLowerCase())) {
        alert("Username already exists. Please choose a different username.");
        return;
      }

      await apiFetch(`${API_BASE}/${customerId}`, {
        method: "PUT",
        body: JSON.stringify({
          username,
          name,
          email: email || "",
          phone1,
          phone2: phone2 || "",
          address,
          status: "Active"
        })
      });

      closeModal();
      await window.loadCustomers();
      alert("Customer updated successfully!");
    } catch (e) {
      alert(e.message);
    }
  };

  // ====== Delete (API) ======
  window.deleteCustomer = async function deleteCustomer(customerId) {
    if (!confirm(`Are you sure you want to delete customer ${customerId}? This action cannot be undone.`)) return;

    try {
      await apiFetch(`${API_BASE}/${customerId}`, { method: "DELETE" });
      await window.loadCustomers();
      alert("Customer deleted successfully!");
    } catch (e) {
      alert(e.message);
    }
  };
})();
