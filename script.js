// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger menu
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.toggle('active'));
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Booking Form Handling
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        const bookingData = Object.fromEntries(formData);
        
        // Basic validation
        if (!bookingData.name || !bookingData.email || !bookingData.phone || !bookingData.weekend || !bookingData.address) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(bookingData.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
        if (!phoneRegex.test(bookingData.phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // Date validation - ensure it's a future date
        const selectedDate = new Date(bookingData.weekend);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Please select a future date for your booking.');
            return;
        }
        
        // Show success message
        showBookingSuccess(bookingData);
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const contactData = Object.fromEntries(formData);
        
        // Basic validation
        if (!contactData.contactName || !contactData.contactEmail || !contactData.contactMessage) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactData.contactEmail)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show success message
        showContactSuccess();
    });
}

// Success message functions
function showBookingSuccess(bookingData) {
    const bookingSection = document.getElementById('booking');
    const existingMessage = bookingSection.querySelector('.success-message');
    
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="background: #d4edda; border: 1px solid #c3e6cb; color: #155724; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin-bottom: 10px;">Booking Request Submitted!</h3>
            <p>Thank you for your booking request, ${bookingData.name}!</p>
            <p>We'll confirm your availability for ${bookingData.weekend} within 2 hours.</p>
            <p>You'll receive a confirmation email at ${bookingData.email}.</p>
        </div>
    `;
    
    bookingSection.insertBefore(successMessage, bookingSection.firstChild);
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
    
    // Reset form
    bookingForm.reset();
}

function showContactSuccess() {
    const contactSection = document.getElementById('contact');
    const existingMessage = contactSection.querySelector('.success-message');
    
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="background: #d4edda; border: 1px solid #c3e6cb; color: #155724; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin-bottom: 10px;">Message Sent!</h3>
            <p>Thank you for your message. We'll get back to you within 24 hours.</p>
        </div>
    `;
    
    contactSection.insertBefore(successMessage, contactSection.firstChild);
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
    
    // Reset form
    contactForm.reset();
}

// Date picker enhancement - set minimum date to today
const weekendInput = document.getElementById('weekend');
if (weekendInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    
    weekendInput.min = `${yyyy}-${mm}-${dd}`;
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .area-card, .pricing-card, .step');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Phone number formatting
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 4) {
                value = value;
            } else if (value.length <= 7) {
                value = value.slice(0, 4) + ' ' + value.slice(4);
            } else {
                value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7, 10);
            }
        }
        
        e.target.value = value;
    });
});

// Service area cards hover effect
const areaCards = document.querySelectorAll('.area-card');
areaCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Pricing calculator for extras
const extraCheckboxes = document.querySelectorAll('input[name="extras"]');
const bookButton = document.querySelector('button[type="submit"]');

if (extraCheckboxes.length > 0 && bookButton) {
    function updatePrice() {
        let basePrice = 600;
        let additionalDays = 0;
        let hasAttachments = false;
        
        extraCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                if (checkbox.value === 'additional-days') {
                    additionalDays = 1; // Default to 1 additional day
                } else if (checkbox.value === 'attachments') {
                    hasAttachments = true;
                }
            }
        });
        
        let totalPrice = basePrice + (additionalDays * 150);
        let buttonText = `Book Now - $${totalPrice}`;
        
        if (hasAttachments) {
            buttonText += ' + Attachments';
        }
        
        bookButton.textContent = buttonText;
    }
    
    extraCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updatePrice);
    });
}

// Lazy loading for images (when you add real images later)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add loading state to forms
function addLoadingState(form, button) {
    const originalText = button.textContent;
    button.textContent = 'Processing...';
    button.disabled = true;
    
    // Simulate processing time (remove this when you add real backend)
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Add loading state to booking form
if (bookingForm) {
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    bookingForm.addEventListener('submit', function() {
        addLoadingState(bookingForm, submitButton);
    });
}

// Add loading state to contact form
if (contactForm) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    contactForm.addEventListener('submit', function() {
        addLoadingState(contactForm, submitButton);
    });
}

// Google Analytics tracking (add your GA code here)
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Track booking form submissions
if (bookingForm) {
    bookingForm.addEventListener('submit', function() {
        trackEvent('Booking', 'form_submit', 'weekend_booking');
    });
}

// Track contact form submissions
if (contactForm) {
    contactForm.addEventListener('submit', function() {
        trackEvent('Contact', 'form_submit', 'contact_form');
    });
}

// Track phone clicks
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
    link.addEventListener('click', function() {
        trackEvent('Contact', 'phone_click', 'phone_call');
    });
});

// Track area card clicks
areaCards.forEach(card => {
    card.addEventListener('click', function() {
        const areaName = this.querySelector('h3').textContent;
        trackEvent('Navigation', 'area_click', areaName);
    });
});

// UX & Mobile Improvements for Navigation

document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');
  const navbar = document.querySelector('.navbar');

  // Hamburger menu open/close
  navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is tapped (mobile)
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('active');
    });
  });

  // Add shadow to navbar on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Booking form success message
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      bookingForm.reset();
      showSuccessMessage(bookingForm, 'Thank you! Your booking has been received. We will confirm within 2 hours.');
    });
  }

  // Contact form success message
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      contactForm.reset();
      showSuccessMessage(contactForm, 'Thank you! Your message has been sent. We will reply soon.');
    });
  }

  // Show a success message below the form
  function showSuccessMessage(form, message) {
    let msg = document.createElement('div');
    msg.className = 'success-message';
    msg.innerText = message;
    form.parentNode.insertBefore(msg, form);
    setTimeout(() => {
      msg.remove();
    }, 6000);
  }
});

console.log('The Weekend Warrior website loaded successfully! 🚜'); 