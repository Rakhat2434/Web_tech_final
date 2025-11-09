// script3.js - Booking Page JavaScript

// Equipment data (same as page2)
const equipmentData = [
    { id: 1, name: "Excavator CAT 320", category: "Heavy Machinery", status: "Available", price: 500 },
    { id: 2, name: "Bulldozer D6T", category: "Heavy Machinery", status: "In Use", price: 600 },
    { id: 3, name: "Generator 100KW", category: "Power Equipment", status: "Available", price: 150 },
    { id: 4, name: "Forklift 3 Ton", category: "Warehouse", status: "Available", price: 200 },
    { id: 5, name: "Crane 50 Ton", category: "Heavy Machinery", status: "Maintenance", price: 800 },
    { id: 6, name: "Compressor Air", category: "Power Equipment", status: "Available", price: 100 }
];

$(document).ready(function() {
    // Populate equipment dropdown
    loadEquipmentOptions();
    
    // Calculate booking on input change using jQuery
    $('#equipmentSelect, #startDate, #endDate').on('change', function() {
        calculateBooking();
    });
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    $('#startDate').attr('min', today);
    $('#endDate').attr('min', today);
    
    // Update end date minimum when start date changes
    $('#startDate').on('change', function() {
        $('#endDate').attr('min', $(this).val());
    });
    
    // Form submission with jQuery
    $('#bookingForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const startDate = new Date($('#startDate').val());
        const endDate = new Date($('#endDate').val());
        const email = $('#email').val();
        const phone = $('#phone').val();
        const fullName = $('#fullName').val();
        
        // Validation
        if (!validateBookingForm(startDate, endDate, email, phone, fullName)) {
            return false;
        }
        
        // Show loading state
        const submitBtn = $(this).find('button[type="submit"]');
        const originalText = submitBtn.html();
        submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Processing...').prop('disabled', true);
        
        // Simulate booking submission
        setTimeout(function() {
            submitBtn.html('<i class="fas fa-check"></i> Booking Confirmed!');
            
            // Save booking to local storage
            saveBookingToStorage();
            
            // Show success message
            showSuccessMessage('Booking submitted successfully! We will contact you shortly.');
            
            // Reset form after 2 seconds
            setTimeout(function() {
                $('#bookingForm')[0].reset();
                $('#bookingSummary').html('<p class="text-muted">Select equipment and dates to see booking details</p>');
                submitBtn.html(originalText).prop('disabled', false);
            }, 2000);
        }, 1500);
    });
});

// Save booking to local storage
function saveBookingToStorage() {
    const equipmentId = $('#equipmentSelect').val();
    const equipment = equipmentData.find(e => e.id == equipmentId);
    const startDate = $('#startDate').val();
    const endDate = $('#endDate').val();
    const fullName = $('#fullName').val();
    const email = $('#email').val();
    const phone = $('#phone').val();
    const projectDetails = $('#projectDetails').val();
    
    // Calculate total
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total = equipment.price * days;
    
    const booking = {
        id: Date.now(),
        equipment: equipment.name,
        equipmentId: equipment.id,
        startDate: startDate,
        endDate: endDate,
        days: days,
        total: total,
        fullName: fullName,
        email: email,
        phone: phone,
        projectDetails: projectDetails,
        date: new Date().toISOString()
    };
    
    // Get existing bookings
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    
    // Save to local storage
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Load equipment options into select dropdown
function loadEquipmentOptions() {
    const select = $('#equipmentSelect');
    const availableEquipment = equipmentData.filter(e => e.status === 'Available');
    
    availableEquipment.forEach(item => {
        select.append(`<option value="${item.id}">${item.name} - $${item.price}/day</option>`);
    });
}

// Calculate booking total
function calculateBooking() {
    const equipmentId = $('#equipmentSelect').val();
    const startDate = new Date($('#startDate').val());
    const endDate = new Date($('#endDate').val());
    
    if (equipmentId && startDate && endDate && endDate > startDate) {
        const equipment = equipmentData.find(e => e.id == equipmentId);
        const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
        const total = equipment.price * days;
        
        // Update summary with jQuery animation
        $('#bookingSummary').fadeOut(200, function() {
            $(this).html(`
                <p><strong>Equipment:</strong><br>${equipment.name}</p>
                <p><strong>Duration:</strong><br>${days} day(s)</p>
                <p><strong>Daily Rate:</strong><br>$${equipment.price}</p>
                <hr>
                <h4 class="text-primary">Total: $${total}</h4>
            `).fadeIn(200);
        });
    }
}

// Validate booking form
function validateBookingForm(startDate, endDate, email, phone, fullName) {
    // Check if all fields are filled
    if (!fullName.trim()) {
        showErrorMessage('Please enter your full name');
        return false;
    }
    
    // Check dates
    if (endDate <= startDate) {
        showErrorMessage('End date must be after start date!');
        return false;
    }
    
    // Check if dates are in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (startDate < today) {
        showErrorMessage('Start date cannot be in the past!');
        return false;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showErrorMessage('Please enter a valid email address!');
        $('#email').focus();
        return false;
    }
    
    // Validate phone
    if (!validatePhone(phone)) {
        showErrorMessage('Please enter a valid phone number (at least 10 digits)!');
        $('#phone').focus();
        return false;
    }
    
    return true;
}

// Email validation
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Phone validation
function validatePhone(phone) {
    const regex = /^[\d\s\-\+\(\)]+$/;
    return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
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
    
    // Auto dismiss after 5 seconds
    setTimeout(function() {
        alert.fadeOut(300, function() {
            $(this).remove();
        });
    }, 5000);
    
    // Scroll to top to show message
    $('html, body').animate({ scrollTop: 0 }, 300);
}

// Show error message
function showErrorMessage(message) {
    const alert = $(`
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <i class="fas fa-exclamation-triangle"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);
    
    $('.page-content .container').prepend(alert);
    
    // Auto dismiss after 5 seconds
    setTimeout(function() {
        alert.fadeOut(300, function() {
            $(this).remove();
        });
    }, 5000);
    
    // Scroll to top to show message
    $('html, body').animate({ scrollTop: 0 }, 300);
}

// Initialize tooltips
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});