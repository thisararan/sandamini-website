// Dashboard Functions
function updateDashboardStats() {
    // Load data from localStorage
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const sales = JSON.parse(localStorage.getItem('sales')) || [];
    
    // Update stats
    document.getElementById('statProducts').textContent = inventory.length;
    document.getElementById('statCustomers').textContent = customers.length;
    
    const pendingOrders = orders.filter(order => order.status === 'pending');
    document.getElementById('statOrders').textContent = pendingOrders.length;
    
    const totalRevenue = sales.reduce((sum, sale) => sum + (sale.total || 0), 0);
    document.getElementById('statRevenue').textContent = `Rs. ${totalRevenue.toLocaleString()}`;
    
    // Update sidebar badges
    document.getElementById('inventoryCount').textContent = inventory.length;
    document.getElementById('suppliersCount').textContent = JSON.parse(localStorage.getItem('suppliers') || '[]').length;
    document.getElementById('customersCount').textContent = customers.length;
    document.getElementById('ordersCount').textContent = pendingOrders.length;
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateDashboardStats();
});