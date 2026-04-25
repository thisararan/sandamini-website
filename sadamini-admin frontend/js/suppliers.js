// Suppliers Functions
(function () {
  "use strict";

  const STORAGE_KEY = "suppliers";
  const INVENTORY_KEY = "inventory";

  // Global variables for filtering
  let allSuppliers = [];
  let currentSearch = '';

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getSuppliers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function setSuppliers(suppliers) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers));
    if (typeof window.updateSidebarCounts === "function") {
      window.updateSidebarCounts();
    } else {
      const badge = document.getElementById("suppliersCount");
      if (badge) badge.textContent = String(suppliers.length);
    }
  }

  function getInventory() {
    try {
      const raw = localStorage.getItem(INVENTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function getNextId(suppliers) {
    let max = 0;
    for (const s of suppliers) {
      const m = String(s.id || "").match(/^SUP-(\d+)$/);
      if (m) max = Math.max(max, Number(m[1]));
    }
    return "SUP-" + String(max + 1).padStart(3, "0");
  }

  // ====== Search Functions ======
  window.searchSuppliers = function searchSuppliers() {
    const searchInput = document.getElementById("searchSuppliers");
    const clearBtn = document.getElementById("clearSearchBtn");
    
    if (searchInput) {
      currentSearch = searchInput.value.trim().toLowerCase();
      if (currentSearch) {
        clearBtn.style.display = "block";
      } else {
        clearBtn.style.display = "none";
      }
      applySearch();
    }
  };

  window.clearSearch = function clearSearch() {
    const searchInput = document.getElementById("searchSuppliers");
    const clearBtn = document.getElementById("clearSearchBtn");
    
    if (searchInput) {
      searchInput.value = "";
      currentSearch = "";
      clearBtn.style.display = "none";
      applySearch();
    }
  };

  function applySearch() {
    let filtered = [...allSuppliers];
    
    if (currentSearch) {
      const searchTerm = currentSearch;
      filtered = filtered.filter(supplier => {
        const name = String(supplier.name || "").toLowerCase();
        const email = String(supplier.email || "").toLowerCase();
        const phone = String(supplier.phone || "").toLowerCase();
        const address = String(supplier.address || "").toLowerCase();
        const supplierId = String(supplier.id || "").toLowerCase();
        
        return name.includes(searchTerm) ||
               email.includes(searchTerm) ||
               phone.includes(searchTerm) ||
               address.includes(searchTerm) ||
               supplierId.includes(searchTerm);
      });
    }
    
    renderSuppliersTable(filtered);
  }

  // ====== Load Suppliers Table ======
  function renderSuppliersTable(suppliers) {
    const table = document.getElementById('suppliersTable');
    if (!table) return;
    
    const inventory = getInventory();
    
    if (suppliers.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="6" class="empty-state">
            <i class="fas fa-search"></i>
            <h4>No suppliers found</h4>
            <p>${currentSearch ? 
              'Try adjusting your search criteria' : 
              'Add your first supplier to get started'}</p>
            ${currentSearch ? 
              '<button class="btn-secondary" onclick="clearSearch()">Clear Search</button>' : 
              '<button class="btn-primary" onclick="showAddSupplierModal()"><i class="fas fa-plus"></i> Add Supplier</button>'}
          </td>
        </tr>
      `;
      return;
    }
    
    table.innerHTML = suppliers.map(supplier => {
      const productCount = inventory.filter(p => p.supplier === supplier.id).length;
      return `
        <tr>
          <td><strong>${escapeHTML(supplier.id)}</strong></td>
          <td><strong>${escapeHTML(supplier.name)}</strong></td>
          <td>
            <div><i class="fas fa-envelope"></i> ${escapeHTML(supplier.email || "-")}</div>
            <div><i class="fas fa-phone"></i> ${escapeHTML(supplier.phone || "-")}</div>
          </td>
          <td>${productCount} products</td>
          <td><span class="badge badge-success">Active</span></td>
          <td>
            <div class="action-buttons">
              <button class="btn-action btn-view" onclick="viewSupplier('${escapeHTML(supplier.id)}')">
                <i class="fas fa-eye"></i> View
              </button>
              <button class="btn-action btn-edit" onclick="editSupplier('${escapeHTML(supplier.id)}')">
                <i class="fas fa-edit"></i> Edit
              </button>
              <button class="btn-action btn-delete" onclick="deleteSupplier('${escapeHTML(supplier.id)}')">
                <i class="fas fa-trash"></i> Delete
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  window.loadSuppliers = function loadSuppliers() {
    allSuppliers = getSuppliers();
    // Sort by latest created first
    allSuppliers.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    applySearch();
  };

  // ====== Modal close ======
  window.closeModal = function closeModal() {
    document.getElementById('modals-container').innerHTML = '';
  };

  // ====== View Supplier ======
  window.viewSupplier = function viewSupplier(supplierId) {
    const suppliers = getSuppliers();
    const supplier = suppliers.find(s => s.id === supplierId);
    const inventory = getInventory();
    
    if (!supplier) return;

    const supplierProducts = inventory.filter(p => p.supplier === supplierId);
    const productsHTML = supplierProducts.length > 0 
      ? supplierProducts.map(p => `
          <div style="padding: 8px; border-bottom: 1px solid #eee;">
            <strong>${escapeHTML(p.name)}</strong> - ${escapeHTML(String(p.quantity))} ${escapeHTML(p.unit)} (Rs. ${escapeHTML(String(p.price))})
          </div>
        `).join('')
      : '<div style="color: #999;">No products supplied</div>';

    const modalHTML = `
      <div class="modal active" id="view-supplier-modal">
        <div class="modal-content" style="max-width: 700px;">
          <div class="modal-header">
            <h3><i class="fas fa-truck"></i> Supplier Details</h3>
            <button class="modal-close" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body">
            <div class="customer-details">
              <div class="detail-row"><strong>Supplier ID:</strong> ${escapeHTML(supplier.id)}</div>
              <div class="detail-row"><strong>Supplier Name:</strong> ${escapeHTML(supplier.name)}</div>
              <div class="detail-row"><strong>Email Address:</strong> ${escapeHTML(supplier.email || "-")}</div>
              <div class="detail-row"><strong>Phone Number:</strong> ${escapeHTML(supplier.phone || "-")}</div>
              <div class="detail-row"><strong>Address:</strong> ${supplier.address ? escapeHTML(supplier.address) : "-"}</div>
              ${supplier.createdAt ? `<div class="detail-row"><strong>Created:</strong> ${escapeHTML(new Date(supplier.createdAt).toLocaleString())}</div>` : ''}
              ${supplier.updatedAt ? `<div class="detail-row"><strong>Last Updated:</strong> ${escapeHTML(new Date(supplier.updatedAt).toLocaleString())}</div>` : ''}
              
              <div class="detail-row">
                <strong>Products Supplied (${supplierProducts.length}):</strong>
                <div style="margin-top: 10px; max-height: 200px; overflow-y: auto; background: #f9f9f9; padding: 10px; border-radius: 8px;">
                  ${productsHTML}
                </div>
              </div>
            </div>
          </div>
          
          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Close
            </button>
            <button class="btn-primary" onclick="editSupplier('${escapeHTML(supplierId)}'); closeModal();">
              <i class="fas fa-edit"></i> Edit Supplier
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
  };

  // ====== Add Modal ======
  window.showAddSupplierModal = function showAddSupplierModal() {
    const modalHTML = `
      <div class="modal active" id="add-supplier-modal">
        <div class="modal-content" style="max-width: 700px;">
          <div class="modal-header">
            <h3><i class="fas fa-truck"></i> Add New Supplier</h3>
            <button class="modal-close" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body">
            <form id="add-supplier-form">
              <div class="form-group">
                <label for="supplier-name" class="form-label">
                  <i class="fas fa-building"></i> Supplier Name *
                </label>
                <input type="text" class="form-control" id="supplier-name" 
                       placeholder="Enter supplier company name" required>
              </div>
              
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="supplier-email" class="form-label">
                      <i class="fas fa-envelope"></i> Email Address *
                    </label>
                    <input type="email" class="form-control" id="supplier-email" 
                           placeholder="supplier@example.com" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="supplier-phone" class="form-label">
                      <i class="fas fa-phone"></i> Phone Number *
                    </label>
                    <input type="tel" class="form-control" id="supplier-phone" 
                           placeholder="0712345678" required>
                  </div>
                </div>
              </div>
              
              <div class="form-group">
                <label for="supplier-address" class="form-label">
                  <i class="fas fa-map-marker-alt"></i> Address
                </label>
                <textarea class="form-control" id="supplier-address" rows="3" 
                          placeholder="Enter supplier address"></textarea>
              </div>
            </form>
          </div>
          
          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Cancel
            </button>
            <button class="btn-success" onclick="saveSupplier()">
              <i class="fas fa-save"></i> Save Supplier
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
  };

  // ====== Create ======
  window.saveSupplier = function saveSupplier() {
    const name = document.getElementById('supplier-name')?.value?.trim() || "";
    const email = document.getElementById('supplier-email')?.value?.trim() || "";
    const phone = document.getElementById('supplier-phone')?.value?.trim() || "";
    const address = document.getElementById('supplier-address')?.value?.trim() || "";
    
    if (!name || !email || !phone) {
      alert('Please fill all required fields (Name, Email, Phone)');
      return;
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    const suppliers = getSuppliers();
    
    // Check if email already exists
    if (suppliers.some(s => s.email === email)) {
      if (!confirm("This email is already registered to another supplier. Do you want to continue?")) {
        return;
      }
    }

    // Check if phone already exists
    if (suppliers.some(s => s.phone === phone)) {
      if (!confirm("This phone number is already registered to another supplier. Do you want to continue?")) {
        return;
      }
    }
    
    const newSupplier = {
      id: getNextId(suppliers),
      name: name,
      email: email,
      phone: phone,
      address: address || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    suppliers.push(newSupplier);
    setSuppliers(suppliers);
    
    closeModal();
    loadSuppliers();
    
    alert('Supplier added successfully!');
  };

  // ====== Edit ======
  window.editSupplier = function editSupplier(supplierId) {
    const suppliers = getSuppliers();
    const supplier = suppliers.find(s => s.id === supplierId);
    
    if (!supplier) return;
    
    const modalHTML = `
      <div class="modal active" id="edit-supplier-modal">
        <div class="modal-content" style="max-width: 700px;">
          <div class="modal-header">
            <h3><i class="fas fa-edit"></i> Edit Supplier</h3>
            <button class="modal-close" onclick="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body">
            <form id="edit-supplier-form">
              <div class="form-group">
                <label for="edit-supplier-name" class="form-label">
                  <i class="fas fa-building"></i> Supplier Name *
                </label>
                <input type="text" class="form-control" id="edit-supplier-name" 
                       value="${escapeHTML(supplier.name)}" required>
              </div>
              
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="edit-supplier-email" class="form-label">
                      <i class="fas fa-envelope"></i> Email Address *
                    </label>
                    <input type="email" class="form-control" id="edit-supplier-email" 
                           value="${escapeHTML(supplier.email)}" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label for="edit-supplier-phone" class="form-label">
                      <i class="fas fa-phone"></i> Phone Number *
                    </label>
                    <input type="tel" class="form-control" id="edit-supplier-phone" 
                           value="${escapeHTML(supplier.phone)}" required>
                  </div>
                </div>
              </div>
              
              <div class="form-group">
                <label for="edit-supplier-address" class="form-label">
                  <i class="fas fa-map-marker-alt"></i> Address
                </label>
                <textarea class="form-control" id="edit-supplier-address" rows="3">${escapeHTML(supplier.address || '')}</textarea>
              </div>
            </form>
          </div>
          
          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Cancel
            </button>
            <button class="btn-success" onclick="updateSupplier('${escapeHTML(supplierId)}')">
              <i class="fas fa-save"></i> Update Supplier
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
  };

  // ====== Update ======
  window.updateSupplier = function updateSupplier(supplierId) {
    const suppliers = getSuppliers();
    const index = suppliers.findIndex(s => s.id === supplierId);
    
    if (index === -1) return;
    
    const name = document.getElementById('edit-supplier-name')?.value?.trim() || "";
    const email = document.getElementById('edit-supplier-email')?.value?.trim() || "";
    const phone = document.getElementById('edit-supplier-phone')?.value?.trim() || "";
    const address = document.getElementById('edit-supplier-address')?.value?.trim() || "";
    
    if (!name || !email || !phone) {
      alert('Please fill all required fields (Name, Email, Phone)');
      return;
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Check if email already exists (except for current supplier)
    if (suppliers.some((s, i) => s.email === email && i !== index)) {
      alert("This email is already registered to another supplier.");
      return;
    }

    // Check if phone already exists (except for current supplier)
    if (suppliers.some((s, i) => s.phone === phone && i !== index)) {
      alert("This phone number is already registered to another supplier.");
      return;
    }
    
    suppliers[index] = {
      ...suppliers[index],
      name: name,
      email: email,
      phone: phone,
      address: address || "",
      updatedAt: new Date().toISOString(),
    };
    
    setSuppliers(suppliers);
    
    closeModal();
    loadSuppliers();
    
    alert('Supplier updated successfully!');
  };

  // ====== Delete ======
  window.deleteSupplier = function deleteSupplier(supplierId) {
    const suppliers = getSuppliers();
    const supplier = suppliers.find(s => s.id === supplierId);
    const inventory = getInventory();
    
    if (!supplier) {
      alert('Supplier not found!');
      return;
    }

    // Check if supplier has products in inventory
    const supplierProducts = inventory.filter(p => p.supplier === supplierId);
    
    let message = `Are you sure you want to delete supplier ${supplierId}?`;
    if (supplierProducts.length > 0) {
      message = `This supplier has ${supplierProducts.length} product(s) in inventory. Deleting the supplier will also remove these products. Are you sure you want to continue?`;
    }
    
    if (!confirm(message)) return;
    
    // If confirmed, also delete products from inventory
    if (supplierProducts.length > 0) {
      const updatedInventory = inventory.filter(p => p.supplier !== supplierId);
      localStorage.setItem(INVENTORY_KEY, JSON.stringify(updatedInventory));
    }
    
    const updatedSuppliers = suppliers.filter(s => s.id !== supplierId);
    setSuppliers(updatedSuppliers);
    
    loadSuppliers();
    
    alert('Supplier deleted successfully!');
  };
})();