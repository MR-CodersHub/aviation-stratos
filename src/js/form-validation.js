/* ==========================================================================
   Stratos.aero — Client-Side Form Validation & Acknowledgements
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. Home Hero Quick Dispatch Bar (index.html & home-2.html)
  const heroForm = document.getElementById('heroDispatchForm');
  const heroInput = document.getElementById('heroDispatchInput');
  const heroFeedback = document.getElementById('heroDispatchFeedback');

  if (heroForm && heroInput && heroFeedback) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = heroInput.value.trim();
      if (val.length < 3) {
        heroFeedback.textContent = 'Please enter a valid work email or 4-letter ICAO code (e.g. EGLL).';
        heroFeedback.classList.add('visible');
        heroInput.focus();
        return;
      }
      heroFeedback.textContent = `Dispatch desk notified for "${val}". Redirecting to full request...`;
      heroFeedback.classList.add('visible');
      const target = window.location.pathname.includes('/pages/') ? 'contact.html' : 'pages/contact.html';
      setTimeout(() => {
        window.location.href = `${target}?ref=${encodeURIComponent(val)}`;
      }, 900);
    });
  }

  // 2. Contact Page Full Validation (pages/contact.html)
  const contactForm = document.getElementById('serviceEnquiryForm');
  const contactSuccess = document.getElementById('contactSuccessBanner');

  if (contactForm) {
    // Prefill from ?ref= query parameter
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      const emailField = document.getElementById('enquiryEmail');
      const notesField = document.getElementById('enquiryNotes');
      if (ref.includes('@') && emailField) {
        emailField.value = ref;
      } else if (notesField) {
        notesField.value = `Enquiry reference: ${ref}`;
      }
    }

    const setFieldError = (inputId, errorId, message) => {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errorId);
      if (input) input.classList.toggle('input-invalid', Boolean(message));
      if (err) err.textContent = message || '';
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('enquiryName')?.value.trim() || '';
      const company = document.getElementById('enquiryCompany')?.value.trim() || '';
      const email = document.getElementById('enquiryEmail')?.value.trim() || '';
      const icao = document.getElementById('enquiryIcao')?.value.trim() || '';
      const service = document.getElementById('enquiryService')?.value || 'Aviation Services';

      if (name.length < 2) {
        setFieldError('enquiryName', 'errName', 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError('enquiryName', 'errName', '');
      }

      if (company.length < 2) {
        setFieldError('enquiryCompany', 'errCompany', 'Please enter your airline or organization.');
        valid = false;
      } else {
        setFieldError('enquiryCompany', 'errCompany', '');
      }

      if (!emailRegex.test(email)) {
        setFieldError('enquiryEmail', 'errEmail', 'Please enter a valid work email address.');
        valid = false;
      } else {
        setFieldError('enquiryEmail', 'errEmail', '');
      }

      if (icao && icao.length < 3) {
        setFieldError('enquiryIcao', 'errIcao', 'Enter a valid 4-letter ICAO code or route.');
        valid = false;
      } else {
        setFieldError('enquiryIcao', 'errIcao', '');
      }

      if (!valid) return;

      if (contactSuccess) {
        const refNum = Math.floor(1000 + Math.random() * 9000);
        contactSuccess.innerHTML = `<strong>Enquiry Confirmed (Ref #STR-${refNum}):</strong> Thank you, ${name} (${company}). Our 24/7 Operations Control Center has received your <em>${service}</em> request and will respond to <strong>${email}</strong> within 15 minutes.`;
        contactSuccess.classList.add('visible');
      }
      contactForm.reset();
    });
  }

  // 3. Coming Soon Notification Form
  const notifyForm = document.getElementById('comingSoonNotifyForm');
  const notifyInput = document.getElementById('comingSoonEmail');
  const notifyMsg = document.getElementById('comingSoonMsg');

  if (notifyForm && notifyInput && notifyMsg) {
    notifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = notifyInput.value.trim();
      if (!emailRegex.test(val)) {
        notifyMsg.textContent = 'Please enter a valid email address.';
        notifyMsg.className = 'mt-3 text-sm text-rose-400';
        return;
      }
      notifyMsg.textContent = `Confirmed: ${val} will be notified when the new Gulf & APAC FBO terminals go live.`;
      notifyMsg.className = 'mt-3 text-sm text-emerald-400';
      notifyForm.reset();
    });
  }
});
