// ============================================
// EcoTrack - Sustainability Dashboard
// JavaScript File
// ============================================

// ============================================
// Dark Mode Toggle
// ============================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load theme preference from localStorage
function loadThemePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        enableDarkMode();
    }
}

// Enable dark mode
function enableDarkMode() {
    htmlElement.querySelector('body').classList.add('dark-mode');
    themeToggle.textContent = '☀️';
    themeToggle.innerHTML = '<span class="toggle-icon">☀️</span>';
    localStorage.setItem('darkMode', 'true');
}

// Disable dark mode
function disableDarkMode() {
    htmlElement.querySelector('body').classList.remove('dark-mode');
    themeToggle.innerHTML = '<span class="toggle-icon">🌙</span>';
    localStorage.setItem('darkMode', 'false');
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (isDarkMode) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
});

// Load theme on page load
loadThemePreference();

// ============================================
// Chart.js Configuration & Initialization
// ============================================

let co2Chart = null;

function initializeChart() {
    const ctx = document.getElementById('co2Chart').getContext('2d');
    
    // Determine if dark mode is enabled for chart colors
    const isDarkMode = document.body.classList.contains('dark-mode');
    const textColor = isDarkMode ? '#b0b0b0' : '#666666';
    const gridColor = isDarkMode ? '#333333' : '#e0e0e0';
    const backgroundColor = 'rgba(46, 204, 113, 0.1)';
    const borderColor = 'rgba(46, 204, 113, 0.8)';
    
    co2Chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            datasets: [
                {
                    label: 'CO₂ Emissions (kg)',
                    data: [380, 420, 350, 400, 445, 320, 280],
                    borderColor: borderColor,
                    backgroundColor: backgroundColor,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: borderColor,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 8,
                    pointHoverBackgroundColor: borderColor,
                    borderCapStyle: 'round',
                    borderJoinStyle: 'round',
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: textColor,
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 14,
                            weight: '500'
                        },
                        padding: 15,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#2ecc71',
                    borderWidth: 1,
                    padding: 12,
                    titleFont: {
                        family: "'Poppins', sans-serif",
                        size: 14,
                        weight: '600'
                    },
                    bodyFont: {
                        family: "'Poppins', sans-serif",
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' kg CO₂';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 500,
                    ticks: {
                        color: textColor,
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12
                        },
                        callback: function(value) {
                            return value + ' kg';
                        }
                    },
                    grid: {
                        color: gridColor,
                        drawBorder: false,
                        drawTicks: false
                    }
                },
                x: {
                    ticks: {
                        color: textColor,
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });
}

// Initialize chart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeChart();
});

// Update chart when theme changes
themeToggle.addEventListener('click', () => {
    setTimeout(() => {
        if (co2Chart) {
            co2Chart.destroy();
            initializeChart();
        }
    }, 100);
});

// ============================================
// Animated Counter for Metrics
// ============================================

function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 50);
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        element.textContent = current.toLocaleString();
    }, 20);
}

// Observe elements for animation on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Animate metric cards
            if (element.classList.contains('metric-card')) {
                element.style.animation = 'slideUp 0.6s ease-out forwards';
            }
            
            // Animate tip cards
            if (element.classList.contains('tip-card')) {
                element.style.animation = 'slideUp 0.6s ease-out forwards';
            }
            
            // Animate stat items
            if (element.classList.contains('stat-item')) {
                element.style.animation = 'slideUp 0.6s ease-out forwards';
            }
            
            // Stop observing this element
            observer.unobserve(element);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.metric-card, .tip-card, .stat-item');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// ============================================
// Metric Cards Interactivity
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const metricCards = document.querySelectorAll('.metric-card');
    
    metricCards.forEach((card, index) => {
        // Add delay to stagger animation
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Add hover effect with sound effect (visual feedback)
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ============================================
// Smooth Scroll Navigation Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Tip Card Button Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const tipButtons = document.querySelectorAll('.tip-btn');
    
    tipButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Show a notification (you can replace with actual action)
            showNotification('Great choice! Check back soon for more details.');
            
            // Remove ripple after animation
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// ============================================
// Notification System
// ============================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #2ecc71, #52b788);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        z-index: 1000;
        animation: slideInUp 0.3s ease-out, slideOutUp 0.3s ease-out 2.7s forwards;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => notification.remove(), 3000);
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutUp {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Real-time Data Updates (Simulation)
// ============================================

function updateMetrics() {
    // Simulate real-time data updates
    const co2Value = document.getElementById('co2Value');
    const milesValue = document.getElementById('milesValue');
    const energyValue = document.getElementById('energyValue');
    const treesValue = document.getElementById('treesValue');
    
    // Update values with slight randomness
    if (co2Value && co2Value.textContent) {
        const currentCO2 = parseInt(co2Value.textContent.replace(/,/g, ''));
        const newCO2 = currentCO2 + Math.floor(Math.random() * 10 - 3);
        co2Value.textContent = Math.max(0, newCO2).toLocaleString();
    }
    
    if (milesValue && milesValue.textContent) {
        const currentMiles = parseInt(milesValue.textContent.replace(/,/g, ''));
        const newMiles = currentMiles + Math.floor(Math.random() * 3);
        milesValue.textContent = newMiles.toLocaleString();
    }
    
    if (energyValue && energyValue.textContent) {
        const currentEnergy = parseInt(energyValue.textContent.replace(/,/g, ''));
        const newEnergy = currentEnergy + Math.floor(Math.random() * 2 - 1);
        energyValue.textContent = Math.max(0, newEnergy).toLocaleString();
    }
    
    if (treesValue && treesValue.textContent) {
        const currentTrees = parseInt(treesValue.textContent.replace(/,/g, ''));
        const randomIncrement = Math.random() < 0.3 ? 1 : 0;
        const newTrees = currentTrees + randomIncrement;
        treesValue.textContent = newTrees.toLocaleString();
    }
}

// Update metrics every 5 seconds
setInterval(updateMetrics, 5000);

// ============================================
// Mobile Navigation Menu (Optional Enhancement)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    
    // Add scroll effect to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-medium)';
        } else {
            header.style.boxShadow = 'var(--shadow-light)';
        }
    });
});

// ============================================
// Accessibility Enhancements
// ============================================

// Keyboard navigation for theme toggle
themeToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        themeToggle.click();
    }
});

// Focus management for tip buttons
document.addEventListener('DOMContentLoaded', () => {
    const tipButtons = document.querySelectorAll('.tip-btn');
    
    tipButtons.forEach(button => {
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                button.click();
            }
        });
    });
});

// ============================================
// Performance Optimization
// ============================================

// Debounce function for scroll events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Add reduced motion support
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.style.setProperty('--transition', 'all 0s');
}

// ============================================
// Console Easter Egg
// ============================================

console.log('%c🌱 Welcome to EcoTrack!', 'color: #2ecc71; font-size: 20px; font-weight: bold;');
console.log('%cTrack your carbon footprint and make sustainable choices!', 'color: #52b788; font-size: 14px;');
console.log('%cTogether, we can make a difference for our planet.', 'color: #27ae60; font-size: 12px; font-style: italic;');
