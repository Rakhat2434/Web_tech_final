// script6.js - Dashboard Page JavaScript with API Integration and Local Storage

// ========== ADVANCED FEATURE 1: API INTEGRATION - WEATHER API ==========

$(document).ready(function() {
    // Load weather data on page load
    loadWeatherData();
    
    // Load favorites from local storage
    loadFavorites();
    
    // Load recent bookings from local storage
    loadRecentBookings();
    
    // Load user preferences
    loadUserPreferences();
    
    // Update statistics
    updateStatistics();
    
    // Theme toggle functionality
    initThemeToggle();
    
    // Save preferences on change
    $('#notificationsToggle, #autoSaveToggle').on('change', function() {
        saveUserPreferences();
    });
});

// Fetch weather data from OpenWeatherMap API
function loadWeatherData() {
    // Using OpenWeatherMap API (free tier)
    const apiKey = 'deee31180b0137cdd3bee486e276fc34'; //  API key
    const city = 'Astana';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    // Using Fetch API for async request
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Weather data not available');
            }
            return response.json();
        })
        .then(data => {
            displayWeatherData(data);
        })
        .catch(error => {
            console.error('Error fetching weather:', error);
            $('#weatherWidget').html(`
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle"></i> 
                    Unable to load weather data. Please try again later.
                </div>
            `);
        });
}

// Display weather data in the widget
function displayWeatherData(data) {
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed);
    
    const weatherHTML = `
        <div class="weather-display">
            <div class="weather-main">
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
                <div class="weather-temp">
                    <h2>${temp}°C</h2>
                    <p class="text-capitalize">${description}</p>
                </div>
            </div>
            <div class="weather-details">
                <div class="weather-detail-item">
                    <i class="fas fa-temperature-high"></i>
                    <span>Feels like: ${feelsLike}°C</span>
                </div>
                <div class="weather-detail-item">
                    <i class="fas fa-tint"></i>
                    <span>Humidity: ${humidity}%</span>
                </div>
                <div class="weather-detail-item">
                    <i class="fas fa-wind"></i>
                    <span>Wind: ${windSpeed} m/s</span>
                </div>
            </div>
        </div>
    `;
    
    $('#weatherWidget').fadeOut(200, function() {
        $(this).html(weatherHTML).fadeIn(400);
    });
}

// ========== ADVANCED FEATURE 2: LOCAL STORAGE - FAVORITES & BOOKINGS ==========

// Load favorites from local storage
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    if (favorites.length === 0) {
        $('#favoritesList').html('<p class="text-muted">No favorites added yet</p>');
        $('#favCount').text('0');
        return;
    }
    
    $('#favCount').text(favorites.length);
    
    let html = '<div class="favorites-list">';
    favorites.forEach(item => {
        html += `
            <div class="favorite-item">
                <i class="fas fa-star text-warning"></i>
                <span>${item.name}</span>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFavorite(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    html += '</div>';
    
    $('#favoritesList').html(html);
}

// Load recent bookings from local storage
function loadRecentBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    
    if (bookings.length === 0) {
        $('#recentBookings').html('<p class="text-muted">No bookings yet</p>');
        $('#bookingCount').text('0');
        return;
    }
    
    // Show only last 3 bookings
    const recentBookings = bookings.slice(-3).reverse();
    $('#bookingCount').text(bookings.length);
    
    let html = '<div class="bookings-list">';
    recentBookings.forEach(booking => {
        html += `
            <div class="booking-item">
                <div class="booking-info">
                    <strong>${booking.equipment}</strong>
                    <small>${booking.startDate} to ${booking.endDate}</small>
                </div>
                <span class="badge bg-success">Confirmed</span>
            </div>
        `;
    });
    html += '</div>';
    
    $('#recentBookings').html(html);
}

// Remove favorite item
function removeFavorite(id) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Reload favorites
    loadFavorites();
    updateStatistics();
    
    // Show notification
    showNotification('Favorite removed successfully', 'info');
}

// ========== THEME TOGGLE (Dark/Light Mode) ==========

function initThemeToggle() {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    
    // Theme toggle button
    $('#themeToggle').on('click', function() {
        const currentTheme = localStorage.getItem('theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

function applyTheme(theme) {
    if (theme === 'dark') {
        $('body').addClass('dark-mode');
        $('#themeToggle').html('<i class="fas fa-sun"></i>');
    } else {
        $('body').removeClass('dark-mode');
        $('#themeToggle').html('<i class="fas fa-moon"></i>');
    }
}

// ========== USER PREFERENCES (LOCAL STORAGE) ==========

function loadUserPreferences() {
    const preferences = JSON.parse(localStorage.getItem('userPreferences')) || {
        notifications: false,
        autoSave: true
    };
    
    $('#notificationsToggle').prop('checked', preferences.notifications);
    $('#autoSaveToggle').prop('checked', preferences.autoSave);
}

function saveUserPreferences() {
    const preferences = {
        notifications: $('#notificationsToggle').is(':checked'),
        autoSave: $('#autoSaveToggle').is(':checked')
    };
    
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    showNotification('Preferences saved', 'success');
}

// ========== STATISTICS ==========

function updateStatistics() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // Calculate total spent (sum of all booking totals)
    let totalSpent = 0;
    bookings.forEach(booking => {
        if (booking.total) {
            totalSpent += booking.total;
        }
    });
    
    // Animate counters
    animateCounter($('#totalBookings'), bookings.length);
    animateCounter($('#totalFavorites'), favorites.length);
    
    // Animate total spent
    $({counter: 0}).animate({counter: totalSpent}, {
        duration: 1000,
        easing: 'swing',
        step: function() {
            $('#totalSpent').text('$' + Math.ceil(this.counter));
        }
    });
}

function animateCounter(element, endValue) {
    $({counter: 0}).animate({counter: endValue}, {
        duration: 1000,
        easing: 'swing',
        step: function() {
            element.text(Math.ceil(this.counter));
        }
    });
}

// ========== CLEAR ALL DATA ==========

function clearAllData() {
    if (confirm('Are you sure you want to clear all your data? This cannot be undone.')) {
        localStorage.removeItem('favorites');
        localStorage.removeItem('bookings');
        localStorage.removeItem('userPreferences');
        
        // Reload page sections
        loadFavorites();
        loadRecentBookings();
        loadUserPreferences();
        updateStatistics();
        
        showNotification('All data cleared successfully', 'warning');
    }
}

// ========== NOTIFICATIONS ==========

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

// ========== QUICK ACTIONS ANIMATIONS ==========

$(document).ready(function() {
    $('.quick-action-btn').hover(
        function() {
            $(this).find('i').addClass('fa-bounce');
        },
        function() {
            $(this).find('i').removeClass('fa-bounce');
        }
    );
});