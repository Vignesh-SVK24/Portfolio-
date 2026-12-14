// ===== COLLABORATION FORM HANDLER (Netlify Forms + Accessible Feedback) =====
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('collaborateForm');
    const submitBtn = document.getElementById('questSubmitBtn');
    const statusEl = document.getElementById('collabStatus');

    if (!form || !submitBtn || !statusEl) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const originalHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>Sending Quest...</span>';
        statusEl.className = 'collab-status';
        statusEl.textContent = '';

        try {
            const formData = new FormData(form);
            const encoded = new URLSearchParams(formData).toString();

            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: encoded
            });

            if (response.ok) {
                statusEl.className = 'collab-status success';
                statusEl.textContent = 'Thank you! Your quest has been received.';
                form.reset();
            } else {
                throw new Error('Submission returned status ' + response.status);
            }
        } catch (err) {
            statusEl.className = 'collab-status error';
            statusEl.textContent = 'Could not send form right now. Please reach out directly via email or Vyom TechnologieZ.';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHtml;
            return;
        }

        submitBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i><span>Quest Sent</span>';
    });
});
