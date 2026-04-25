(function () {
  "use strict";

  const ORDERS_KEY = "orders";
  const CUSTOMERS_KEY = "customers";
  const INVENTORY_KEY = "inventory";

  // ✅ NEW
  const RETURNS_KEY = "returns";

  // Global variables for filtering
  let allOrders = [];
  let currentFilter = {
    search: '',
    status: '',
    date: ''
  };

  // ✅ NEW: Returns state
  let allReturns = [];
  let returnFilter = {
    search: '',
    status: ''
  };

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function setJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof window.updateSidebarCounts === "function") window.updateSidebarCounts();
  }

  function getOrders() {
    const arr = getJSON(ORDERS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function setOrders(orders) {
    setJSON(ORDERS_KEY, orders);
  }

  function getCustomers() {
    const arr = getJSON(CUSTOMERS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function setCustomers(customers) {
    setJSON(CUSTOMERS_KEY, customers);
  }

  function getInventory() {
    const arr = getJSON(INVENTORY_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function setInventory(inv) {
    setJSON(INVENTORY_KEY, inv);
  }

  // ✅ NEW: Returns storage helpers
  function getReturns() {
    const arr = getJSON(RETURNS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function setReturns(returnsArr) {
    setJSON(RETURNS_KEY, returnsArr);
  }

  function nextOrderId(orders) {
    let max = 0;
    for (const o of orders) {
      const m = String(o.id || "").match(/^ORD-(\d+)$/);
      if (m) max = Math.max(max, Number(m[1]));
    }
    return "ORD-" + String(max + 1).padStart(4, "0");
  }

  // ✅ NEW: Return ID
  function nextReturnId(returnsArr) {
    let max = 0;
    for (const r of returnsArr) {
      const m = String(r.id || "").match(/^RET-(\d+)$/);
      if (m) max = Math.max(max, Number(m[1]));
    }
    return "RET-" + String(max + 1).padStart(4, "0");
  }

  function formatDate(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return escapeHTML(String(iso));
    return d.toISOString().slice(0, 10);
  }

  function formatDateTime(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return escapeHTML(String(iso));
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  }

  function closeModal() {
    const c = document.getElementById("modals-container");
    if (c) c.innerHTML = "";
  }
  window.closeModal = closeModal;

  // -------- Search and Filter Functions ----------
  window.searchOrders = function searchOrders() {
    const searchInput = document.getElementById("searchOrders");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) {
      currentFilter.search = searchInput.value.trim().toLowerCase();
      if (currentFilter.search) {
        clearBtn.style.display = "block";
      } else {
        clearBtn.style.display = "none";
      }
      applyFilters();
    }
  };

  window.clearSearch = function clearSearch() {
    const searchInput = document.getElementById("searchOrders");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) {
      searchInput.value = "";
      currentFilter.search = "";
      clearBtn.style.display = "none";
      applyFilters();
    }
  };

  window.filterOrders = function filterOrders() {
    const statusFilter = document.getElementById("statusFilter");
    const dateFilter = document.getElementById("dateFilter");

    if (statusFilter) currentFilter.status = statusFilter.value;
    if (dateFilter) currentFilter.date = dateFilter.value;

    applyFilters();
  };

  function applyFilters() {
    let filtered = [...allOrders];

    // Search filter
    if (currentFilter.search) {
      const searchTerm = currentFilter.search;
      filtered = filtered.filter(order => {
        const customerName = String(order.customerName || "").toLowerCase();
        const orderId = String(order.id || "").toLowerCase();
        const customerPhone = String(order.customerPhone1 || "").toLowerCase();
        const address = String(order.address || "").toLowerCase();
        const status = String(order.status || "").toLowerCase();

        return customerName.includes(searchTerm) ||
               orderId.includes(searchTerm) ||
               customerPhone.includes(searchTerm) ||
               address.includes(searchTerm) ||
               status.includes(searchTerm);
      });
    }

    // Status filter
    if (currentFilter.status) {
      filtered = filtered.filter(order => order.status === currentFilter.status);
    }

    // Date filter
    if (currentFilter.date) {
      const now = new Date();
      filtered = filtered.filter(order => {
        if (!order.date) return false;
        const orderDate = new Date(order.date);

        switch (currentFilter.date) {
          case 'today':
            return orderDate.toDateString() === now.toDateString();
          case 'week': {
            const weekAgo = new Date(now);
            weekAgo.setDate(now.getDate() - 7);
            return orderDate >= weekAgo;
          }
          case 'month': {
            const monthAgo = new Date(now);
            monthAgo.setMonth(now.getMonth() - 1);
            return orderDate >= monthAgo;
          }
          default:
            return true;
        }
      });
    }

    renderOrdersTable(filtered);
  }

  window.clearAllFilters = function clearAllFilters() {
    const searchInput = document.getElementById("searchOrders");
    const statusFilter = document.getElementById("statusFilter");
    const dateFilter = document.getElementById("dateFilter");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (searchInput) searchInput.value = "";
    if (statusFilter) statusFilter.value = "";
    if (dateFilter) dateFilter.value = "";
    if (clearBtn) clearBtn.style.display = "none";

    currentFilter = { search: '', status: '', date: '' };
    applyFilters();
  };

  // -------- Orders table render ----------
  function renderOrdersTable(orders) {
    const tbody = document.getElementById("ordersTable");
    if (!tbody) return;

    if (!orders.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-state">
            <i class="fas fa-search"></i>
            <h4>No orders found</h4>
            <p>Try adjusting your search or filter criteria</p>
            ${currentFilter.search || currentFilter.status || currentFilter.date ?
              '<button class="btn-secondary" onclick="clearAllFilters()">Clear All Filters</button>' : ''}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = orders
      .map((o) => {
        const status = o.status || "Delivery";
        let badge = "badge-warning";
        if (status === "Completed") badge = "badge-success";
        else if (status === "Cancelled") badge = "badge-danger";
        else if (status === "Delivery") badge = "badge-info";
        else if (status === "Pending") badge = "badge-warning";

        const returnDisabled = (status === "Cancelled"); // optional

        return `
          <tr>
            <td>${escapeHTML(o.id)}</td>
            <td>
              <strong>${escapeHTML(o.customerName || "-")}</strong>
              <div class="muted">${escapeHTML(o.customerPhone1 || "")}</div>
            </td>
            <td>${escapeHTML(String(o.itemsCount ?? 0))} items</td>
            <td>Rs. ${escapeHTML(String(o.amount ?? 0))}</td>
            <td>${escapeHTML(formatDate(o.date))}</td>
            <td>${escapeHTML(o.address || "-")}</td>
            <td>
              <div style="display: flex; gap: 8px; align-items: center;">
                <span class="badge ${badge}" style="${status === 'Cancelled' || status === 'Completed' ? 'cursor: not-allowed; opacity: 0.7;' : 'cursor: pointer;'}" ${status !== 'Cancelled' && status !== 'Completed' ? `onclick="changeOrderStatus('${escapeHTML(o.id)}', '${escapeHTML(status)}')" title="Click to progress status"` : 'title="Cannot change status"'}>
                  ${escapeHTML(status)}
                </span>
                ${status !== 'Cancelled' && status !== 'Completed' ? `
                  <button class="btn-action btn-delete" style="padding: 4px 8px; font-size: 12px;" onclick="cancelOrder('${escapeHTML(o.id)}')" title="Cancel this order">
                    <i class="fas fa-times"></i> Cancel
                  </button>
                ` : ''}
              </div>
            </td>
            <td>
              <div class="action-buttons" style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn-action btn-view" onclick="viewOrder('${escapeHTML(o.id)}')">
                  <i class="fas fa-eye"></i> View
                </button>
                <button class="btn-action btn-edit" onclick="editOrder('${escapeHTML(o.id)}')">
                  <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-action btn-delete" onclick="deleteOrder('${escapeHTML(o.id)}')">
                  <i class="fas fa-trash"></i> Delete
                </button>

                <!-- ✅ NEW: Return / Refund -->
                <button class="btn-action btn-warning" ${returnDisabled ? 'disabled style="opacity:0.6; cursor:not-allowed;"' : `onclick="openReturnModal('${escapeHTML(o.id)}')"`}>
                  <i class="fas fa-undo"></i> Return/Refund
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  window.loadOrders = function loadOrders() {
    allOrders = getOrders();
    allOrders.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    applyFilters();
  };

  // -------- Customer search in modal ----------
  function findCustomersByPhoneOrName(query) {
    const customers = getCustomers();
    const q = String(query || "").trim().toLowerCase();

    if (!q) return [];

    return customers
      .filter((c) => {
        const name = String(c.name || "").toLowerCase();
        const phone1 = String(c.phone1 || "").toLowerCase();
        const phone2 = String(c.phone2 || "").toLowerCase();
        const email = String(c.email || "").toLowerCase();
        const customerId = String(c.id || "").toLowerCase();

        return name.includes(q) ||
               phone1.includes(q) ||
               phone2.includes(q) ||
               email.includes(q) ||
               customerId.includes(q);
      })
      .slice(0, 20);
  }

  function setSelectedCustomerUI(customer) {
    const hiddenId = document.getElementById("selectedCustomerId");
    const box = document.getElementById("selectedCustomerBox");
    const addressInput = document.getElementById("orderAddress");

    if (hiddenId) hiddenId.value = customer ? customer.id : "";

    if (box) {
      if (!customer) {
        box.innerHTML = `<div class="muted">No customer selected</div>`;
        return;
      }
      box.innerHTML = `
        <div><strong>${escapeHTML(customer.name)}</strong> (${escapeHTML(customer.id)})</div>
        <div class="muted">Phone 1: ${escapeHTML(customer.phone1 || "-")} ${customer.phone2 ? `| Phone 2: ${escapeHTML(customer.phone2)}` : ""}</div>
        <div class="muted">${customer.address ? escapeHTML(customer.address) : ""}</div>
      `;
    }

    // Auto-fill address
    if (addressInput && customer && customer.address) {
      addressInput.value = customer.address;
    }
  }

  function bindCustomerSearch() {
    const input = document.getElementById("customerSearch");
    const list = document.getElementById("customerResults");
    if (!input || !list) return;

    function renderList(matches) {
      if (!matches.length) {
        list.innerHTML = `<div class="dropdown-item muted">No matching customers found</div>`;
        list.classList.add("active");
        return;
      }

      list.innerHTML = matches
        .map((c) => {
          return `
            <div class="dropdown-item" data-id="${escapeHTML(c.id)}" style="cursor: pointer; padding: 10px; border-bottom: 1px solid #eee;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div><strong>${escapeHTML(c.name)}</strong></div>
                  <div class="muted" style="font-size: 12px;">
                    ID: ${escapeHTML(c.id)} | Phone: ${escapeHTML(c.phone1 || "-")}
                    ${c.email ? `| Email: ${escapeHTML(c.email)}` : ""}
                  </div>
                </div>
                <i class="fas fa-user-plus" style="color: #4CAF50;"></i>
              </div>
            </div>
          `;
        })
        .join("");
      list.classList.add("active");
    }

    input.addEventListener("input", () => {
      const q = input.value;
      const matches = findCustomersByPhoneOrName(q);
      renderList(matches);
    });

    list.addEventListener("click", (e) => {
      const item = e.target.closest(".dropdown-item");
      if (!item) return;

      const id = item.getAttribute("data-id");
      if (!id) return;

      const customer = getCustomers().find((c) => c.id === id);
      if (!customer) return;

      input.value = customer.name; // Show customer name in search box
      setSelectedCustomerUI(customer);
      list.classList.remove("active");
    });

    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("customerSearchWrap");
      if (!wrap) return;
      if (!wrap.contains(e.target)) list.classList.remove("active");
    });
  }

  // -------- Order Items Management ----------
  let orderItems = [];

  function renderOrderItems() {
    const container = document.getElementById("orderItemsList");
    if (!container) return;

    if (orderItems.length === 0) {
      container.innerHTML = '<div class="muted">No items added yet</div>';
      return;
    }

    container.innerHTML = orderItems.map((item, idx) => `
      <div class="order-item-row" style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border: 1px solid #eee; margin-bottom: 5px; border-radius: 4px;">
        <div>
          <div><strong>${escapeHTML(item.name)}</strong></div>
          <div style="font-size: 12px; color: #666;">
            Quantity: ${escapeHTML(String(item.quantity))} ${escapeHTML(item.unit || '')} | 
            Price: Rs. ${escapeHTML(String(item.price))} | 
            Total: Rs. ${escapeHTML(String(item.quantity * item.price))}
          </div>
        </div>
        <button type="button" class="btn-action btn-delete" onclick="removeOrderItem(${idx})" style="padding: 5px 10px;">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');

    updateOrderTotal();
  }

  function updateOrderTotal() {
    const total = orderItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const totalEl = document.getElementById("orderTotal");
    if (totalEl) totalEl.textContent = `Rs. ${total.toFixed(2)}`;

    const amountInput = document.getElementById("orderAmount");
    if (amountInput) amountInput.value = total;
  }

  window.addOrderItem = function addOrderItem() {
    const productSelect = document.getElementById("itemProduct");
    const quantityInput = document.getElementById("itemQuantity");

    if (!productSelect || !quantityInput) return;

    const productId = productSelect.value;
    const quantity = parseInt(quantityInput.value);

    if (!productId || !quantity || quantity <= 0) {
      alert("Please select a product and enter quantity");
      return;
    }

    const inventory = getInventory();
    const product = inventory.find(p => p.id === productId);

    if (!product) {
      alert("Product not found");
      return;
    }

    if (quantity > product.quantity) {
      alert(`Only ${product.quantity} ${product.unit} available in stock`);
      return;
    }

    orderItems.push({
      productId: product.id,
      name: product.name,
      quantity: quantity,
      price: product.price,
      unit: product.unit
    });

    renderOrderItems();

    // Reset inputs
    productSelect.value = "";
    quantityInput.value = "1";
  };

  window.removeOrderItem = function removeOrderItem(index) {
    orderItems.splice(index, 1);
    renderOrderItems();
  };

  // -------- Create Order Modal ----------
  window.showAddOrderModal = function showAddOrderModal() {
    orderItems = [];
    const inventory = getInventory();

    const modalHTML = `
      <div class="modal active" id="add-order-modal">
        <div class="modal-content" style="max-width: 800px;">
          <div class="modal-header">
            <h3><i class="fas fa-plus"></i> Create Order</h3>
            <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
          </div>

          <div class="modal-body">
            <form id="add-order-form">
              <input type="hidden" id="selectedCustomerId" value=""/>

              <div class="form-group dropdown" id="customerSearchWrap">
                <label class="form-label">
                  <i class="fas fa-search"></i> Search Customer (by Name or Phone) *
                </label>
                <input type="text" class="form-control" id="customerSearch" placeholder="Type customer name, phone number, or email..." autocomplete="off" required>
                <div class="dropdown-list" id="customerResults"></div>
                <div class="selected-customer" id="selectedCustomerBox" style="margin-top: 10px; padding: 10px; background: #f8f9fa; border-radius: 4px; border: 1px solid #ddd;">
                  <div class="muted">No customer selected</div>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-map-marker-alt"></i> Delivery Address *</label>
                <textarea class="form-control" id="orderAddress" rows="2" placeholder="Enter delivery address..." required></textarea>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-box"></i> Add Items *</label>
                <div class="row" style="margin-bottom: 10px;">
                  <div class="col-md-6">
                    <select class="form-control" id="itemProduct">
                      <option value="">Select Product</option>
                      ${inventory.map(p => `
                        <option value="${escapeHTML(p.id)}">${escapeHTML(p.name)} - Rs. ${escapeHTML(String(p.price))} (${escapeHTML(String(p.quantity))} ${escapeHTML(p.unit)} available)</option>
                      `).join('')}
                    </select>
                  </div>
                  <div class="col-md-4">
                    <input type="number" class="form-control" id="itemQuantity" min="1" value="1" placeholder="Quantity">
                  </div>
                  <div class="col-md-2">
                    <button type="button" class="btn-success" onclick="addOrderItem()" style="width: 100%;">
                      <i class="fas fa-plus"></i> Add
                    </button>
                  </div>
                </div>
                <small class="muted">Select a product and enter quantity to add items to order</small>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-list"></i> Order Items</label>
                <div id="orderItemsList" style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; min-height: 100px; max-height: 300px; overflow-y: auto;">
                  <div class="muted">No items added yet</div>
                </div>
                <div style="text-align: right; margin-top: 10px; font-size: 18px; font-weight: bold; color: #2c3e50;">
                  Total: <span id="orderTotal" style="color: #e74c3c;">Rs. 0.00</span>
                </div>
              </div>

              <input type="hidden" id="orderAmount" value="0">

              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="form-label"><i class="fas fa-calendar"></i> Order Date</label>
                    <input type="date" class="form-control" id="orderDate" />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="form-label"><i class="fas fa-tag"></i> Status</label>
                    <select class="form-control" id="orderStatus">
                      <option value="Delivery">Delivery</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>

            </form>
          </div>

          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Cancel
            </button>
            <button class="btn-success" onclick="saveOrder()">
              <i class="fas fa-save"></i> Save Order
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modals-container").innerHTML = modalHTML;

    const d = new Date();
    const dateInput = document.getElementById("orderDate");
    if (dateInput) dateInput.value = d.toISOString().slice(0, 10);

    bindCustomerSearch();
  };

  // -------- Save Order ----------
  window.saveOrder = function saveOrder() {
    const selectedCustomerId = document.getElementById("selectedCustomerId")?.value || "";
    const address = document.getElementById("orderAddress")?.value.trim() || "";
    const amount = Number(document.getElementById("orderAmount")?.value || 0);
    const status = document.getElementById("orderStatus")?.value || "Delivery";
    const dateVal = document.getElementById("orderDate")?.value || "";

    const customers = getCustomers();
    const customer = customers.find((c) => c.id === selectedCustomerId);

    if (!customer) return alert("Please select a customer");
    if (!address) return alert("Please enter delivery address");
    if (orderItems.length === 0) return alert("Please add at least one item");

    const orders = getOrders();
    const newOrder = {
      id: nextOrderId(orders),
      customerId: customer.id,
      customerName: customer.name,
      customerPhone1: customer.phone1 || "",
      address: address,
      items: orderItems,
      itemsCount: orderItems.length,
      amount: amount,
      date: dateVal ? new Date(dateVal).toISOString() : new Date().toISOString(),
      status: status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    setOrders(orders);

    // Update customer orders count
    const idx = customers.findIndex((c) => c.id === customer.id);
    if (idx !== -1) {
      customers[idx] = { ...customers[idx], orders: Number(customers[idx].orders || 0) + 1 };
      setCustomers(customers);
    }

    closeModal();
    loadOrders();
    alert("Order created successfully!");
  };

  // -------- View Order ----------
  window.viewOrder = function viewOrder(orderId) {
    const orders = getOrders();
    const o = orders.find((x) => x.id === orderId);
    if (!o) return;

    const itemsHTML = o.items && o.items.length > 0
      ? o.items.map(item => `
          <div class="order-item-detail" style="padding: 10px; border-bottom: 1px solid #eee;">
            <strong>${escapeHTML(item.name)}</strong><br>
            <div style="font-size: 14px; color: #666;">
              Quantity: ${escapeHTML(String(item.quantity))} ${escapeHTML(item.unit || '')} |
              Price: Rs. ${escapeHTML(String(item.price))} |
              Total: Rs. ${escapeHTML(String(item.quantity * item.price))}
            </div>
          </div>
        `).join('')
      : '<div class="muted">No items</div>';

    const modalHTML = `
      <div class="modal active">
        <div class="modal-content" style="max-width: 700px;">
          <div class="modal-header">
            <h3><i class="fas fa-eye"></i> Order Details</h3>
            <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
          </div>
          <div class="modal-body">
            <div class="customer-details">
              <div class="detail-row"><strong>Order ID:</strong> ${escapeHTML(o.id)}</div>
              <div class="detail-row"><strong>Customer:</strong> ${escapeHTML(o.customerName || "-")}</div>
              <div class="detail-row"><strong>Phone:</strong> ${escapeHTML(o.customerPhone1 || "-")}</div>
              <div class="detail-row"><strong>Delivery Address:</strong> ${escapeHTML(o.address || "-")}</div>
              <div class="detail-row"><strong>Date:</strong> ${escapeHTML(formatDate(o.date))}</div>
              <div class="detail-row"><strong>Status:</strong> ${escapeHTML(o.status || "Delivery")}</div>
              <div class="detail-row"><strong>Created:</strong> ${escapeHTML(formatDateTime(o.createdAt))}</div>
              <div class="detail-row"><strong>Last Updated:</strong> ${escapeHTML(formatDateTime(o.updatedAt))}</div>

              <div class="detail-row" style="margin-top: 20px;">
                <strong>Order Items:</strong>
                <div style="margin-top: 10px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                  ${itemsHTML}
                </div>
              </div>

              <div class="detail-row" style="margin-top: 15px; font-size: 18px; padding: 10px; background: #e8f4fd; border-radius: 4px;">
                <strong>Total Amount: Rs. ${escapeHTML(String(o.amount ?? 0))}</strong>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Close
            </button>
            <button class="btn-primary" onclick="editOrder('${escapeHTML(orderId)}'); closeModal();">
              <i class="fas fa-edit"></i> Edit Order
            </button>
            <button class="btn-warning" onclick="openReturnModal('${escapeHTML(orderId)}'); closeModal();">
              <i class="fas fa-undo"></i> Return/Refund
            </button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("modals-container").innerHTML = modalHTML;
  };

  // -------- Edit Order ----------
  window.editOrder = function editOrder(orderId) {
    const orders = getOrders();
    const o = orders.find((x) => x.id === orderId);
    if (!o) return;

    orderItems = o.items && o.items.length > 0 ? [...o.items] : [];
    const inventory = getInventory();

    const modalHTML = `
      <div class="modal active" id="edit-order-modal">
        <div class="modal-content" style="max-width: 800px;">
          <div class="modal-header">
            <h3><i class="fas fa-edit"></i> Edit Order - ${escapeHTML(o.id)}</h3>
            <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
          </div>

          <div class="modal-body">
            <form id="edit-order-form">
              <input type="hidden" id="selectedCustomerId" value="${escapeHTML(o.customerId || "")}"/>

              <div class="form-group dropdown" id="customerSearchWrap">
                <label class="form-label">
                  <i class="fas fa-search"></i> Search Customer (by Name or Phone) *
                </label>
                <input type="text" class="form-control" id="customerSearch"
                       value="${escapeHTML(o.customerName || o.customerPhone1 || "")}"
                       placeholder="Type customer name, phone number, or email..."
                       autocomplete="off" required>
                <div class="dropdown-list" id="customerResults"></div>
                <div class="selected-customer" id="selectedCustomerBox" style="margin-top: 10px; padding: 10px; background: #f8f9fa; border-radius: 4px; border: 1px solid #ddd;">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-map-marker-alt"></i> Delivery Address *</label>
                <textarea class="form-control" id="orderAddress" rows="2" required>${escapeHTML(o.address || "")}</textarea>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-box"></i> Add Items *</label>
                <div class="row" style="margin-bottom: 10px;">
                  <div class="col-md-6">
                    <select class="form-control" id="itemProduct">
                      <option value="">Select Product</option>
                      ${inventory.map(p => `
                        <option value="${escapeHTML(p.id)}">${escapeHTML(p.name)} - Rs. ${escapeHTML(String(p.price))} (${escapeHTML(String(p.quantity))} ${escapeHTML(p.unit)} available)</option>
                      `).join('')}
                    </select>
                  </div>
                  <div class="col-md-4">
                    <input type="number" class="form-control" id="itemQuantity" min="1" value="1" placeholder="Quantity">
                  </div>
                  <div class="col-md-2">
                    <button type="button" class="btn-success" onclick="addOrderItem()" style="width: 100%;">
                      <i class="fas fa-plus"></i> Add
                    </button>
                  </div>
                </div>
                <small class="muted">Select a product and enter quantity to add items to order</small>
              </div>

              <div class="form-group">
                <label class="form-label"><i class="fas fa-list"></i> Order Items</label>
                <div id="orderItemsList" style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; min-height: 100px; max-height: 300px; overflow-y: auto;"></div>
                <div style="text-align: right; margin-top: 10px; font-size: 18px; font-weight: bold; color: #2c3e50;">
                  Total: <span id="orderTotal" style="color: #e74c3c;">Rs. 0.00</span>
                </div>
              </div>

              <input type="hidden" id="orderAmount" value="${escapeHTML(String(o.amount || 0))}">

              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="form-label"><i class="fas fa-calendar"></i> Order Date</label>
                    <input type="date" class="form-control" id="orderDate" value="${escapeHTML(formatDate(o.date))}" />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="form-label"><i class="fas fa-tag"></i> Status</label>
                    <select class="form-control" id="orderStatus">
                      <option value="Delivery" ${o.status === "Delivery" ? "selected" : ""}>Delivery</option>
                      <option value="Pending" ${o.status === "Pending" ? "selected" : ""}>Pending</option>
                      <option value="Completed" ${o.status === "Completed" ? "selected" : ""}>Completed</option>
                      <option value="Cancelled" ${o.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>

            </form>
          </div>

          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Cancel
            </button>
            <button class="btn-success" onclick="updateOrder('${escapeHTML(orderId)}')">
              <i class="fas fa-save"></i> Update Order
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modals-container").innerHTML = modalHTML;

    const customers = getCustomers();
    const customer = customers.find((c) => c.id === o.customerId);
    setSelectedCustomerUI(customer || null);

    renderOrderItems();
    bindCustomerSearch();
  };

  // -------- Update Order ----------
  window.updateOrder = function updateOrder(orderId) {
    const orders = getOrders();
    const idx = orders.findIndex((x) => x.id === orderId);
    if (idx === -1) return;

    const selectedCustomerId = document.getElementById("selectedCustomerId")?.value || "";
    const address = document.getElementById("orderAddress")?.value.trim() || "";
    const amount = Number(document.getElementById("orderAmount")?.value || 0);
    const status = document.getElementById("orderStatus")?.value || "Delivery";
    const dateVal = document.getElementById("orderDate")?.value || "";

    const customers = getCustomers();
    const customer = customers.find((c) => c.id === selectedCustomerId);

    if (!customer) return alert("Please select a customer");
    if (!address) return alert("Please enter delivery address");
    if (orderItems.length === 0) return alert("Please add at least one item");

    orders[idx] = {
      ...orders[idx],
      customerId: customer.id,
      customerName: customer.name,
      customerPhone1: customer.phone1 || "",
      address: address,
      items: orderItems,
      itemsCount: orderItems.length,
      amount: amount,
      status: status,
      date: dateVal ? new Date(dateVal).toISOString() : orders[idx].date,
      updatedAt: new Date().toISOString(),
    };

    setOrders(orders);
    closeModal();
    loadOrders();
    alert("Order updated successfully!");
  };

  // -------- Delete Order ----------
  window.deleteOrder = function deleteOrder(orderId) {
    if (!confirm(`Are you sure you want to delete order ${orderId}? This action cannot be undone.`)) return;

    const orders = getOrders();
    const idx = orders.findIndex(o => o.id === orderId);

    if (idx === -1) return alert("Order not found!");

    orders.splice(idx, 1);
    setOrders(orders);

    loadOrders();
    alert("Order deleted successfully!");
  };

  // -------- Change Order Status ----------
  window.changeOrderStatus = function changeOrderStatus(orderId, currentStatus) {
    const orders = getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return;

    let newStatus = currentStatus;

    if (currentStatus === "Cancelled") {
      alert("Cancelled orders cannot be changed. Please edit the order if needed.");
      return;
    }

    if (currentStatus === "Delivery") newStatus = "Pending";
    else if (currentStatus === "Pending") newStatus = "Completed";
    else if (currentStatus === "Completed") return alert("Order is already Completed. Use Edit to change if needed.");

    orders[idx] = { ...orders[idx], status: newStatus, updatedAt: new Date().toISOString() };
    setOrders(orders);
    loadOrders();
    alert(`Order ${orderId} status changed to ${newStatus}`);
  };

  // -------- Cancel Order ----------
  window.cancelOrder = function cancelOrder(orderId) {
    if (!confirm(`Are you sure you want to cancel order ${orderId}?`)) return;

    const orders = getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return;

    orders[idx] = { ...orders[idx], status: "Cancelled", updatedAt: new Date().toISOString() };
    setOrders(orders);
    loadOrders();
    alert(`Order ${orderId} has been cancelled.`);
  };

  // =====================================================================
  // ✅ RETURNS / REFUNDS (NEW)
  // =====================================================================

  // Returns table load
  window.loadReturns = function loadReturns() {
    allReturns = getReturns();
    allReturns.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    applyReturnFilters();
  };

  // Search returns
  window.searchReturns = function searchReturns() {
    const input = document.getElementById("searchReturns");
    const clearBtn = document.getElementById("clearReturnSearchBtn");

    if (!input) return;

    returnFilter.search = input.value.trim().toLowerCase();
    if (returnFilter.search) clearBtn.style.display = "block";
    else clearBtn.style.display = "none";

    applyReturnFilters();
  };

  window.clearReturnSearch = function clearReturnSearch() {
    const input = document.getElementById("searchReturns");
    const clearBtn = document.getElementById("clearReturnSearchBtn");
    if (!input) return;

    input.value = "";
    returnFilter.search = "";
    clearBtn.style.display = "none";
    applyReturnFilters();
  };

  window.filterReturns = function filterReturns() {
    const sel = document.getElementById("returnStatusFilter");
    returnFilter.status = sel ? sel.value : "";
    applyReturnFilters();
  };

  function applyReturnFilters() {
    let filtered = [...allReturns];

    if (returnFilter.search) {
      const q = returnFilter.search;
      filtered = filtered.filter(r => {
        return String(r.id || "").toLowerCase().includes(q) ||
               String(r.orderId || "").toLowerCase().includes(q) ||
               String(r.customerName || "").toLowerCase().includes(q) ||
               String(r.customerPhone1 || "").toLowerCase().includes(q) ||
               String(r.status || "").toLowerCase().includes(q);
      });
    }

    if (returnFilter.status) {
      filtered = filtered.filter(r => r.status === returnFilter.status);
    }

    renderReturnsTable(filtered);
  }

  function renderReturnsTable(returnsArr) {
    const tbody = document.getElementById("returnsTable");
    if (!tbody) return;

    if (!returnsArr.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-state">
            <i class="fas fa-undo"></i>
            <h4>No returns found</h4>
            <p>Returns/Refunds will appear here after creating them from Orders.</p>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = returnsArr.map(r => {
      let badge = "badge-warning";
      if (r.status === "Approved") badge = "badge-info";
      if (r.status === "Refunded") badge = "badge-success";
      if (r.status === "Rejected") badge = "badge-danger";

      const canApproveReject = (r.status === "Requested");
      const canRefund = (r.status === "Approved");

      return `
        <tr>
          <td>${escapeHTML(r.id)}</td>
          <td>${escapeHTML(r.orderId)}</td>
          <td>
            <strong>${escapeHTML(r.customerName || "-")}</strong>
            <div class="muted">${escapeHTML(r.customerPhone1 || "")}</div>
          </td>
          <td>Rs. ${escapeHTML(String(r.refundAmount ?? 0))}</td>
          <td>${escapeHTML(r.refundMethod || "-")}</td>
          <td><span class="badge ${badge}">${escapeHTML(r.status)}</span></td>
          <td>${escapeHTML(formatDate(r.createdAt))}</td>
          <td>
            <div class="action-buttons" style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn-action btn-view" onclick="viewReturn('${escapeHTML(r.id)}')">
                <i class="fas fa-eye"></i> View
              </button>

              <button class="btn-action btn-success" ${canApproveReject ? `onclick="approveReturn('${escapeHTML(r.id)}')"` : 'disabled style="opacity:0.6; cursor:not-allowed;"'}>
                <i class="fas fa-check"></i> Approve
              </button>

              <button class="btn-action btn-delete" ${canApproveReject ? `onclick="rejectReturn('${escapeHTML(r.id)}')"` : 'disabled style="opacity:0.6; cursor:not-allowed;"'}>
                <i class="fas fa-ban"></i> Reject
              </button>

              <button class="btn-action btn-warning" ${canRefund ? `onclick="markRefunded('${escapeHTML(r.id)}')"` : 'disabled style="opacity:0.6; cursor:not-allowed;"'}>
                <i class="fas fa-money-bill"></i> Mark Refunded
              </button>

              <button class="btn-action btn-delete" onclick="deleteReturn('${escapeHTML(r.id)}')">
                <i class="fas fa-trash"></i> Delete
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  // ✅ Create Return/Refund from an Order
  window.openReturnModal = function openReturnModal(orderId) {
    const order = getOrders().find(o => o.id === orderId);
    if (!order) return alert("Order not found!");

    if (!order.items || !order.items.length) return alert("This order has no items to return.");

    const itemsUI = order.items.map((it, idx) => `
      <div style="display:flex; gap:10px; align-items:center; padding:10px; border:1px solid #eee; border-radius:6px; margin-bottom:8px;">
        <input type="checkbox" id="retItemChk_${idx}" checked>
        <div style="flex:1;">
          <div><strong>${escapeHTML(it.name)}</strong></div>
          <div class="muted" style="font-size:12px;">
            Bought: ${escapeHTML(String(it.quantity))} ${escapeHTML(it.unit || "")}
            | Price: Rs. ${escapeHTML(String(it.price))}
          </div>
        </div>
        <div style="width:150px;">
          <label class="muted" style="font-size:12px;">Return Qty</label>
          <input type="number" class="form-control" id="retQty_${idx}" min="1" max="${escapeHTML(String(it.quantity))}" value="1">
        </div>
      </div>
    `).join("");

    const modalHTML = `
      <div class="modal active">
        <div class="modal-content" style="max-width: 800px;">
          <div class="modal-header">
            <h3><i class="fas fa-undo"></i> Return / Refund - ${escapeHTML(order.id)}</h3>
            <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
          </div>

          <div class="modal-body">
            <div style="padding:10px; background:#f8f9fa; border:1px solid #eee; border-radius:8px; margin-bottom:12px;">
              <div><strong>Customer:</strong> ${escapeHTML(order.customerName || "-")}</div>
              <div class="muted"><strong>Phone:</strong> ${escapeHTML(order.customerPhone1 || "-")}</div>
              <div class="muted"><strong>Order Amount:</strong> Rs. ${escapeHTML(String(order.amount ?? 0))}</div>
            </div>

            <div class="form-group">
              <label class="form-label"><i class="fas fa-box-open"></i> Select items to return *</label>
              ${itemsUI}
              <small class="muted">Tick the items and choose return quantity.</small>
            </div>

            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-label"><i class="fas fa-money-check"></i> Refund Method</label>
                  <select class="form-control" id="refundMethod">
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Store Credit">Store Credit</option>
                  </select>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label class="form-label"><i class="fas fa-warehouse"></i> Restock Items?</label>
                  <select class="form-control" id="restockOption">
                    <option value="yes">Yes (Add back to inventory)</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label"><i class="fas fa-comment-dots"></i> Reason *</label>
              <textarea class="form-control" id="returnReason" rows="3" placeholder="Customer reason..." required></textarea>
            </div>

            <div style="text-align:right; font-size:18px; font-weight:bold; padding:10px; background:#e8f4fd; border-radius:6px;">
              Refund Amount: <span id="refundAmountLabel">Rs. 0.00</span>
            </div>
          </div>

          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()">
              <i class="fas fa-times"></i> Close
            </button>
            <button class="btn-success" onclick="saveReturnRequest('${escapeHTML(order.id)}')">
              <i class="fas fa-save"></i> Create Return
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modals-container").innerHTML = modalHTML;

    // auto-calc refund amount
    function calcRefund() {
      let total = 0;
      order.items.forEach((it, idx) => {
        const chk = document.getElementById(`retItemChk_${idx}`);
        const qtyEl = document.getElementById(`retQty_${idx}`);
        if (!chk || !qtyEl) return;
        if (!chk.checked) return;

        const qty = Math.max(1, Math.min(Number(qtyEl.value || 1), Number(it.quantity || 1)));
        total += qty * Number(it.price || 0);
      });

      const lbl = document.getElementById("refundAmountLabel");
      if (lbl) lbl.textContent = `Rs. ${total.toFixed(2)}`;
    }

    order.items.forEach((_, idx) => {
      const chk = document.getElementById(`retItemChk_${idx}`);
      const qty = document.getElementById(`retQty_${idx}`);
      if (chk) chk.addEventListener("change", calcRefund);
      if (qty) qty.addEventListener("input", calcRefund);
    });

    calcRefund();
  };

  window.saveReturnRequest = function saveReturnRequest(orderId) {
    const order = getOrders().find(o => o.id === orderId);
    if (!order) return alert("Order not found!");

    const reason = document.getElementById("returnReason")?.value.trim() || "";
    const refundMethod = document.getElementById("refundMethod")?.value || "Cash";
    const restockOption = document.getElementById("restockOption")?.value || "yes";

    if (!reason) return alert("Please enter a reason.");

    const selectedItems = [];
    let refundAmount = 0;

    order.items.forEach((it, idx) => {
      const chk = document.getElementById(`retItemChk_${idx}`);
      const qtyEl = document.getElementById(`retQty_${idx}`);
      if (!chk || !qtyEl) return;

      if (!chk.checked) return;

      const qty = Number(qtyEl.value || 1);
      if (!qty || qty <= 0) return;

      if (qty > Number(it.quantity || 0)) {
        alert(`Return qty cannot be more than bought qty for ${it.name}`);
        return;
      }

      selectedItems.push({
        productId: it.productId,
        name: it.name,
        unit: it.unit,
        price: it.price,
        quantity: qty
      });

      refundAmount += qty * Number(it.price || 0);
    });

    if (!selectedItems.length) return alert("Please select at least one item to return.");

    const returnsArr = getReturns();
    const newReturn = {
      id: nextReturnId(returnsArr),
      orderId: order.id,
      customerId: order.customerId,
      customerName: order.customerName,
      customerPhone1: order.customerPhone1,
      items: selectedItems,
      refundAmount: refundAmount,
      refundMethod: refundMethod,
      reason: reason,
      restock: (restockOption === "yes"),
      status: "Requested",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    returnsArr.push(newReturn);
    setReturns(returnsArr);

    closeModal();
    loadReturns();
    alert(`Return created successfully! (${newReturn.id})`);
  };

  window.viewReturn = function viewReturn(returnId) {
    const r = getReturns().find(x => x.id === returnId);
    if (!r) return;

    const itemsHTML = (r.items || []).map(it => `
      <div style="padding:10px; border-bottom:1px solid #eee;">
        <strong>${escapeHTML(it.name)}</strong>
        <div class="muted" style="font-size:12px;">
          Qty: ${escapeHTML(String(it.quantity))} ${escapeHTML(it.unit || "")}
          | Price: Rs. ${escapeHTML(String(it.price))}
          | Line: Rs. ${escapeHTML(String(Number(it.quantity)*Number(it.price)))}
        </div>
      </div>
    `).join("");

    const modalHTML = `
      <div class="modal active">
        <div class="modal-content" style="max-width: 750px;">
          <div class="modal-header">
            <h3><i class="fas fa-undo"></i> Return Details - ${escapeHTML(r.id)}</h3>
            <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
          </div>
          <div class="modal-body">
            <div class="detail-row"><strong>Return ID:</strong> ${escapeHTML(r.id)}</div>
            <div class="detail-row"><strong>Order ID:</strong> ${escapeHTML(r.orderId)}</div>
            <div class="detail-row"><strong>Customer:</strong> ${escapeHTML(r.customerName || "-")}</div>
            <div class="detail-row"><strong>Phone:</strong> ${escapeHTML(r.customerPhone1 || "-")}</div>
            <div class="detail-row"><strong>Status:</strong> ${escapeHTML(r.status)}</div>
            <div class="detail-row"><strong>Refund Method:</strong> ${escapeHTML(r.refundMethod || "-")}</div>
            <div class="detail-row"><strong>Refund Amount:</strong> Rs. ${escapeHTML(String(r.refundAmount ?? 0))}</div>
            <div class="detail-row"><strong>Restock:</strong> ${r.restock ? "Yes" : "No"}</div>
            <div class="detail-row"><strong>Reason:</strong> ${escapeHTML(r.reason || "-")}</div>
            <div class="detail-row"><strong>Created:</strong> ${escapeHTML(formatDateTime(r.createdAt))}</div>
            <div class="detail-row"><strong>Updated:</strong> ${escapeHTML(formatDateTime(r.updatedAt))}</div>

            <div style="margin-top:15px; padding:12px; border:1px solid #eee; border-radius:8px; background:#f8f9fa;">
              <strong>Items:</strong>
              <div style="margin-top:10px;">
                ${itemsHTML || '<div class="muted">No items</div>'}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" onclick="closeModal()"><i class="fas fa-times"></i> Close</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("modals-container").innerHTML = modalHTML;
  };

  window.approveReturn = function approveReturn(returnId) {
    const arr = getReturns();
    const idx = arr.findIndex(x => x.id === returnId);
    if (idx === -1) return;

    if (arr[idx].status !== "Requested") return;

    arr[idx] = { ...arr[idx], status: "Approved", updatedAt: new Date().toISOString() };
    setReturns(arr);
    loadReturns();
    alert(`${returnId} approved.`);
  };

  window.rejectReturn = function rejectReturn(returnId) {
    const reason = prompt("Enter rejection note (optional):") || "";
    const arr = getReturns();
    const idx = arr.findIndex(x => x.id === returnId);
    if (idx === -1) return;

    if (arr[idx].status !== "Requested") return;

    arr[idx] = { ...arr[idx], status: "Rejected", rejectionNote: reason, updatedAt: new Date().toISOString() };
    setReturns(arr);
    loadReturns();
    alert(`${returnId} rejected.`);
  };

  window.markRefunded = function markRefunded(returnId) {
    if (!confirm(`Mark ${returnId} as Refunded?`)) return;

    const arr = getReturns();
    const idx = arr.findIndex(x => x.id === returnId);
    if (idx === -1) return;

    const r = arr[idx];
    if (r.status !== "Approved") return alert("Only Approved returns can be marked as Refunded.");

    // Restock inventory if enabled
    if (r.restock) {
      const inv = getInventory();
      (r.items || []).forEach(it => {
        const pIdx = inv.findIndex(p => p.id === it.productId);
        if (pIdx !== -1) {
          inv[pIdx] = {
            ...inv[pIdx],
            quantity: Number(inv[pIdx].quantity || 0) + Number(it.quantity || 0)
          };
        }
      });
      setInventory(inv);
    }

    arr[idx] = { ...r, status: "Refunded", refundedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setReturns(arr);
    loadReturns();
    alert(`${returnId} marked as Refunded.`);
  };

  window.deleteReturn = function deleteReturn(returnId) {
    if (!confirm(`Delete ${returnId}? This cannot be undone.`)) return;

    const arr = getReturns();
    const idx = arr.findIndex(x => x.id === returnId);
    if (idx === -1) return;

    arr.splice(idx, 1);
    setReturns(arr);
    loadReturns();
    alert(`${returnId} deleted.`);
  };

})();
