// Sales Management System
let currentFilter = 'today';
let allSales = [];
let filteredSales = [];

// Main initialization
function initSales() {
    loadAllSales();
    updateDashboard();
    renderSalesTable();
    updateStatsCards();
}

// Load all sales data from orders
function loadAllSales() {
    const orders = getOrders();
    
    // Filter only completed orders (sales)
    const completedOrders = orders.filter(order => order.status === 'Completed');
    
    if (completedOrders.length === 0) {
        // If no completed orders, show empty state
        allSales = [];
        filteredSales = [];
        return;
    }
    
    // Convert completed orders to sales format
    allSales = completedOrders.map(order => {
        const dateObj = new Date(order.date || order.createdAt);
        return {
            id: order.id,
            customerName: order.customerName || 'Unknown Customer',
            amount: order.amount || 0,
            date: formatDate(dateObj),
            time: formatTime(dateObj),
            status: 'completed',
            itemsCount: order.itemsCount || 0,
            items: order.items || [],
            address: order.address || '',
            phone: order.customerPhone1 || ''
        };
    });
    
    // Apply current filter
    filteredSales = filterSalesByPeriod(allSales, currentFilter);
}

// Get orders from localStorage
function getOrders() {
    try {
        const orders = localStorage.getItem('orders');
        return orders ? JSON.parse(orders) : [];
    } catch {
        return [];
    }
}

// Format date to YYYY-MM-DD
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Format time to HH:MM
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// Filter sales by period
function filterSalesByPeriod(sales, period) {
    const now = new Date();
    
    switch(period) {
        case 'today':
            const today = formatDate(now);
            return sales.filter(sale => sale.date === today);
        
        case 'yesterday':
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            return sales.filter(sale => sale.date === formatDate(yesterday));
            
        case 'week':
            const weekAgo = new Date(now);
            weekAgo.setDate(weekAgo.getDate() - 7);
            const weekAgoStr = formatDate(weekAgo);
            return sales.filter(sale => sale.date >= weekAgoStr);
            
        case 'month':
            const currentMonth = now.getMonth();
            const currentYear = now.getFullYear();
            return sales.filter(sale => {
                const saleDate = new Date(sale.date);
                return saleDate.getMonth() === currentMonth && 
                       saleDate.getFullYear() === currentYear;
            });
            
        case 'year':
            const currentYearOnly = now.getFullYear();
            return sales.filter(sale => {
                const saleDate = new Date(sale.date);
                return saleDate.getFullYear() === currentYearOnly;
            });
            
        case 'all':
        default:
            return [...sales];
    }
}

// Update dashboard
function updateDashboard() {
    const periodLabels = {
        'today': 'Today',
        'yesterday': 'Yesterday',
        'week': 'This Week',
        'month': 'This Month',
        'year': 'This Year',
        'all': 'All Time',
        'custom': 'Custom Range'
    };
    
    const periodElement = document.getElementById('periodLabel');
    if (periodElement) {
        periodElement.textContent = periodLabels[currentFilter] || 'Today';
    }
}

// Render sales table
function renderSalesTable() {
    const tableBody = document.getElementById('salesTable');
    if (!tableBody) return;
    
    if (filteredSales.length === 0) {
        const message = currentFilter === 'all' 
            ? 'No completed orders found. Mark orders as "Completed" to see sales data.' 
            : `No sales data found for ${currentFilter} period.`;
            
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="fas fa-chart-line"></i>
                    <h4>No sales data</h4>
                    <p>${message}</p>
                </td>
            </tr>
        `;
        return;
    }
    
    // Sort by date (newest first)
    filteredSales.sort((a, b) => {
        const dateA = new Date(a.date + ' ' + a.time);
        const dateB = new Date(b.date + ' ' + b.time);
        return dateB - dateA;
    });
    
    tableBody.innerHTML = filteredSales.map(sale => `
        <tr>
            <td>
                <i class="fas fa-hashtag" style="color: var(--primary-orange); margin-right: 8px;"></i>
                <strong>${sale.id}</strong>
            </td>
            <td>
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-user" style="color: var(--text-light); margin-right: 8px;"></i>
                    <div>
                        <div><strong>${escapeHTML(sale.customerName)}</strong></div>
                        <small>${escapeHTML(sale.phone || '')}</small>
                    </div>
                </div>
            </td>
            <td>
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-rupee-sign" style="color: var(--success); margin-right: 5px;"></i>
                    <div>
                        <div><strong>Rs. ${sale.amount.toLocaleString()}</strong></div>
                        <small style="color: var(--text-light);">${sale.itemsCount} items</small>
                    </div>
                </div>
            </td>
            <td>
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-calendar" style="color: var(--text-light); margin-right: 8px;"></i>
                    <div>
                        <div>${formatDisplayDate(sale.date)}</div>
                        <small style="color: var(--text-light);">${sale.time}</small>
                    </div>
                </div>
            </td>
            <td>
                <span class="badge badge-success">
                    <i class="fas fa-check-circle"></i>
                    Completed
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-view" onclick="viewSaleDetails('${sale.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Escape HTML function
function escapeHTML(str) {
    return String(str || "")
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Format date for display
function formatDisplayDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        weekday: 'short'
    };
    return date.toLocaleDateString('en-US', options);
}

// Update stats cards
function updateStatsCards() {
    if (filteredSales.length === 0) {
        document.getElementById('totalOrders').textContent = '0';
        document.getElementById('totalRevenue').textContent = 'Rs. 0';
        document.getElementById('avgSale').textContent = 'Rs. 0';
        document.getElementById('totalItems').textContent = '0 items';
        return;
    }
    
    const totalSales = filteredSales.length;
    const totalRevenue = filteredSales.reduce((sum, sale) => sum + (sale.amount || 0), 0);
    const avgOrder = totalSales > 0 ? Math.round(totalRevenue / totalSales) : 0;
    const totalItems = filteredSales.reduce((sum, sale) => sum + (sale.itemsCount || 0), 0);
    
    // Calculate change from previous period
    const previousPeriodSales = calculatePreviousPeriodSales();
    const salesChange = calculatePercentageChange(totalSales, previousPeriodSales.sales);
    const revenueChange = calculatePercentageChange(totalRevenue, previousPeriodSales.revenue);
    
    // Update DOM elements
    document.getElementById('totalOrders').textContent = totalSales;
    document.getElementById('totalRevenue').textContent = `Rs. ${totalRevenue.toLocaleString()}`;
    document.getElementById('avgSale').textContent = `Rs. ${avgOrder.toLocaleString()}`;
    document.getElementById('totalItems').textContent = `${totalItems} items`;
    
    const salesChangeEl = document.getElementById('ordersChange');
    const revenueChangeEl = document.getElementById('revenueChange');
    
    salesChangeEl.textContent = `${salesChange >= 0 ? '+' : ''}${salesChange}%`;
    revenueChangeEl.textContent = `${revenueChange >= 0 ? '+' : ''}${revenueChange}%`;
    
    // Set color based on change
    salesChangeEl.style.color = salesChange >= 0 ? 'var(--success)' : 'var(--danger)';
    revenueChangeEl.style.color = revenueChange >= 0 ? 'var(--success)' : 'var(--danger)';
}

// Calculate previous period sales for comparison
function calculatePreviousPeriodSales() {
    const now = new Date();
    let startDate, endDate;
    
    switch(currentFilter) {
        case 'today':
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            startDate = endDate = formatDate(yesterday);
            break;
            
        case 'yesterday':
            const dayBefore = new Date(now);
            dayBefore.setDate(dayBefore.getDate() - 2);
            startDate = endDate = formatDate(dayBefore);
            break;
            
        case 'week':
            const lastWeekStart = new Date(now);
            lastWeekStart.setDate(lastWeekStart.getDate() - 14);
            const lastWeekEnd = new Date(now);
            lastWeekEnd.setDate(lastWeekEnd.getDate() - 7);
            startDate = formatDate(lastWeekStart);
            endDate = formatDate(lastWeekEnd);
            break;
            
        case 'month':
            const lastMonth = new Date(now);
            lastMonth.setMonth(lastMonth.getMonth() - 1);
            const lastMonthStart = new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1);
            const lastMonthEnd = new Date(lastMonth.getFullYear(), lastMonth.getMonth() + 1, 0);
            startDate = formatDate(lastMonthStart);
            endDate = formatDate(lastMonthEnd);
            break;
            
        case 'year':
            const lastYear = new Date(now);
            lastYear.setFullYear(lastYear.getFullYear() - 1);
            startDate = formatDate(new Date(lastYear.getFullYear(), 0, 1));
            endDate = formatDate(new Date(lastYear.getFullYear(), 11, 31));
            break;
            
        default:
            return { sales: 0, revenue: 0 };
    }
    
    const previousSales = allSales.filter(sale => {
        return sale.date >= startDate && sale.date <= endDate;
    });
    
    return {
        sales: previousSales.length,
        revenue: previousSales.reduce((sum, sale) => sum + (sale.amount || 0), 0)
    };
}

// Calculate percentage change
function calculatePercentageChange(current, previous) {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - previous) / previous) * 100);
}

// Filter sales
function filterSales(period) {
    currentFilter = period;
    
    // Update active button
    document.querySelectorAll('.btn-date-filter').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(period)) {
            btn.classList.add('active');
        }
    });
    
    // Filter and update
    filteredSales = filterSalesByPeriod(allSales, period);
    updateDashboard();
    renderSalesTable();
    updateStatsCards();
}

// Filter by date range
function filterByDateRange() {
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;
    
    if (!start || !end) return;
    
    if (new Date(start) > new Date(end)) {
        showNotification('Start date cannot be after end date', 'error');
        return;
    }
    
    filteredSales = allSales.filter(sale => sale.date >= start && sale.date <= end);
    currentFilter = 'custom';
    
    document.querySelectorAll('.btn-date-filter').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById('periodLabel').textContent = `Custom: ${formatDisplayDate(start)} to ${formatDisplayDate(end)}`;
    
    renderSalesTable();
    updateStatsCards();
}

// Search sales
function searchSales() {
    const searchInput = document.getElementById('searchSales');
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    if (!searchTerm) {
        filteredSales = filterSalesByPeriod(allSales, currentFilter);
    } else {
        filteredSales = filterSalesByPeriod(allSales, currentFilter).filter(sale => 
            sale.id.toLowerCase().includes(searchTerm) ||
            sale.customerName.toLowerCase().includes(searchTerm) ||
            sale.amount.toString().includes(searchTerm) ||
            sale.date.includes(searchTerm) ||
            sale.time.includes(searchTerm) ||
            (sale.phone && sale.phone.toLowerCase().includes(searchTerm))
        );
    }
    
    renderSalesTable();
    updateStatsCards();
}

// Load sales
function loadSales() {
    loadAllSales();
    updateDashboard();
    renderSalesTable();
    updateStatsCards();
    showNotification('Sales data updated!', 'success');
}

// View sale details
function viewSaleDetails(saleId) {
    const sale = allSales.find(s => s.id === saleId);
    if (!sale) return;
    
    // Create modal HTML
    const modalHTML = `
        <div class="modal active">
            <div class="modal-content" style="max-width: 700px;">
                <div class="modal-header">
                    <h3><i class="fas fa-receipt"></i> Sale Details</h3>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <div class="customer-details">
                        <div class="detail-row">
                            <strong>Sale ID:</strong> ${escapeHTML(sale.id)}
                        </div>
                        <div class="detail-row">
                            <strong>Customer:</strong> ${escapeHTML(sale.customerName)}
                        </div>
                        <div class="detail-row">
                            <strong>Phone:</strong> ${escapeHTML(sale.phone || 'N/A')}
                        </div>
                        <div class="detail-row">
                            <strong>Delivery Address:</strong> ${escapeHTML(sale.address || 'N/A')}
                        </div>
                        <div class="detail-row">
                            <strong>Date & Time:</strong> ${formatDisplayDate(sale.date)} at ${sale.time}
                        </div>
                        
                        <div class="detail-row">
                            <strong>Items (${sale.itemsCount}):</strong>
                            <div style="margin-top: 10px; max-height: 200px; overflow-y: auto;">
                                ${sale.items && sale.items.length > 0 ? sale.items.map(item => `
                                    <div style="padding: 10px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between;">
                                        <div>
                                            <strong>${escapeHTML(item.name)}</strong><br>
                                            <small>${item.quantity} ${item.unit || 'units'} × Rs. ${item.price}</small>
                                        </div>
                                        <div>Rs. ${item.quantity * item.price}</div>
                                    </div>
                                `).join('') : '<div>No items found</div>'}
                            </div>
                        </div>
                        
                        <div class="detail-row" style="background: #e8f4fd; font-size: 18px; font-weight: bold;">
                            <strong>Total Amount:</strong> Rs. ${sale.amount.toLocaleString()}
                        </div>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to container
    const modalsContainer = document.getElementById('modals-container');
    if (modalsContainer) {
        modalsContainer.innerHTML = modalHTML;
    }
}

// Close modal
function closeModal() {
    const modalsContainer = document.getElementById('modals-container');
    if (modalsContainer) {
        modalsContainer.innerHTML = '';
    }
}

// Export functions
function exportSales(format) {
    if (filteredSales.length === 0) {
        showNotification('No sales data to export!', 'warning');
        return;
    }
    
    switch(format) {
        case 'csv':
            exportToCSV();
            break;
        case 'excel':
            exportToExcel();
            break;
        case 'pdf':
            exportPDF();
            break;
        case 'print':
            window.print();
            break;
    }
}

function exportToCSV() {
    let csv = 'Sale ID,Customer,Phone,Amount (Rs.),Date,Time,Items Count\n';
    filteredSales.forEach(sale => {
        csv += `${sale.id},"${sale.customerName}","${sale.phone || ''}",${sale.amount},${sale.date},${sale.time},${sale.itemsCount}\n`;
    });
    
    const today = formatDate(new Date());
    downloadFile(csv, `sales_${currentFilter}_${today}.csv`, 'text/csv');
    showNotification('CSV exported successfully!', 'success');
}

function exportToExcel() {
    let html = `
        <html xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]>
            <xml>
                <x:ExcelWorkbook>
                    <x:ExcelWorksheets>
                        <x:ExcelWorksheet>
                            <x:Name>Sales Report</x:Name>
                            <x:WorksheetOptions>
                                <x:DisplayGridlines/>
                            </x:WorksheetOptions>
                        </x:ExcelWorksheet>
                    </x:ExcelWorksheets>
                </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
                table { border-collapse: collapse; width: 100%; font-family: Arial; }
                th { background: #ff6b35; color: white; padding: 12px; border: 1px solid #ddd; }
                td { padding: 10px; border: 1px solid #ddd; }
                .total { background: #2ecc71; color: white; font-weight: bold; }
                .header { background: #f8f9fa; padding: 20px; text-align: center; }
            </style>
        </head>
        <body>
            <div class="header">
                <h2>Sadamini Products - Sales Report (${currentFilter.toUpperCase()})</h2>
                <p>Generated on: ${new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })}</p>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Sale ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Amount (Rs.)</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Items Count</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    let totalRevenue = 0;
    let totalItems = 0;
    filteredSales.forEach(sale => {
        totalRevenue += sale.amount;
        totalItems += sale.itemsCount || 0;
        html += `
            <tr>
                <td>${sale.id}</td>
                <td>${escapeHTML(sale.customerName)}</td>
                <td>${sale.phone || '-'}</td>
                <td>${sale.amount.toLocaleString()}</td>
                <td>${sale.date}</td>
                <td>${sale.time}</td>
                <td>${sale.itemsCount || 0}</td>
            </tr>
        `;
    });
    
    html += `
                <tr class="total">
                    <td colspan="3">TOTAL</td>
                    <td>Rs. ${totalRevenue.toLocaleString()}</td>
                    <td colspan="2">${filteredSales.length} Sales</td>
                    <td>${totalItems} Items</td>
                </tr>
            </tbody>
            </table>
        </body>
        </html>
    `;
    
    const today = formatDate(new Date());
    downloadFile(html, `sales_${currentFilter}_${today}.xls`, 'application/vnd.ms-excel');
    showNotification('Excel exported successfully!', 'success');
}

// PDF Export
function exportPDF() {
    if (filteredSales.length === 0) {
        showNotification('No sales data to export as PDF!', 'warning');
        return;
    }
    
    const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.amount, 0);
    const totalItems = filteredSales.reduce((sum, sale) => sum + (sale.itemsCount || 0), 0);
    
    const pdfHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sales Report - Sadamini Products</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #ff6b35; padding-bottom: 20px; }
                .company-name { color: #ff6b35; font-size: 32px; font-weight: bold; margin: 0; }
                .report-title { color: #2c3e50; font-size: 24px; margin: 10px 0; }
                .report-meta { color: #7f8c8d; font-size: 14px; }
                table { width: 100%; border-collapse: collapse; margin: 30px 0; }
                th { background: #ff6b35; color: white; padding: 15px; text-align: left; border: 1px solid #e85a28; }
                td { padding: 12px; border: 1px solid #ddd; }
                .total-row { background: #2ecc71; color: white; font-weight: bold; }
                .summary { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 30px 0; }
                .summary-item { display: flex; justify-content: space-between; margin-bottom: 10px; }
                .summary-label { font-weight: bold; color: #2c3e50; }
                .summary-value { color: #27ae60; font-weight: bold; }
                @media print {
                    .no-print { display: none; }
                    body { padding: 20px; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1 class="company-name">Sadamini Products</h1>
                <h2 class="report-title">Sales Report - ${currentFilter.toUpperCase()}</h2>
                <p class="report-meta">
                    Generated: ${new Date().toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}<br>
                    Period: ${currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)}
                </p>
            </div>
            
            <div class="summary">
                <h3>Summary</h3>
                <div class="summary-item">
                    <span class="summary-label">Total Sales:</span>
                    <span class="summary-value">${filteredSales.length}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Total Revenue:</span>
                    <span class="summary-value">Rs. ${totalRevenue.toLocaleString()}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Total Items Sold:</span>
                    <span class="summary-value">${totalItems}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Average Order Value:</span>
                    <span class="summary-value">Rs. ${filteredSales.length > 0 ? Math.round(totalRevenue / filteredSales.length).toLocaleString() : 0}</span>
                </div>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Sale ID</th>
                        <th>Customer</th>
                        <th>Amount (Rs.)</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Items</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredSales.map(sale => `
                        <tr>
                            <td>${sale.id}</td>
                            <td>${escapeHTML(sale.customerName)}</td>
                            <td>${sale.amount.toLocaleString()}</td>
                            <td>${sale.date}</td>
                            <td>${sale.time}</td>
                            <td>${sale.itemsCount || 0}</td>
                        </tr>
                    `).join('')}
                    <tr class="total-row">
                        <td colspan="2">TOTAL</td>
                        <td>Rs. ${totalRevenue.toLocaleString()}</td>
                        <td colspan="2">${filteredSales.length} Sales</td>
                        <td>${totalItems} Items</td>
                    </tr>
                </tbody>
            </table>
            
            <div style="text-align: center; margin-top: 50px;" class="no-print">
                <button onclick="window.print()" style="
                    background: #ff6b35;
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                    margin-right: 10px;
                ">
                    Print Report
                </button>
                <button onclick="window.close()" style="
                    background: #95a5a6;
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                ">
                    Close Window
                </button>
            </div>
        </body>
        </html>
    `;
    
    const pdfWindow = window.open('', '_blank');
    pdfWindow.document.write(pdfHTML);
    pdfWindow.document.close();
}

// Helper function to download files
function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.sales-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `sales-notification sales-notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'warning' ? '#ffc107' : '#dc3545'};
        color: ${type === 'warning' ? '#212529' : 'white'};
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: bold;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add slideIn animation
    const style = document.createElement('style');
    style.textContent = `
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
    
    initSales();
});

// Add this function to update sales when orders change
function updateSalesFromOrders() {
    loadAllSales();
    updateDashboard();
    renderSalesTable();
    updateStatsCards();
}