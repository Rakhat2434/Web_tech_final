// script1.js - Home Page JavaScript

$(document).ready(function() {
    // Animate statistics on scroll
    let hasAnimated = false;
    
    $(window).scroll(function() {
        const statsSection = $('.stats-section');
        if (statsSection.length) {
            const position = statsSection.offset().top;
            const scroll = $(window).scrollTop();
            const windowHeight = $(window).height();
            
            if (scroll > position - windowHeight + 100 && !hasAnimated) {
                hasAnimated = true;
                animateStats();
            }
        }
    });
    
    // Animate statistics function
    function animateStats() {
        $('.stat-number').each(function() {
            const $this = $(this);
            const countTo = $this.data('count');
            
            // Skip if no count data or if it's text like "24/7"
            if (!countTo) return;
            
            $({countNum: 0}).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                    // Add + or % if needed
                    if ($this.next('.stat-label').text().includes('Rate')) {
                        $this.text(this.countNum + '%');
                    } else {
                        $this.text(this.countNum + '+');
                    }
                }
            });
        });
    }
    
    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });
    
    // Feature cards hover effect with jQuery
    $('.feature-card').hover(
        function() {
            $(this).find('.feature-icon').addClass('animated');
            $(this).find('.feature-icon i').css('transform', 'scale(1.1)');
        },
        function() {
            $(this).find('.feature-icon i').css('transform', 'scale(1)');
        }
    );
    
    // Add animation class to elements on scroll
    $(window).scroll(function() {
        $('.feature-card').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('visible');
            }
        });
    });
    
    // Add fade-in animation
    $('.feature-card, .stat-box').hide().each(function(i) {
        $(this).delay(i * 100).fadeIn(800);
    });
});

// Initialize tooltips if Bootstrap is available
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});