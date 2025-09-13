// Mobile Menu Functionality
const hamburgerMenu = document.querySelector('.hamburger-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const body = document.body;

// Toggle mobile menu
function toggleMobileMenu() {
    hamburgerMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
    body.style.overflow = body.style.overflow === 'hidden' ? '' : 'hidden';
}

// Event listeners for mobile menu
hamburgerMenu.addEventListener('click', toggleMobileMenu);
mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu-items a').forEach(link => {
    link.addEventListener('click', () => {
        toggleMobileMenu();
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Form state
    let isFormSubmitted = false;
    let formTimeout;

    // Function to open floating form
    function openFloatingForm() {
        if (!isFormSubmitted) {
            document.querySelector('.floating-contact-form').classList.add('active');
            document.querySelector('.floating-contact-button').style.display = 'none';
        }
    }

    // Function to close floating form
    function closeFloatingForm() {
        document.querySelector('.floating-contact-form').classList.remove('active');
        document.querySelector('.floating-contact-button').style.display = 'flex';
        
        // Set timeout to reopen if form wasn't submitted
        if (!isFormSubmitted) {
            clearTimeout(formTimeout);
            formTimeout = setTimeout(openFloatingForm, 2000);
        }
    }

    // Form validation
    window.validateFloatingForm = function(event) {
        event.preventDefault();
        
        const name = document.getElementById('floatingName').value.trim();
        const email = document.getElementById('floatingEmail').value.trim();
        const phone = document.getElementById('floatingPhone').value.trim();
        const message = document.getElementById('floatingMessage').value.trim();
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+?[\d\s-]{10,}$/;
        
        let isValid = true;
        let errorMessage = '';

        if (name.length < 2) {
            errorMessage += 'Please enter a valid name (at least 2 characters)\n';
            isValid = false;
        }

        if (!emailRegex.test(email)) {
            errorMessage += 'Please enter a valid email address\n';
            isValid = false;
        }

        if (!phoneRegex.test(phone)) {
            errorMessage += 'Please enter a valid phone number\n';
            isValid = false;
        }

        if (message.length < 10) {
            errorMessage += 'Please enter a message (at least 10 characters)\n';
            isValid = false;
        }

        if (!isValid) {
            alert(errorMessage);
            return false;
        }

        // If validation passes
        isFormSubmitted = true;
        alert('Thank you for your message! We will get back to you soon.');
        document.getElementById('floatingForm').reset();
        closeFloatingForm();
        return false;
    };

    // Event listeners
    document.querySelector('.floating-contact-button').addEventListener('click', openFloatingForm);
    document.querySelector('.close-floating-form').addEventListener('click', function(e) {
        e.preventDefault();
        closeFloatingForm();
    });

    // Open form when page loads
    setTimeout(openFloatingForm, 1000);

    // Smooth scrolling for navigation links with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                
                window.scrollTo({
                    top: targetPosition - navbarHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Get navbar height for offset
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar.offsetHeight;
            
            // Get the target's position
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            
            // Scroll to element with navbar offset
            window.scrollTo({
                top: targetPosition - navbarHeight,
                behavior: 'smooth'
            });
        }
    });
});

// Floating Contact Form Functionality
const floatingContactButton = document.querySelector('.floating-contact-button');
const floatingContactForm = document.querySelector('.floating-contact-form');
const closeFloatingForm = document.querySelector('.close-floating-form');

// Toggle form visibility
function toggleFloatingForm() {
    floatingContactForm.classList.toggle('active');
}

// Event listeners for floating form
floatingContactButton.addEventListener('click', toggleFloatingForm);
closeFloatingForm.addEventListener('click', toggleFloatingForm);

// Close form when clicking outside
document.addEventListener('click', (e) => {
    if (!floatingContactForm.contains(e.target) && 
        !floatingContactButton.contains(e.target) && 
        floatingContactForm.classList.contains('active')) {
        floatingContactForm.classList.remove('active');
    }
});

// Floating form validation
function validateFloatingForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('floatingName').value.trim();
    const email = document.getElementById('floatingEmail').value.trim();
    const phone = document.getElementById('floatingPhone').value.trim();
    
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Simple phone validation regex
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    
    let isValid = true;
    let errorMessage = '';

    if (name.length < 2) {
        errorMessage += 'Please enter a valid name (at least 2 characters)\n';
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        errorMessage += 'Please enter a valid email address\n';
        isValid = false;
    }

    if (!phoneRegex.test(phone)) {
        errorMessage += 'Please enter a valid phone number\n';
        isValid = false;
    }

    if (!isValid) {
        alert(errorMessage);
        return false;
    }

    // If validation passes, show success message
    alert('Thank you for your message! We will get back to you soon.');
    document.getElementById('floatingForm').reset();
    floatingContactForm.classList.remove('active');
    return false;
}

// Form validation
function validateForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Simple phone validation regex (accepts various formats)
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    
    let isValid = true;
    let errorMessage = '';

    if (name.length < 2) {
        errorMessage += 'Please enter a valid name (at least 2 characters)\n';
        isValid = false;
    }

    if (!emailRegex.test(email)) {
        errorMessage += 'Please enter a valid email address\n';
        isValid = false;
    }

    if (!phoneRegex.test(phone)) {
        errorMessage += 'Please enter a valid phone number\n';
        isValid = false;
    }

    if (message.length < 10) {
        errorMessage += 'Please enter a message (at least 10 characters)\n';
        isValid = false;
    }

    if (!isValid) {
        alert(errorMessage);
        return false;
    }

    // If validation passes, show success message
    alert('Thank you for your message! We will get back to you soon.');
    document.getElementById('contactForm').reset();
    return false;
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});
