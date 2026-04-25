// js/api.js
const API_BASE = "http://localhost:8080/api";

async function apiFetch(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const json = await res.json().catch(() => ({}));

  // ApiResponse wrapper: { success, message, data }
  if (!res.ok || json.success === false) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  return json.data;
}

// ---------- Customers ----------
window.API = {
  // customers
  getCustomers: () => apiFetch("/customers"),
  createCustomer: (payload) => apiFetch("/customers", { method: "POST", body: JSON.stringify(payload) }),
  updateCustomer: (id, payload) => apiFetch(`/customers/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteCustomer: (id) => apiFetch(`/customers/${id}`, { method: "DELETE" }),

  // inventory/products
  getProducts: () => apiFetch("/products"),
  createProduct: (payload) => apiFetch("/products", { method: "POST", body: JSON.stringify(payload) }),
  updateProduct: (id, payload) => apiFetch(`/products/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteProduct: (id) => apiFetch(`/products/${id}`, { method: "DELETE" }),

  // orders
  getOrders: () => apiFetch("/orders"),
  createOrder: (payload) => apiFetch("/orders", { method: "POST", body: JSON.stringify(payload) }),
  updateOrderStatus: (id, status) =>
    apiFetch(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  deleteOrder: (id) => apiFetch(`/orders/${id}`, { method: "DELETE" }),

  // returns 
  getReturns: () => apiFetch("/returns"),
  createReturn: (payload) => apiFetch("/returns", { method: "POST", body: JSON.stringify(payload) }),
  updateReturnStatus: (id, status) =>
    apiFetch(`/returns/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  deleteReturn: (id) => apiFetch(`/returns/${id}`, { method: "DELETE" }),
};