// Contact Form Handler for Kr's Web Page

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');
    
    if (!contactForm) return;
    
    // Form validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validateForm(formData) {
        const errors = [];
        
        if (!formData.get('name') || formData.get('name').trim().length < 2) {
            errors.push('Please enter a valid name (at least 2 characters)');
        }
        
        if (!validateEmail(formData.get('email'))) {
            errors.push('Please enter a valid email address');
        }
        
        if (!formData.get('subject') || formData.get('subject').trim().length < 3) {
            errors.push('Please enter a subject (at least 3 characters)');
        }
        
        if (!formData.get('message') || formData.get('message').trim().length < 10) {
            errors.push('Please enter a message (at least 10 characters)');
        }
        
        return errors;
    }
    
    // Show message
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Validate form
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            showMessage(errors.join('. '), 'error');
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Success simulation
            showMessage('Thank you for your message! I will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            
            // Log form data (for demonstration)
            console.log('Form submitted with data:');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }
            
            // In production, you would send the data to a server:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     body: formData
            // })
            // .then(response => response.json())
            // .then(data => {
            //     showMessage('Thank you for your message!', 'success');
            //     contactForm.reset();
            // })
            // .catch(error => {
            //     showMessage('Sorry, there was an error sending your message.', 'error');
            // })
            // .finally(() => {
            //     submitBtn.disabled = false;
            //     submitBtn.textContent = 'Send Message';
            // });
            
        }, 1500); // Simulated delay
    });
    
    // Real-time validation feedback
    const inputs = contactForm.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#4caf50';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--primary-color)';
            formMessage.style.display = 'none';
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#4caf50';
            } else {
                this.style.borderColor = 'var(--border-color)';
            }
        });
    });
    
    // Add character counter for message textarea
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const counterDiv = document.createElement('div');
        counterDiv.className = 'char-counter';
        counterDiv.style.cssText = `
            text-align: right;
            font-size: 0.875rem;
            color: #666;
            margin-top: 0.25rem;
        `;
        messageTextarea.parentElement.appendChild(counterDiv);
        
        function updateCounter() {
            const count = messageTextarea.value.length;
            const maxLength = 500;
            counterDiv.textContent = `${count}/${maxLength} characters`;
            
            if (count > maxLength) {
                counterDiv.style.color = '#f44336';
                messageTextarea.value = messageTextarea.value.substring(0, maxLength);
            } else if (count > maxLength * 0.9) {
                counterDiv.style.color = '#ff9800';
            } else {
                counterDiv.style.color = '#666';
            }
        }
        
        messageTextarea.addEventListener('input', updateCounter);
        updateCounter();
    }
    
    // Social link interactions
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // If links are not set up, show message
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                const platform = this.getAttribute('title');
                showMessage(`${platform} link coming soon!`, 'error');
            }
        });
    });
    
    // Form animation on load
    const formGroups = contactForm.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    console.log('Contact form initialized successfully! 📧');
});

// Prevent spam by limiting form submissions
let lastSubmitTime = 0;
const SUBMIT_COOLDOWN = 3000; // 3 seconds

function canSubmitForm() {
    const currentTime = Date.now();
    if (currentTime - lastSubmitTime < SUBMIT_COOLDOWN) {
        return false;
    }
    lastSubmitTime = currentTime;
    return true;
}

// Export for use in other scripts if needed
window.ContactForm = {
    canSubmitForm
};
