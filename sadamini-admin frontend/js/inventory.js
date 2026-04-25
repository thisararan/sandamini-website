// Initialize Demo Inventory with all products and packet sizes
function initializeDemoInventory() {
    const demoProducts = [
        // Masala Peanut variants
        { id: 'PROD-001', name: 'Masala Peanut', category: 'Peanuts', packetSize: '100g', quantity: 50, price: 150, image: null, description: 'Spicy masala coated peanuts' },
        { id: 'PROD-002', name: 'Masala Peanut', category: 'Peanuts', packetSize: '250g', quantity: 30, price: 350, image: null, description: 'Spicy masala coated peanuts' },
        { id: 'PROD-003', name: 'Masala Peanut', category: 'Peanuts', packetSize: '500g', quantity: 20, price: 650, image: null, description: 'Spicy masala coated peanuts' },
        { id: 'PROD-004', name: 'Masala Peanut', category: 'Peanuts', packetSize: '1kg', quantity: 15, price: 1200, image: null, description: 'Spicy masala coated peanuts' },
        
        // Jambo Peanut variants
        { id: 'PROD-005', name: 'Jambo Peanut', category: 'Peanuts', packetSize: '100g', quantity: 45, price: 160, image: null, description: 'Large size jumbo peanuts' },
        { id: 'PROD-006', name: 'Jambo Peanut', category: 'Peanuts', packetSize: '250g', quantity: 25, price: 370, image: null, description: 'Large size jumbo peanuts' },
        { id: 'PROD-007', name: 'Jambo Peanut', category: 'Peanuts', packetSize: '500g', quantity: 18, price: 680, image: null, description: 'Large size jumbo peanuts' },
        { id: 'PROD-008', name: 'Jambo Peanut', category: 'Peanuts', packetSize: '1kg', quantity: 12, price: 1250, image: null, description: 'Large size jumbo peanuts' },
        
        // Spicy Peanut variants
        { id: 'PROD-009', name: 'Spicy Peanut', category: 'Peanuts', packetSize: '100g', quantity: 40, price: 155, image: null, description: 'Extra spicy peanuts' },
        { id: 'PROD-010', name: 'Spicy Peanut', category: 'Peanuts', packetSize: '250g', quantity: 28, price: 360, image: null, description: 'Extra spicy peanuts' },
        { id: 'PROD-011', name: 'Spicy Peanut', category: 'Peanuts', packetSize: '500g', quantity: 22, price: 670, image: null, description: 'Extra spicy peanuts' },
        { id: 'PROD-012', name: 'Spicy Peanut', category: 'Peanuts', packetSize: '1kg', quantity: 10, price: 1230, image: null, description: 'Extra spicy peanuts' },
        
        // Murukku Bites variants
        { id: 'PROD-013', name: 'Murukku Bites', category: 'Bites', packetSize: '100g', quantity: 35, price: 140, image: null, description: 'Crunchy murukku bites' },
        { id: 'PROD-014', name: 'Murukku Bites', category: 'Bites', packetSize: '250g', quantity: 20, price: 330, image: null, description: 'Crunchy murukku bites' },
        { id: 'PROD-015', name: 'Murukku Bites', category: 'Bites', packetSize: '500g', quantity: 15, price: 620, image: null, description: 'Crunchy murukku bites' },
        { id: 'PROD-016', name: 'Murukku Bites', category: 'Bites', packetSize: '1kg', quantity: 8, price: 1150, image: null, description: 'Crunchy murukku bites' },
        
        // Mixture Bites variants
        { id: 'PROD-017', name: 'Mixture Bites', category: 'Bites', packetSize: '100g', quantity: 38, price: 145, image: null, description: 'Mixed savory snacks' },
        { id: 'PROD-018', name: 'Mixture Bites', category: 'Bites', packetSize: '250g', quantity: 24, price: 340, image: null, description: 'Mixed savory snacks' },
        { id: 'PROD-019', name: 'Mixture Bites', category: 'Bites', packetSize: '500g', quantity: 16, price: 640, image: null, description: 'Mixed savory snacks' },
        { id: 'PROD-020', name: 'Mixture Bites', category: 'Bites', packetSize: '1kg', quantity: 9, price: 1180, image: null, description: 'Mixed savory snacks' },
        
        // Dhal Bites variants
        { id: 'PROD-021', name: 'Dhal Bites', category: 'Bites', packetSize: '100g', quantity: 42, price: 135, image: null, description: 'Crispy dhal mixture' },
        { id: 'PROD-022', name: 'Dhal Bites', category: 'Bites', packetSize: '250g', quantity: 26, price: 320, image: null, description: 'Crispy dhal mixture' },
        { id: 'PROD-023', name: 'Dhal Bites', category: 'Bites', packetSize: '500g', quantity: 19, price: 600, image: null, description: 'Crispy dhal mixture' },
        { id: 'PROD-024', name: 'Dhal Bites', category: 'Bites', packetSize: '1kg', quantity: 11, price: 1100, image: null, description: 'Crispy dhal mixture' },
        
        // Konda Kadala Bites variants
        { id: 'PROD-025', name: 'Konda Kadala Bites', category: 'Bites', packetSize: '100g', quantity: 33, price: 150, image: null, description: 'Roasted chickpea snack' },
        { id: 'PROD-026', name: 'Konda Kadala Bites', category: 'Bites', packetSize: '250g', quantity: 21, price: 350, image: null, description: 'Roasted chickpea snack' },
        { id: 'PROD-027', name: 'Konda Kadala Bites', category: 'Bites', packetSize: '500g', quantity: 14, price: 660, image: null, description: 'Roasted chickpea snack' },
        { id: 'PROD-028', name: 'Konda Kadala Bites', category: 'Bites', packetSize: '1kg', quantity: 7, price: 1220, image: null, description: 'Roasted chickpea snack' }
    ];
    
    localStorage.setItem('inventory', JSON.stringify(demoProducts));
}

// Get all custom categories
function getCustomCategories() {
    const categories = JSON.parse(localStorage.getItem('customCategories')) || [];
    return ['Peanuts', 'Bites', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Spices', 'Other', ...categories];
}

// Save custom category
function saveCustomCategory(categoryName) {
    const categories = JSON.parse(localStorage.getItem('customCategories')) || [];
    if (!categories.includes(categoryName)) {
        categories.push(categoryName);
        localStorage.setItem('customCategories', JSON.stringify(categories));
    }
}

// Load Inventory
function loadInventory() {
    const table = document.getElementById('inventoryTable');
    if (!table) return;
    
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    
    if (inventory.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <h4>No products found</h4>
                    <p>Add your first product to get started</p>
                    <button class="btn-primary" onclick="showAddProductModal()">
                        <i class="fas fa-plus"></i> Add Product
                    </button>
                </td>
            </tr>
        `;
        return;
    }
    
    table.innerHTML = inventory.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>
                ${product.image ? `<img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; cursor: pointer;" onclick="viewProductImage('${product.id}')">` : '<i class="fas fa-image" style="font-size: 30px; color: #ccc;"></i>'}
            </td>
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td><span class="product-variant">${product.packetSize}</span></td>
            <td>${product.quantity} packets</td>
            <td>Rs. ${product.price.toLocaleString()}</td>
            <td>
                <span class="badge ${product.quantity > 10 ? 'badge-success' : product.quantity > 0 ? 'badge-warning' : 'badge-danger'}">
                    ${product.quantity > 10 ? 'In Stock' : product.quantity > 0 ? 'Low Stock' : 'Out of Stock'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-edit" onclick="editProduct('${product.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteProduct('${product.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Search Products
function searchProducts() {
    const searchTerm = document.getElementById('searchProducts').value.toLowerCase();
    const table = document.getElementById('inventoryTable');
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    
    if (!table) return;
    
    const filtered = inventory.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.id.toLowerCase().includes(searchTerm) ||
        product.packetSize.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    <i class="fas fa-search"></i>
                    <h4>No matching products</h4>
                    <p>Try a different search term</p>
                </td>
            </tr>
        `;
        return;
    }
    
    table.innerHTML = filtered.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>
                ${product.image ? `<img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; cursor: pointer;" onclick="viewProductImage('${product.id}')">` : '<i class="fas fa-image" style="font-size: 30px; color: #ccc;"></i>'}
            </td>
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td><span class="product-variant">${product.packetSize}</span></td>
            <td>${product.quantity} packets</td>
            <td>Rs. ${product.price.toLocaleString()}</td>
            <td>
                <span class="badge ${product.quantity > 10 ? 'badge-success' : product.quantity > 0 ? 'badge-warning' : 'badge-danger'}">
                    ${product.quantity > 10 ? 'In Stock' : product.quantity > 0 ? 'Low Stock' : 'Out of Stock'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-edit" onclick="editProduct('${product.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteProduct('${product.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Handle Image Upload
function handleImageUpload(inputId, previewId) {
    const input = document.getElementById(inputId);
    const file = input.files[0];
    
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            alert('Image size should be less than 2MB');
            input.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById(previewId);
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 8px;">
                <button type="button" class="btn-secondary" style="margin-top: 10px;" onclick="removeImage('${inputId}', '${previewId}')">
                    <i class="fas fa-times"></i> Remove Image
                </button>
            `;
        };
        reader.readAsDataURL(file);
    }
}

// Remove Image
function removeImage(inputId, previewId) {
    document.getElementById(inputId).value = '';
    document.getElementById(previewId).innerHTML = '<p style="color: #999;">No image selected</p>';
}

// View Product Image
function viewProductImage(productId) {
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const product = inventory.find(p => p.id === productId);
    
    if (!product || !product.image) return;
    
    const modalHTML = `
        <div class="modal active" id="view-image-modal" onclick="closeModal()">
            <div class="modal-content" style="max-width: 800px;" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h3><i class="fas fa-image"></i> ${product.name} (${product.packetSize})</h3>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body" style="text-align: center;">
                    <img src="${product.image}" alt="${product.name}" style="max-width: 100%; max-height: 70vh; border-radius: 8px;">
                    <div style="margin-top: 20px; text-align: left;">
                        <p><strong>Category:</strong> ${product.category}</p>
                        <p><strong>Packet Size:</strong> ${product.packetSize}</p>
                        <p><strong>Price:</strong> Rs. ${product.price.toLocaleString()}</p>
                        <p><strong>Stock:</strong> ${product.quantity} packets</p>
                        ${product.description ? `<p><strong>Description:</strong> ${product.description}</p>` : ''}
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
}

// Toggle Custom Category Input
function toggleCustomCategory() {
    const select = document.getElementById('product-category');
    const customInput = document.getElementById('custom-category');
    
    if (select.value === 'custom') {
        customInput.style.display = 'block';
        customInput.required = true;
    } else {
        customInput.style.display = 'none';
        customInput.required = false;
        customInput.value = '';
    }
}

// Show Add Product Modal
function showAddProductModal() {
    const categories = getCustomCategories();
    const categoryOptions = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    
    const modalHTML = `
        <div class="modal active" id="add-product-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-box"></i> Add New Product</h3>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <form id="add-product-form" onsubmit="event.preventDefault(); saveProduct();">
                        <div class="form-group">
                            <label for="product-image" class="form-label">Product Image</label>
                            <input type="file" class="form-control" id="product-image" accept="image/*" onchange="handleImageUpload('product-image', 'image-preview')">
                            <div id="image-preview" style="margin-top: 10px; padding: 20px; border: 2px dashed #ddd; border-radius: 8px; text-align: center;">
                                <p style="color: #999;">No image selected</p>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="product-name" class="form-label">Product Name *</label>
                            <input type="text" class="form-control" id="product-name" required>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="product-category" class="form-label">Category *</label>
                                    <select class="form-control" id="product-category" required onchange="toggleCustomCategory()">
                                        <option value="">Select Category</option>
                                        ${categoryOptions}
                                        <option value="custom">+ Add New Category</option>
                                    </select>
                                    <input type="text" class="form-control" id="custom-category" placeholder="Enter new category name" style="display: none; margin-top: 8px;">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="product-packet-size" class="form-label">Packet Size *</label>
                                    <select class="form-control" id="product-packet-size" required>
                                        <option value="">Select Size</option>
                                        <option value="100g">100g</option>
                                        <option value="250g">250g</option>
                                        <option value="500g">500g</option>
                                        <option value="1kg">1kg</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="product-quantity" class="form-label">Stock Quantity (Packets) *</label>
                                    <input type="number" class="form-control" id="product-quantity" min="0" required>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="product-price" class="form-label">Price (Rs.) *</label>
                                    <input type="number" class="form-control" id="product-price" min="0" step="0.01" required>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="product-description" class="form-label">Description</label>
                            <textarea class="form-control" id="product-description" rows="3"></textarea>
                        </div>
                    </form>
                </div>
                
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="submit" form="add-product-form" class="btn-success">
                        <i class="fas fa-save"></i> Save Product
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
}

// Save Product
function saveProduct() {
    const name = document.getElementById('product-name').value;
    let category = document.getElementById('product-category').value;
    const customCategory = document.getElementById('custom-category').value;
    const packetSize = document.getElementById('product-packet-size').value;
    const quantity = parseInt(document.getElementById('product-quantity').value);
    const price = parseFloat(document.getElementById('product-price').value);
    const description = document.getElementById('product-description').value;
    
    // Handle custom category
    if (category === 'custom') {
        if (!customCategory) {
            alert('Please enter a category name');
            return;
        }
        category = customCategory;
        saveCustomCategory(category);
    }
    
    if (!name || !category || !packetSize || isNaN(quantity) || isNaN(price)) {
        alert('Please fill all required fields');
        return;
    }
    
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const newId = 'PROD-' + (inventory.length + 1).toString().padStart(3, '0');
    
    // Get image data if uploaded
    const imagePreview = document.querySelector('#image-preview img');
    const imageData = imagePreview ? imagePreview.src : null;
    
    const newProduct = {
        id: newId,
        name: name,
        category: category,
        packetSize: packetSize,
        quantity: quantity,
        price: price,
        description: description,
        image: imageData
    };
    
    inventory.push(newProduct);
    localStorage.setItem('inventory', JSON.stringify(inventory));
    
    closeModal();
    loadInventory();
    updateSidebarCounts();
    
    alert('Product added successfully!');
}

// Edit Product
function editProduct(productId) {
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const product = inventory.find(p => p.id === productId);
    
    if (!product) return;
    
    const categories = getCustomCategories();
    const categoryOptions = categories.map(cat => 
        `<option value="${cat}" ${product.category === cat ? 'selected' : ''}>${cat}</option>`
    ).join('');
    
    const modalHTML = `
        <div class="modal active" id="edit-product-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-edit"></i> Edit Product</h3>
                    <button class="modal-close" onclick="closeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <form id="edit-product-form" onsubmit="event.preventDefault(); updateProduct('${productId}');">
                        <div class="form-group">
                            <label for="edit-product-image" class="form-label">Product Image</label>
                            <input type="file" class="form-control" id="edit-product-image" accept="image/*" onchange="handleImageUpload('edit-product-image', 'edit-image-preview')">
                            <div id="edit-image-preview" style="margin-top: 10px; padding: 20px; border: 2px dashed #ddd; border-radius: 8px; text-align: center;">
                                ${product.image ? `
                                    <img src="${product.image}" alt="Current Image" style="max-width: 100%; max-height: 200px; border-radius: 8px;">
                                    <button type="button" class="btn-secondary" style="margin-top: 10px;" onclick="removeImage('edit-product-image', 'edit-image-preview')">
                                        <i class="fas fa-times"></i> Remove Image
                                    </button>
                                ` : '<p style="color: #999;">No image selected</p>'}
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="edit-product-name" class="form-label">Product Name *</label>
                            <input type="text" class="form-control" id="edit-product-name" value="${product.name}" required>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="edit-product-category" class="form-label">Category *</label>
                                    <select class="form-control" id="edit-product-category" required>
                                        ${categoryOptions}
                                    </select>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="edit-product-packet-size" class="form-label">Packet Size *</label>
                                    <select class="form-control" id="edit-product-packet-size" required>
                                        <option value="100g" ${product.packetSize === '100g' ? 'selected' : ''}>100g</option>
                                        <option value="250g" ${product.packetSize === '250g' ? 'selected' : ''}>250g</option>
                                        <option value="500g" ${product.packetSize === '500g' ? 'selected' : ''}>500g</option>
                                        <option value="1kg" ${product.packetSize === '1kg' ? 'selected' : ''}>1kg</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="edit-product-quantity" class="form-label">Stock Quantity (Packets) *</label>
                                    <input type="number" class="form-control" id="edit-product-quantity" value="${product.quantity}" min="0" required>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label for="edit-product-price" class="form-label">Price (Rs.) *</label>
                                    <input type="number" class="form-control" id="edit-product-price" value="${product.price}" min="0" step="0.01" required>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="edit-product-description" class="form-label">Description</label>
                            <textarea class="form-control" id="edit-product-description" rows="3">${product.description || ''}</textarea>
                        </div>
                    </form>
                </div>
                
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="submit" form="edit-product-form" class="btn-success">
                        <i class="fas fa-save"></i> Update Product
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modals-container').innerHTML = modalHTML;
}

// Update Product
function updateProduct(productId) {
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const index = inventory.findIndex(p => p.id === productId);
    
    if (index === -1) return;
    
    const name = document.getElementById('edit-product-name').value;
    const category = document.getElementById('edit-product-category').value;
    const packetSize = document.getElementById('edit-product-packet-size').value;
    const quantity = parseInt(document.getElementById('edit-product-quantity').value);
    const price = parseFloat(document.getElementById('edit-product-price').value);
    const description = document.getElementById('edit-product-description').value;
    
    // Get updated image if changed
    const imagePreview = document.querySelector('#edit-image-preview img');
    const imageData = imagePreview ? imagePreview.src : inventory[index].image;
    
    inventory[index] = {
        ...inventory[index],
        name: name,
        category: category,
        packetSize: packetSize,
        quantity: quantity,
        price: price,
        description: description,
        image: imageData
    };
    
    localStorage.setItem('inventory', JSON.stringify(inventory));
    
    closeModal();
    loadInventory();
    
    alert('Product updated successfully!');
}

// Delete Product
function deleteProduct(productId) {
    if (!confirm(`Are you sure you want to delete product ${productId}?`)) return;
    
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    const updatedInventory = inventory.filter(p => p.id !== productId);
    
    localStorage.setItem('inventory', JSON.stringify(updatedInventory));
    
    loadInventory();
    updateSidebarCounts();
    
    alert('Product deleted successfully!');
}

// Close Modal
function closeModal() {
    document.getElementById('modals-container').innerHTML = '';
}