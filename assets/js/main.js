// ============================================
// LOVORA WEDDING TEMPLATE - MAIN JAVASCRIPT
// ============================================

// ============================================
// THEME MANAGEMENT (Dark/Light Mode)
// ============================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

// RTL/LTR Toggle
const rtlToggle = document.getElementById('rtlToggle');

// Get saved direction from localStorage
const savedDir = localStorage.getItem('direction') || 'ltr';
document.documentElement.setAttribute('dir', savedDir);

if (rtlToggle) {
    rtlToggle.addEventListener('click', () => {
        const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
        const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';

        document.documentElement.setAttribute('dir', newDir);
        localStorage.setItem('direction', newDir);
    });
}

// Theme toggle functionality
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update icon
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'light'
            ? '<svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>'
            : '<svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/></svg>';
    }
}

// Initialize theme icon
updateThemeIcon(savedTheme);

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// Initialize Mobile Back Link if not present
if (menuToggle && navMenu && !navMenu.querySelector('.mobile-back-link')) {
    const mobileBack = document.createElement('li');
    mobileBack.className = 'mobile-back-link';
    mobileBack.innerHTML = `
        <a href="#" class="nav-link">
            <span style="font-size: 1.2rem; margin-right: 0.5rem;">⬅</span> Back to Page
        </a>
    `;
    mobileBack.querySelector('a').addEventListener('click', (e) => {
        e.preventDefault();
        menuToggle.click();
    });
    navMenu.prepend(mobileBack);
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Animate hamburger icon
        const spans = menuToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            document.body.style.overflow = 'hidden'; // Lock Body Scroll
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            document.body.style.overflow = ''; // Restore Body Scroll
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            document.body.style.overflow = ''; // Restore Body Scroll
        }
    });

    // Handle Mobile Dropdown Clicks statically
    const dropdownLinks = document.querySelectorAll('.dropdown > .nav-link');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('active');
            }
        });
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                if (navMenu) {
                    navMenu.classList.remove('active');
                    document.body.style.overflow = ''; // Restore Body Scroll

                    const spans = menuToggle?.querySelectorAll('span');
                    if (spans && spans.length >= 3) {
                        spans[0].style.transform = 'none';
                        spans[1].style.opacity = '1';
                        spans[2].style.transform = 'none';
                    }
                }
            }
        }
    });
});

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const currentPath = window.location.pathname;

navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath.includes(linkPath) && linkPath !== '/') {
        link.classList.add('active');
    } else if (currentPath === '/' && linkPath === 'index.html') {
        link.classList.add('active');
    }
});

// ============================================
// FORM VALIDATION
// ============================================
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

        inputs.forEach(input => {
            const errorElement = input.parentElement.querySelector('.form-error');

            // Remove existing error
            if (errorElement) {
                errorElement.remove();
            }

            // Validate
            if (!input.value.trim()) {
                isValid = false;
                showError(input, 'This field is required');
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                isValid = false;
                showError(input, 'Please enter a valid email address');
            } else if (input.type === 'tel' && !isValidPhone(input.value)) {
                isValid = false;
                showError(input, 'Please enter a valid phone number');
            }
        });

        if (isValid) {
            // Show success message
            showSuccessMessage(form);
            form.reset();
        }
    });
}

function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'form-error';
    error.textContent = message;
    input.parentElement.appendChild(error);
    input.style.borderColor = '#EF4444';
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]+$/.test(phone);
}

function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'alert-success';
    successDiv.style.cssText = 'padding: 1rem; background: #10B981; color: white; border-radius: 0.5rem; margin-top: 1rem; text-align: center;';
    successDiv.textContent = 'Thank you! Your message has been sent successfully.';
    form.appendChild(successDiv);

    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Initialize form validation for contact forms
validateForm('contactForm');
validateForm('newsletterForm');
validateForm('loginForm');
validateForm('registerForm');

// ============================================
// LAZY LOADING IMAGES
// ============================================
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ============================================
// SCROLL ANIMATIONS
// ============================================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.fade-in, .slide-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
};

// Initialize scroll animations
animateOnScroll();

// ============================================
// SEARCH FUNCTIONALITY (for blog page)
// ============================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const blogCards = document.querySelectorAll('.blog-card');

    if (searchInput && blogCards.length > 0) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();

            blogCards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const text = card.querySelector('.card-text').textContent.toLowerCase();

                if (title.includes(searchTerm) || text.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

initSearch();

// ============================================
// FILTER FUNCTIONALITY (for services and blog pages)
// ============================================
function initFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card, .service-card-premium');
    const blogCards = document.querySelectorAll('.blog-card');

    // Determine which cards to filter
    const cards = blogCards.length > 0 ? blogCards : serviceCards;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

initFilter();

// ============================================
// COUNTDOWN TIMER (for coming soon page)
// ============================================
function initCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    const targetDate = new Date(countdownElement.dataset.date).getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownElement.innerHTML = '<h2>We are live!</h2>';
        }
    };

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

initCountdown();

// RTL/LTR toggle functionality is now handled at the top of the file



// ============================================
// HEADER SCROLL EFFECT
// ============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ============================================
// ACCORDION FUNCTIONALITY
// ============================================
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Close all other items in the same accordion container
            const container = item.parentElement;
            container.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

initAccordion();

// ============================================
// DASHBOARD TAB SWITCHING
// ============================================
function initDashboardTabs() {
    const tabs = document.querySelectorAll('.dashboard-tab, .sidenav-item[data-tab]');
    const tabContents = document.querySelectorAll('[data-tab-content]');

    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = tab.getAttribute('data-tab');

            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));

            // Remove active class from all tab contents
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding tab content
            const activeContent = document.querySelector(`[data-tab-content="${tabName}"]`);
            if (activeContent) {
                activeContent.classList.add('active');
            }

            // Save active tab
            localStorage.setItem('activeDashboardTab', tabName);
        });
    });

    // Activate saved tab or first tab
    const savedTab = localStorage.getItem('activeDashboardTab');
    const activeTab = Array.from(tabs).find(tab => tab.getAttribute('data-tab') === savedTab) || tabs[0];
    if (activeTab) {
        activeTab.click();
    }
}

initDashboardTabs();
initFilter();

// ============================================
// DASHBOARD MOBILE MENU TOGGLE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const dashboardSidenav = document.querySelector('.dashboard-sidenav');
    const body = document.body;

    if (mobileMenuToggle && dashboardSidenav) {
        console.log('Mobile Menu Toggle Initialized 🛠️');

        mobileMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = dashboardSidenav.classList.toggle('open');
            body.classList.toggle('sidebar-open', isOpen);
            console.log('Sidebar Toggled:', isOpen);
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 968 && dashboardSidenav.classList.contains('open')) {
                if (!dashboardSidenav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                    dashboardSidenav.classList.remove('open');
                    body.classList.remove('sidebar-open');
                    console.log('Sidebar Closed via Outside Click');
                }
            }
        });

        // Close sidebar when clicking a menu item on mobile
        const sidenavItems = document.querySelectorAll('.sidenav-item, .dashboard-tab');
        sidenavItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 968) {
                    dashboardSidenav.classList.remove('open');
                    body.classList.remove('sidebar-open');
                }
            });
        });
    } else {
        console.warn('Dashboard elements not found for mobile toggle');
    }
});

console.log('Lovora Template - JavaScript Loaded Successfully ✨');

