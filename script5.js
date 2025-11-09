// script5.js - Contact Page JavaScript

$(document).ready(function() {
    // Form submission with jQuery
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const firstName = $('#firstName').val().trim();
        const lastName = $('#lastName').val().trim();
        const email = $('#contactEmail').val().trim();
        const phone = $('#contactPhone').val().trim();
        const subject = $('#subject').val();
        const message = $('#message').val().trim();
        
        // Validation
        if (!validateContactForm(firstName, lastName, email, phone, message)) {
            return false;
        }
        
        // Show loading state
        const submitBtn = $(this).find('button[type="submit"]');
        const originalText = submitBtn.html();
        submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Sending...').prop('disabled', true);
        
        // Simulate form submission
        setTimeout(function() {
            submitBtn.html('<i class="fas fa-check"></i> Message Sent!');
            
            // Show success message
            showSuccessMessage('Thank you for contacting us! We will get back to you soon.');
            
            // Reset form after 2 seconds
            setTimeout(function() {
                $('#contactForm')[0].reset();
                submitBtn.html(originalText).prop('disabled', false);
            }, 2000);
        }, 1500);
    });
    
    // Add animation to contact info boxes on page load
    $('.contact-info-box').hide().each(function(i) {
        $(this).delay(i * 150).fadeIn(600);
    });
    
    // Hover effects for contact info boxes
    $('.contact-info-box').hover(
        function() {
            $(this).css({
                'transform': 'scale(1.05)',
                'transition': 'transform 0.3s'
            });
        },
        function() {
            $(this).css('transform', 'scale(1)');
        }
    );
    
    // Character counter for message textarea
    $('#message').on('input', function() {
        const length = $(this).val().length;
        const maxLength = 500;
        
        // Add or update character counter
        if ($('#charCounter').length === 0) {
            $(this).after(`<small id="charCounter" class="text-muted float-end mt-1"></small>`);
        }
        
        $('#charCounter').text(`${length}/${maxLength} characters`);
        
        // Change color if approaching limit
        if (length > maxLength * 0.9) {
            $('#charCounter').removeClass('text-muted').addClass('text-warning');
        } else {
            $('#charCounter').removeClass('text-warning').addClass('text-muted');
        }
    });
});

// Validate contact form
function validateContactForm(firstName, lastName, email, phone, message) {
    // Check first name
    if (!firstName) {
        showErrorMessage('Please enter your first name');
        $('#firstName').focus();
        return false;
    }
    
    // Check last name
    if (!lastName) {
        showErrorMessage('Please enter your last name');
        $('#lastName').focus();
        return false;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showErrorMessage('Please enter a valid email address!');
        $('#contactEmail').focus();
        return false;
    }
    
    // Validate phone
    if (!validatePhone(phone)) {
        showErrorMessage('Please enter a valid phone number (at least 10 digits)!');
        $('#contactPhone').focus();
        return false;
    }
    
    // Check message
    if (!message || message.length < 10) {
        showErrorMessage('Please enter a message (minimum 10 characters)');
        $('#message').focus();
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

// Real-time email validation
$('#contactEmail').on('blur', function() {
    const email = $(this).val().trim();
    if (email && !validateEmail(email)) {
        $(this).addClass('is-invalid');
        if ($('#emailError').length === 0) {
            $(this).after('<div id="emailError" class="invalid-feedback">Please enter a valid email address</div>');
        }
    } else {
        $(this).removeClass('is-invalid');
        $('#emailError').remove();
    }
});

// Real-time phone validation
$('#contactPhone').on('blur', function() {
    const phone = $(this).val().trim();
    if (phone && !validatePhone(phone)) {
        $(this).addClass('is-invalid');
        if ($('#phoneError').length === 0) {
            $(this).after('<div id="phoneError" class="invalid-feedback">Please enter a valid phone number</div>');
        }
    } else {
        $(this).removeClass('is-invalid');
        $('#phoneError').remove();
    }
});

// Initialize tooltips
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});