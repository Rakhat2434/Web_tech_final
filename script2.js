// script2.js - Equipment Page JavaScript

// Equipment data
const equipmentData = [
    { 
        id: 1, 
        name: "Excavator CAT 320", 
        category: "Heavy Machinery", 
        status: "Available", 
        price: 500, 
        img: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400",
        description: "High-quality excavator perfect for construction and excavation projects. Features advanced hydraulics and operator comfort."
    },
    { 
        id: 2, 
        name: "Bulldozer D6T", 
        category: "Heavy Machinery", 
        status: "In Use", 
        price: 600, 
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400",
        description: "Powerful bulldozer designed for heavy-duty earthmoving and grading operations."
    },
    { 
        id: 3, 
        name: "Generator 100KW", 
        category: "Power Equipment", 
        status: "Available", 
        price: 150, 
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
        description: "Reliable 100KW generator for continuous power supply to your construction site or event."
    },
    { 
        id: 4, 
        name: "Forklift 3 Ton", 
        category: "Warehouse", 
        status: "Available", 
        price: 200, 
        img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400",
        description: "Versatile 3-ton forklift ideal for warehouse operations and material handling."
    },
    { 
        id: 5, 
        name: "Crane 50 Ton", 
        category: "Heavy Machinery", 
        status: "Maintenance", 
        price: 800, 
        img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400",
        description: "Heavy-duty 50-ton crane for large-scale construction and lifting operations."
    },
    { 
        id: 6, 
        name: "Compressor Air", 
        category: "Power Equipment", 
        status: "Available", 
        price: 100, 
        img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400",
        description: "Industrial air compressor for powering pneumatic tools and equipment."
    }
];

$(document).ready(function() {
    // Load equipment on page load
    loadEquipment();
    
    // Search functionality with jQuery
    $('#searchEquipment').on('keyup', function() {
        const searchValue = $(this).val().toLowerCase();
        $('.equipment-item').each(function() {
            const text = $(this).text().toLowerCase();
            $(this).toggle(text.indexOf(searchValue) > -1);
        });
    });
    
    // Filter by category with jQuery
    $('#filterCategory').on('change', function() {
        const category = $(this).val();
        if (category === '') {
            $('.equipment-item').fadeIn(300);
        } else {
            $('.equipment-item').hide();
            $(`.equipment-item[data-category="${category}"]`).fadeIn(300);
        }
    });
});

// Load equipment cards
function loadEquipment() {
    const grid = $('#equipmentGrid');
    grid.empty();
    
    // Get favorites from local storage
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoriteIds = favorites.map(f => f.id);
    
    equipmentData.forEach((item, index) => {
        const statusClass = getStatusClass(item.status);
        const isFavorite = favoriteIds.includes(item.id);
        const favoriteClass = isFavorite ? 'active' : '';
        
        const card = `
            <div class="col-md-4 equipment-item" data-category="${item.category}" style="display: none;">
                <div class="card equipment-card">
                    <div style="position: relative;">
                        <button class="favorite-btn ${favoriteClass}" onclick="toggleFavorite(${item.id}, '${item.name}', event)">
                            <i class="fas fa-star"></i>
                        </button>
                        <img src="${item.img}" class="card-img-top" alt="${item.name}">
                        <span class="badge bg-${statusClass} badge-status">${item.status}</span>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="card-text">
                            <small class="text-muted"><i class="fas fa-tag"></i> ${item.category}</small><br>
                            <strong class="text-primary">${item.price}/day</strong>
                        </p>
                        <button class="btn btn-custom w-100" onclick="showDetails(${item.id})">
                            <i class="fas fa-info-circle"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.append(card);
    });
    
    // Fade in equipment cards with delay
    $('.equipment-item').each(function(i) {
        $(this).delay(i * 100).fadeIn(400);
    });
}

// Toggle favorite (Local Storage)
function toggleFavorite(id, name, event) {
    event.stopPropagation();
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const index = favorites.findIndex(f => f.id === id);
    
    if (index > -1) {
        // Remove from favorites
        favorites.splice(index, 1);
        $(event.target).closest('.favorite-btn').removeClass('active');
        showNotification('Removed from favorites', 'info');
    } else {
        // Add to favorites
        favorites.push({ id: id, name: name });
        $(event.target).closest('.favorite-btn').addClass('active');
        showNotification('Added to favorites!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Show notification
function showNotification(message, type = 'info') {
    const bgClass = {
        success: 'bg-success',
        info: 'bg-info',
        warning: 'bg-warning',
        danger: 'bg-danger'
    }[type];
    
    const notification = $(`
        <div class="toast align-items-center text-white ${bgClass} border-0 position-fixed top-0 end-0 m-3" role="alert" style="z-index: 9999;">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `);
    
    $('body').append(notification);
    
    const toast = new bootstrap.Toast(notification[0]);
    toast.show();
    
    // Remove after hidden
    notification.on('hidden.bs.toast', function() {
        $(this).remove();
    });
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

// Show equipment details in modal
function showDetails(id) {
    const item = equipmentData.find(e => e.id === id);
    if (!item) return;
    
    $('#modalTitle').text(item.name);
    $('#modalBody').html(`
        <img src="${item.img}" class="img-fluid mb-3" alt="${item.name}">
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Status:</strong> <span class="badge bg-${getStatusClass(item.status)}">${item.status}</span></p>
        <p><strong>Price:</strong> $${item.price}/day</p>
        <p><strong>Description:</strong> ${item.description}</p>
    `);
    
    // Show modal using Bootstrap 5 API
    const modal = new bootstrap.Modal(document.getElementById('equipmentModal'));
    modal.show();
}

// Initialize tooltips
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});