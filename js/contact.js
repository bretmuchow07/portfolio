// Contact Form Functionality for Bret's Corner Portfolio

document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        initializeContactForm();
    }
});

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form || form._contactBound) return;
    form._contactBound = true;

    form.addEventListener('submit', handleFormSubmission);

    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearValidation);
    });

    const messageField = document.getElementById('message');
    if (messageField) {
        addCharacterCounter(messageField);
    }
}

function handleFormSubmission(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) {
            firstInvalid.setAttribute('aria-invalid', 'true');
            firstInvalid.focus();
        }
        showAlert('Please complete the highlighted fields before sending.', 'danger', 'fa-exclamation-triangle');
        return;
    }

    setLoadingState(submitBtn, true);

    submitToFormspree(form, formData)
        .then(() => {
            handleSubmissionSuccess(form, submitBtn);
        })
        .catch(error => {
            handleSubmissionError(submitBtn, error);
        });
}

function submitToFormspree(form, formData) {
    return fetch(form.action, {
        method: form.method || 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    }).then(async response => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const detail = Array.isArray(data.errors) && data.errors.length
                ? data.errors.map(err => err.message).join(' ')
                : 'Unable to send message right now.';
            throw new Error(detail);
        }
        return data;
    });
}

function handleSubmissionSuccess(form, submitBtn) {
    setLoadingState(submitBtn, false);

    showAlert(
        'Message sent. I will reply within 24 hours.',
        'success',
        'fa-check-circle'
    );

    form.reset();
    form.classList.remove('was-validated');

    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.classList.remove('is-valid', 'is-invalid');
        field.setAttribute('aria-invalid', 'false');
    });

    const counter = form.querySelector('.character-counter');
    if (counter) {
        const messageField = document.getElementById('message');
        const maxLength = messageField ? (messageField.getAttribute('maxlength') || 1000) : 1000;
        counter.innerHTML = `<small>0 / ${maxLength} characters</small>`;
        counter.classList.remove('text-warning');
    }

    const alert = document.querySelector('.contact-alert');
    if (alert) {
        alert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function handleSubmissionError(submitBtn, error) {
    setLoadingState(submitBtn, false);

    const detail = error && error.message ? `${error.message} ` : '';
    showAlert(
        `${detail}Please try again or email directly at <a href="mailto:bmuchow07@gmail.com" class="fw-medium">bmuchow07@gmail.com</a>.`,
        'danger',
        'fa-exclamation-triangle'
    );

    console.error('Form submission error:', error);
}

function setLoadingState(button, isLoading) {
    if (!button) return;
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Sending...
        `;
        button.disabled = true;
        button.classList.add('btn-loading');
    } else {
        button.innerHTML = button.dataset.originalText || 'Send message';
        button.disabled = false;
        button.classList.remove('btn-loading');
    }
}

function validateField(e) {
    const field = e.target;
    const isValid = field.checkValidity();

    if (!isValid) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        field.setAttribute('aria-invalid', 'true');
    } else {
        field.classList.add('is-valid');
        field.classList.remove('is-invalid');
        field.setAttribute('aria-invalid', 'false');
    }
}

function clearValidation(e) {
    const field = e.target;
    field.classList.remove('is-invalid', 'is-valid');
    field.setAttribute('aria-invalid', 'false');
}

function showAlert(message, type = 'info', icon = 'fa-info-circle') {
    const existingAlerts = document.querySelectorAll('.contact-alert');
    existingAlerts.forEach(alert => alert.remove());

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show contact-alert mt-3`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        <i class="fas ${icon} me-2"></i>
        <span>${message}</span>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    const form = document.getElementById('contactForm');
    if (form && form.parentNode) {
        form.parentNode.insertBefore(alertDiv, form.nextSibling);
    }

    if (type === 'success') {
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
}

function addCharacterCounter(textArea) {
    if (!textArea || !textArea.parentNode) return;
    const existingCounter = textArea.parentNode.querySelector('.character-counter');
    if (existingCounter) return;

    const maxLength = 1000;
    const counter = document.createElement('div');
    counter.className = 'character-counter text-muted text-end mt-1';
    counter.innerHTML = `<small>0 / ${maxLength} characters</small>`;

    textArea.parentNode.appendChild(counter);
    textArea.setAttribute('maxlength', maxLength);

    textArea.addEventListener('input', function () {
        const currentLength = this.value.length;
        counter.innerHTML = `<small>${currentLength} / ${maxLength} characters</small>`;

        if (currentLength > maxLength * 0.9) {
            counter.classList.add('text-warning');
        } else {
            counter.classList.remove('text-warning');
        }
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeContactForm,
        submitToFormspree,
        showAlert
    };
} else {
    window.ContactForm = {
        initializeContactForm,
        submitToFormspree,
        showAlert
    };
}
