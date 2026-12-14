// ===== VYOM TECHNOLOGIEZ — CLIENT ENQUIRY & VALIDATION SYSTEM =====
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('collaborateForm');
    const submitBtn = document.getElementById('questSubmitBtn');
    const errorBanner = document.getElementById('collabErrorBanner');
    const errorText = document.getElementById('collabErrorText');
    const retryBtn = document.getElementById('retrySubmitBtn');
    const successCard = document.getElementById('collabSuccessCard');
    const newEnquiryBtn = document.getElementById('newEnquiryBtn');

    const serviceCheckboxes = Array.from(document.querySelectorAll('.service-checkbox'));
    const servicesSummary = document.getElementById('servicesSelectedSummary');
    const servicesError = document.getElementById('servicesError');

    const clientNameInput = document.getElementById('clientName');
    const clientNameError = document.getElementById('clientNameError');
    const clientEmailInput = document.getElementById('clientEmail');
    const clientEmailError = document.getElementById('clientEmailError');
    const countryCodeSelect = document.getElementById('countryCode');
    const clientPhoneInput = document.getElementById('clientPhone');
    const clientPhoneError = document.getElementById('clientPhoneError');
    const referenceUrlInput = document.getElementById('referenceUrl');
    const referenceUrlError = document.getElementById('referenceUrlError');
    const descInput = document.getElementById('projectDescription');
    const descError = document.getElementById('projectDescriptionError');
    const descCharCount = document.getElementById('descCharCount');
    const honeypotInput = document.getElementById('botField');

    if (!form || !submitBtn) return;

    let isSubmitting = false;

    function setFieldError(inputEl, errorEl, message) {
        if (errorEl) errorEl.textContent = message;
        if (inputEl) {
            if (message) {
                inputEl.setAttribute('aria-invalid', 'true');
                inputEl.classList.add('input-invalid');
            } else {
                inputEl.removeAttribute('aria-invalid');
                inputEl.classList.remove('input-invalid');
            }
        }
    }

    function syncServicesSummary() {
        const selected = serviceCheckboxes
            .filter((cb) => cb.checked)
            .map((cb) => cb.value);
        if (servicesSummary) servicesSummary.value = selected.join(', ');
        if (selected.length > 0 && servicesError) servicesError.textContent = '';
        return selected;
    }

    function validateName() {
        const val = clientNameInput.value.trim();
        if (!val) {
            setFieldError(clientNameInput, clientNameError, 'Please enter your name.');
            return false;
        }
        if (val.length > 100) {
            setFieldError(clientNameInput, clientNameError, 'Name must be 100 characters or fewer.');
            return false;
        }
        setFieldError(clientNameInput, clientNameError, '');
        return true;
    }

    function validateEmail() {
        const val = clientEmailInput.value.trim();
        clientEmailInput.value = val;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) {
            setFieldError(clientEmailInput, clientEmailError, 'Please enter your email address.');
            return false;
        }
        if (!emailRegex.test(val)) {
            setFieldError(clientEmailInput, clientEmailError, 'Please enter a valid email address.');
            return false;
        }
        setFieldError(clientEmailInput, clientEmailError, '');
        return true;
    }

    function validatePhone() {
        const raw = clientPhoneInput.value.trim();
        const digits = raw.replace(/[^\d]/g, '');
        const code = countryCodeSelect ? countryCodeSelect.value : '+91';

        if (!raw) {
            setFieldError(clientPhoneInput, clientPhoneError, 'Please enter your phone number.');
            return false;
        }

        if (code === '+91') {
            if (digits.length !== 10) {
                setFieldError(clientPhoneInput, clientPhoneError, 'Please enter a valid 10-digit Indian mobile number.');
                return false;
            }
        } else if (code === '+1') {
            if (digits.length !== 10) {
                setFieldError(clientPhoneInput, clientPhoneError, 'Please enter a valid 10-digit US/Canada number.');
                return false;
            }
        } else {
            if (digits.length < 7 || digits.length > 15) {
                setFieldError(clientPhoneInput, clientPhoneError, 'Please enter a valid phone number (7 to 15 digits).');
                return false;
            }
        }

        setFieldError(clientPhoneInput, clientPhoneError, '');
        return true;
    }

    function validateReferenceUrl() {
        if (!referenceUrlInput) return true;
        const val = referenceUrlInput.value.trim();
        referenceUrlInput.value = val;
        if (!val) {
            setFieldError(referenceUrlInput, referenceUrlError, '');
            return true;
        }
        try {
            const parsed = new URL(val);
            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
                setFieldError(referenceUrlInput, referenceUrlError, 'URL must start with https:// or http://.');
                return false;
            }
            setFieldError(referenceUrlInput, referenceUrlError, '');
            return true;
        } catch {
            setFieldError(referenceUrlInput, referenceUrlError, 'Please enter a valid URL (e.g., https://example.com).');
            return false;
        }
    }

    function validateDescription() {
        const val = descInput.value.trim();
        if (!val) {
            setFieldError(descInput, descError, 'Please describe your project requirements.');
            return false;
        }
        if (val.length < 20) {
            setFieldError(descInput, descError, 'Please provide at least 20 characters so we can understand your idea.');
            return false;
        }
        if (val.length > 2000) {
            setFieldError(descInput, descError, 'Description must be 2000 characters or fewer.');
            return false;
        }
        setFieldError(descInput, descError, '');
        return true;
    }

    function validateServices() {
        const selected = syncServicesSummary();
        if (selected.length === 0) {
            if (servicesError) servicesError.textContent = 'Please select at least one service.';
            return false;
        }
        return true;
    }

    function updateSubmitReadiness() {
        const hasServices = serviceCheckboxes.some((cb) => cb.checked);
        const hasName = clientNameInput.value.trim().length > 0;
        const hasEmail = clientEmailInput.value.trim().length > 0;
        const hasPhone = clientPhoneInput.value.trim().length > 0;
        const hasDesc = descInput.value.trim().length >= 20;
        submitBtn.disabled = isSubmitting || !(hasServices && hasName && hasEmail && hasPhone && hasDesc);
    }

    serviceCheckboxes.forEach((cb) => {
        cb.addEventListener('change', () => {
            syncServicesSummary();
            updateSubmitReadiness();
        });
    });

    clientNameInput.addEventListener('input', () => {
        if (clientNameError.textContent) validateName();
        updateSubmitReadiness();
    });
    clientNameInput.addEventListener('blur', validateName);

    clientEmailInput.addEventListener('input', () => {
        if (clientEmailError.textContent) validateEmail();
        updateSubmitReadiness();
    });
    clientEmailInput.addEventListener('blur', validateEmail);

    clientPhoneInput.addEventListener('input', () => {
        if (clientPhoneError.textContent) validatePhone();
        updateSubmitReadiness();
    });
    clientPhoneInput.addEventListener('blur', validatePhone);
    if (countryCodeSelect) {
        countryCodeSelect.addEventListener('change', () => {
            if (clientPhoneInput.value.trim()) validatePhone();
        });
    }

    if (referenceUrlInput) {
        referenceUrlInput.addEventListener('blur', validateReferenceUrl);
    }

    descInput.addEventListener('input', () => {
        if (descCharCount) descCharCount.textContent = `${descInput.value.length} / 2000`;
        if (descError.textContent) validateDescription();
        updateSubmitReadiness();
    });
    descInput.addEventListener('blur', validateDescription);

    async function submitBrief() {
        if (isSubmitting) return;

        // Honeypot bot check
        if (honeypotInput && honeypotInput.value.trim() !== '') {
            return;
        }

        const okServices = validateServices();
        const okName = validateName();
        const okEmail = validateEmail();
        const okPhone = validatePhone();
        const okUrl = validateReferenceUrl();
        const okDesc = validateDescription();

        if (!(okServices && okName && okEmail && okPhone && okUrl && okDesc)) {
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            else if (!okServices && serviceCheckboxes[0]) serviceCheckboxes[0].focus();
            return;
        }

        isSubmitting = true;
        submitBtn.disabled = true;
        const originalHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>Sending Project Brief...</span>';
        if (errorBanner) errorBanner.hidden = true;

        try {
            const formData = new FormData(form);
            const encoded = new URLSearchParams(formData).toString();

            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: encoded
            });

            if (!response.ok) {
                throw new Error('Submission failed');
            }

            // Confirmed receipt: show success state and reset form
            form.reset();
            if (descCharCount) descCharCount.textContent = '0 / 2000';
            syncServicesSummary();
            form.hidden = true;
            if (successCard) {
                successCard.hidden = false;
                successCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } catch {
            // Preserve all entered form values and offer retry
            if (errorText) {
                errorText.textContent = 'We could not deliver your brief right now. Please try again or reach out via email or Vyom TechnologieZ.';
            }
            if (errorBanner) errorBanner.hidden = false;
        } finally {
            isSubmitting = false;
            submitBtn.innerHTML = originalHtml;
            updateSubmitReadiness();
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitBrief();
    });

    if (retryBtn) {
        retryBtn.addEventListener('click', () => submitBrief());
    }

    if (newEnquiryBtn) {
        newEnquiryBtn.addEventListener('click', () => {
            if (successCard) successCard.hidden = true;
            form.hidden = false;
            updateSubmitReadiness();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    updateSubmitReadiness();
});
