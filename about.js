// Badge content switching
function showContent(contentId) {
    // Hide all dynamic content
    document.querySelectorAll('.dynamic-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all badges
    document.querySelectorAll('.badge').forEach(badge => {
        badge.classList.remove('active');
    });
    
    // Show selected content
    document.getElementById(contentId).classList.add('active');
    
    // Add active class to clicked badge
    event.target.classList.add('active');
}

// Team category switching
function showCategory(category) {
    // Hide all team grids
    document.querySelectorAll('.team-grid').forEach(grid => {
        grid.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected category
    const targetGrid = document.getElementById(category);
    if (targetGrid) {
        targetGrid.classList.add('active');
    }
    
    // Add active class to clicked tab
    event.target.classList.add('active');
}

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for counter animation
function setupCounterObserver() {
    const statsSection = document.querySelector('.stats-section');
    
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
}

// Smooth scroll for CTA button
function setupSmoothScroll() {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('.content-header').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// Action button handlers
function setupActionButtons() {
    const contactBtn = document.querySelector('.btn-primary');
    const donateBtn = document.querySelector('.btn-secondary');
    const shareBtn = document.querySelectorAll('.btn-secondary')[1];
    
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            window.location.href = 'index.html#contact';
        });
    }
    
    if (donateBtn) {
        donateBtn.addEventListener('click', () => {
            alert('Thank you for your interest in donating! Donation portal coming soon.');
        });
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            if (navigator.share) {
                navigator.share({
                    title: 'Brighters - Climate Action Nonprofit',
                    text: 'Join us in building a sustainable future together!',
                    url: window.location.href
                });
            } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Page URL copied to clipboard!');
            }
        });
    }
}

// Mobile navigation toggle
function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setupCounterObserver();
    setupSmoothScroll();
    setupActionButtons();
    setupMobileNav();
});