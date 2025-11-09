// script4.js - Inventory Page JavaScript

// Equipment data
let equipmentData = [
    { id: 1, name: "Excavator CAT 320", category: "Heavy Machinery", status: "Available", price: 500 },
    { id: 2, name: "Bulldozer D6T", category: "Heavy Machinery", status: "In Use", price: 600 },
    { id: 3, name: "Generator 100KW", category: "Power Equipment", status: "Available", price: 150 },
    { id: 4, name: "Forklift 3 Ton", category: "Warehouse", status: "Available", price: 200 },
    { id: 5, name: "Crane 50 Ton", category: "Heavy Machinery", status: "Maintenance", price: 800 },
    { id: 6, name: "Compressor Air", category: "Power Equipment", status: "Available", price: 100 }
];

$(document).ready(function() {
    // Load inventory table
    loadInventoryTable();
    
    // Update statistics
    updateStatistics();
    
    // Add equipment button click
    $('#addEquipmentBtn').on('click', function() {
        addNewEquipment();
    });
    
    // Form validation for add equipment modal
    $('#addEquipmentForm').on('submit', function(e) {
        e.preventDefault();
    });
});

// Load inventory table with data
function loadInventoryTable() {
    const tbody = $('#inventoryTableBody');
    tbody.empty();
    
    equipmentData.forEach(item => {
        const statusClass = getStatusClass(item.status);
        const row = `
            <tr data-id="${item.id}">
                <td>${item.id}</td>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td><span class="badge bg-${statusClass}">${item.status}</span></td>
                <td>$${item.price}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editItem(${item.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteItem(${item.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.append(row);
    });
    
    // Add hover effect with jQuery
    $('#inventoryTableBody tr').hover(
        function() {
            $(this).css('background-color', '#f8f9fa');
        },
        function() {
            $(this).css('background-color', '');
        }
    );
}

// Get status badge class
function getStatusClass(status) {
    switch(status) {
        case 'Available': return 'success';
        case 'In Use': return 'warning';
        case 'Maintenance': return 'danger';
        default: return 'secondary';
    }
}

// Update statistics counters
function updateStatistics() {
    const total = equipmentData.length;
    const available = equipmentData.filter(e => e.status === 'Available').length;
    const inUse = equipmentData.filter(e => e.status === 'In Use').length;
    const maintenance = equipmentData.filter(e => e.status === 'Maintenance').length;
    
    // Animate counters with jQuery
    animateCounter($('#totalEquipment'), total);
    animateCounter($('#availableEquipment'), available);
    animateCounter($('#inUseEquipment'), inUse);
    animateCounter($('#maintenanceEquipment'), maintenance);
}

// Animate counter
function animateCounter(element, endValue) {
    $({counter: 0}).animate({counter: endValue}, {
        duration: 1000,
        easing: 'swing',
        step: function() {
            element.text(Math.ceil(this.counter));
        }
    });
}

// Edit equipment item
function editItem(id) {
    const item = equipmentData.find(e => e.id === id);
    if (!item) return;
    
    // Show edit dialog using jQuery
    const newName = prompt(`Edit Equipment Name:`, item.name);
    if (newName && newName.trim()) {
        item.name = newName.trim();
        loadInventoryTable();
        showSuccessMessage(`Equipment "${item.name}" updated successfully!`);
    }
}

// Delete equipment item
function deleteItem(id) {
    const item = equipmentData.find(e => e.id === id);
    if (!item) return;
    
    // Confirm deletion
    if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
        // Animate row removal with jQuery
        $(`#inventoryTableBody tr[data-id="${id}"]`).fadeOut(300, function() {
            // Remove from data array
            equipmentData = equipmentData.filter(e => e.id !== id);
            
            // Remove row
            $(this).remove();
            
            // Update statistics
            updateStatistics();
            
            // Show success message
            showSuccessMessage(`Equipment "${item.name}" deleted successfully!`);
        });
    }
}

// Add new equipment
function addNewEquipment() {
    const name = $('#equipmentName').val().trim();
    const category = $('#equipmentCategory').val();
    const price = parseInt($('#equipmentPrice').val());
    
    // Validation
    if (!name) {
        alert('Please enter equipment name!');
        $('#equipmentName').focus();
        return;
    }
    
    if (!price || price <= 0) {
        alert('Please enter a valid price!');
        $('#equipmentPrice').focus();
        return;
    }
    
    // Create new equipment object
    const newId = Math.max(...equipmentData.map(e => e.id)) + 1;
    const newEquipment = {
        id: newId,
        name: name,
        category: category,
        status: 'Available',
        price: price
    };
    
    // Add to array
    equipmentData.push(newEquipment);
    
    // Hide modal
    $('#addEquipmentModal').modal('hide');
    
    // Reset form
    $('#addEquipmentForm')[0].reset();
    
    // Reload table
    loadInventoryTable();
    
    // Update statistics
    updateStatistics();
    
    // Show success message
    showSuccessMessage(`Equipment "${name}" added successfully!`);
    
    // Highlight new row
    setTimeout(function() {
        $(`#inventoryTableBody tr[data-id="${newId}"]`).css('background-color', '#d4edda').animate({
            backgroundColor: 'transparent'
        }, 2000);
    }, 100);
}

// Show success message
function showSuccessMessage(message) {
    const alert = $(`
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <i class="fas fa-check-circle"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);
    
    $('.page-content .container').prepend(alert);
    
    // Auto dismiss after 4 seconds
    setTimeout(function() {
        alert.fadeOut(300, function() {
            $(this).remove();
        });
    }, 4000);
    
    // Scroll to top
    $('html, body').animate({ scrollTop: 0 }, 300);
}

// Initialize tooltips
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});