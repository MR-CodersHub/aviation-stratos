/* ==========================================================================
   Stratos.aero — Shared UI Helpers (FAQ Accordions, Countdown, Icons)
   ========================================================================== */

window.bindFaqAccordions = function bindFaqAccordions() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    if (trigger.dataset.bound) return;
    trigger.dataset.bound = 'true';
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  window.bindFaqAccordions();

  // Coming Soon Countdown Timer
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMins');
  const secsEl = document.getElementById('cdSecs');

  if (daysEl && hoursEl && minsEl && secsEl) {
    const targetDate = new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).getTime();
    const updateTimer = () => {
      const diff = Math.max(0, targetDate - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      daysEl.textContent = String(d).padStart(2, '0');
      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    };
    updateTimer();
    setInterval(updateTimer, 1000);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
