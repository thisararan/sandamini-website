// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('userEmail');
        window.location.href = 'index.html';
    }
}

// Update sidebar counts
function updateSidebarCounts() {
    // Load data
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const suppliers = JSON.parse(localStorage.getItem('suppliers')) || [];
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Update counts
    const inventoryCount = document.getElementById('inventoryCount');
    const suppliersCount = document.getElementById('suppliersCount');
    const customersCount = document.getElementById('customersCount');
    const ordersCount = document.getElementById('ordersCount');
    const salesCount = document.getElementById('salesCount');
    
    if (inventoryCount) inventoryCount.textContent = inventory.length;
    if (suppliersCount) suppliersCount.textContent = suppliers.length;
    if (customersCount) customersCount.textContent = customers.length;
    
    // Count pending and delivery orders
    const activeOrders = orders.filter(order => 
        order.status === 'Delivery' || order.status === 'Pending'
    );
    if (ordersCount) ordersCount.textContent = activeOrders.length;
    
    // Count completed orders for sales
    const completedOrders = orders.filter(order => order.status === 'Completed');
    if (salesCount) salesCount.textContent = completedOrders.length;
}

// Initialize default data
function initializeDefaultData() {
    // Initialize inventory if not exists
    if (!localStorage.getItem('inventory')) {
        const defaultInventory = [
            { 
                id: 'PROD-001', 
                name: 'Red Onions', 
                category: 'Vegetables', 
                quantity: 50, 
                price: 250, 
                unit: 'kg', 
                supplier: 'SUP-001',
                minStock: 10,
                createdAt: new Date().toISOString()
            },
            { 
                id: 'PROD-002', 
                name: 'Potatoes', 
                category: 'Vegetables', 
                quantity: 100, 
                price: 180, 
                unit: 'kg', 
                supplier: 'SUP-001',
                minStock: 20,
                createdAt: new Date().toISOString()
            },
            { 
                id: 'PROD-003', 
                name: 'Tomatoes', 
                category: 'Vegetables', 
                quantity: 30, 
                price: 320, 
                unit: 'kg', 
                supplier: 'SUP-002',
                minStock: 15,
                createdAt: new Date().toISOString()
            },
            { 
                id: 'PROD-004', 
                name: 'Carrots', 
                category: 'Vegetables', 
                quantity: 45, 
                price: 200, 
                unit: 'kg', 
                supplier: 'SUP-001',
                minStock: 10,
                createdAt: new Date().toISOString()
            },
            { 
                id: 'PROD-005', 
                name: 'Green Chilies', 
                category: 'Spices', 
                quantity: 20, 
                price: 150, 
                unit: 'kg', 
                supplier: 'SUP-002',
                minStock: 5,
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('inventory', JSON.stringify(defaultInventory));
    }
    
    // Initialize suppliers if not exists
    if (!localStorage.getItem('suppliers')) {
        const defaultSuppliers = [
            { 
                id: 'SUP-001', 
                name: 'Green Farms', 
                email: 'contact@greenfarms.lk', 
                phone: '0112345678', 
                address: 'Colombo',
                createdAt: new Date().toISOString()
            },
            { 
                id: 'SUP-002', 
                name: 'Fresh Produce Co.', 
                email: 'info@freshproduce.lk', 
                phone: '0771234567', 
                address: 'Kandy',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('suppliers', JSON.stringify(defaultSuppliers));
    }
    
    // Initialize customers if not exists
    if (!localStorage.getItem('customers')) {
        const defaultCustomers = [
            { 
                id: 'CUST-001', 
                username: 'john123',
                name: 'John Silva', 
                email: 'john@email.com', 
                phone1: '0771112233',
                address: 'Galle',
                orders: 5,
                status: 'Active',
                createdAt: new Date().toISOString()
            },
            { 
                id: 'CUST-002', 
                username: 'maria456',
                name: 'Maria Perera', 
                email: 'maria@email.com', 
                phone1: '0762223344',
                address: 'Colombo',
                orders: 3,
                status: 'Active',
                createdAt: new Date().toISOString()
            },
            { 
                id: 'CUST-003', 
                username: 'kamal789',
                name: 'Kamal Fernando', 
                email: 'kamal@email.com', 
                phone1: '0753334455',
                address: 'Kandy',
                orders: 2,
                status: 'Active',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('customers', JSON.stringify(defaultCustomers));
    }
    
    // Initialize orders if not exists
    if (!localStorage.getItem('orders')) {
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        const defaultOrders = [
            {
                id: 'ORD-0001',
                customerId: 'CUST-001',
                customerName: 'John Silva',
                customerPhone1: '0771112233',
                address: 'Galle',
                items: [
                    { productId: 'PROD-001', name: 'Red Onions', quantity: 5, price: 250, unit: 'kg' },
                    { productId: 'PROD-002', name: 'Potatoes', quantity: 10, price: 180, unit: 'kg' }
                ],
                itemsCount: 2,
                amount: 3050,
                date: today.toISOString(),
                status: 'Completed',
                createdAt: today.toISOString()
            },
            {
                id: 'ORD-0002',
                customerId: 'CUST-002',
                customerName: 'Maria Perera',
                customerPhone1: '0762223344',
                address: 'Colombo',
                items: [
                    { productId: 'PROD-003', name: 'Tomatoes', quantity: 3, price: 320, unit: 'kg' },
                    { productId: 'PROD-004', name: 'Carrots', quantity: 5, price: 200, unit: 'kg' }
                ],
                itemsCount: 2,
                amount: 1960,
                date: yesterday.toISOString(),
                status: 'Completed',
                createdAt: yesterday.toISOString()
            },
            {
                id: 'ORD-0003',
                customerId: 'CUST-003',
                customerName: 'Kamal Fernando',
                customerPhone1: '0753334455',
                address: 'Kandy',
                items: [
                    { productId: 'PROD-001', name: 'Red Onions', quantity: 8, price: 250, unit: 'kg' },
                    { productId: 'PROD-005', name: 'Green Chilies', quantity: 2, price: 150, unit: 'kg' }
                ],
                itemsCount: 2,
                amount: 2300,
                date: today.toISOString(),
                status: 'Delivery',
                createdAt: today.toISOString()
            }
        ];
        localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
    
    // Initialize sales if not exists
    if (!localStorage.getItem('sales')) {
        localStorage.setItem('sales', JSON.stringify([]));
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    //initializeDefaultData();
    updateSidebarCounts();
});

// Helper functions
function formatCurrency(amount) {
    return 'Rs. ' + Number(amount).toLocaleString('si-LK');
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    
    return date.toLocaleDateString('si-LK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    
    return date.toLocaleDateString('si-LK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Generate next ID
function generateNextId(prefix, items) {
    let maxNum = 0;
    items.forEach(item => {
        const match = item.id?.match(new RegExp(`^${prefix}-(\\d+)$`, 'i'));
        if (match) {
            const num = parseInt(match[1]);
            if (num > maxNum) maxNum = num;
        }
    });
    return `${prefix}-${String(maxNum + 1).padStart(4, '0')}`;
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                display: flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                z-index: 9999;
                animation: slideIn 0.3s ease;
                font-weight: 600;
                max-width: 400px;
            }
            .notification-success {
                background: #28a745;
                color: white;
            }
            .notification-error {
                background: #dc3545;
                color: white;
            }
            .notification-warning {
                background: #ffc107;
                color: #212529;
            }
            .notification button {
                background: transparent;
                border: none;
                color: inherit;
                cursor: pointer;
                padding: 0;
                margin-left: 10px;
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Escape HTML
function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}