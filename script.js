// Add smooth scrolling for better navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add animation on scroll
const elements = document.querySelectorAll('.step, .feature, .testimonial, .referral-feature');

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

elements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(element);
});

// Email form functionality
const emailForm = document.querySelector('.signup-form');
const emailInput = document.querySelector('.email-input');

emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (emailInput.value) {
        alert('Thanks for joining our waitlist! We\'ll be in touch soon.');
        emailInput.value = '';
    }
});

// Make the waitlist button work with the form
document.querySelector('.waitlist-btn').addEventListener('click', function() {
    emailForm.dispatchEvent(new Event('submit'));
});