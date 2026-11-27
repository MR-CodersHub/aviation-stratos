/* ==========================================================================
   Stratos.aero — Services Listing Filter & Dynamic Service Details Loader
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Services Listing Page: Category Filter Tabs
  const tabButtons = document.querySelectorAll('[data-service-tab]');
  const serviceBlocks = document.querySelectorAll('[data-service-category]');

  if (tabButtons.length && serviceBlocks.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-service-tab');
        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        serviceBlocks.forEach((block) => {
          const cat = block.getAttribute('data-service-category');
          block.style.display = target === 'all' || cat === target ? '' : 'none';
        });
      });
    });
  }

  // 2. Service Details Page: Dynamic ?id=... Rendering
  const detailContainer = document.getElementById('serviceDetailMount');
  if (!detailContainer || !window.STRATOS_SERVICES) return;

  const params = new URLSearchParams(window.location.search);
  const serviceId = params.get('id') || 'ramp-marshalling';
  const service = window.STRATOS_SERVICES[serviceId] || window.STRATOS_SERVICES['ramp-marshalling'];

  document.title = `${service.title} — Stratos`;

  const eyebrow = document.getElementById('serviceDetailEyebrow');
  const titleEl = document.getElementById('serviceDetailTitle');
  const taglineEl = document.getElementById('serviceDetailTagline');
  if (eyebrow) eyebrow.textContent = `${service.categoryLabel} • ${service.certifications}`;
  if (titleEl) titleEl.textContent = service.title;
  if (taglineEl) taglineEl.textContent = service.tagline;

  const featuresHtml = service.features
    .map(
      (f) => `
      <li>
        <span class="check-icon" aria-hidden="true">&#10003;</span>
        <span>${f}</span>
      </li>`
    )
    .join('');

  const faqsHtml = service.faqs
    .map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <i data-lucide="chevron-down" class="w-4 h-4"></i>
        </button>
        <div class="faq-body">${item.a}</div>
      </div>`
    )
    .join('');

  const tiersHtml = service.tiers
    .map(
      (t) => `
      <article class="card ${t.featured ? 'ring-2 ring-sky-500' : ''}">
        <span class="section-kicker">${t.featured ? 'Most Requested' : 'Standard Tier'}</span>
        <h3>${t.name}</h3>
        <div class="text-3xl font-bold my-2" style="color: var(--ink-primary);">${t.price} <span class="text-sm font-normal" style="color: var(--ink-muted);">/ ${t.unit}</span></div>
        <ul class="check-list" style="margin: 1rem 0 1.5rem;">
          ${t.items.map((i) => `<li><span class="check-icon">&#10003;</span><span>${i}</span></li>`).join('')}
        </ul>
        <a href="contact.html?ref=${encodeURIComponent(service.title + ' - ' + t.name)}" class="${t.featured ? 'btn-primary' : 'btn-outline'}" style="width: 100%;">Request This Tier</a>
      </article>`
    )
    .join('');

  const otherServicesHtml = Object.values(window.STRATOS_SERVICES)
    .filter((s) => s.id !== service.id)
    .slice(0, 3)
    .map(
      (s) => `
      <article class="card">
        <span class="section-kicker">${s.categoryLabel}</span>
        <h3>${s.title}</h3>
        <p>${s.tagline}</p>
        <a href="service-details.html?id=${s.id}" class="card-link">View Service Details &rarr;</a>
      </article>`
    )
    .join('');

  detailContainer.innerHTML = `
    <section class="section section-alt">
      <div class="container">
        <div class="split-showcase">
          <div class="showcase-image-wrap">
            <img src="${service.image}" alt="${service.title}" />
          </div>
          <div>
            <span class="section-kicker">Operational Scope &bull; SLA: ${service.sla}</span>
            <h2 class="section-title">Service Overview &amp; Deliverables</h2>
            <p class="section-desc">${service.description}</p>
            <ul class="check-list">${featuresHtml}</ul>
            <div class="flex flex-wrap gap-3">
              <a href="contact.html?ref=${encodeURIComponent(service.title)}" class="btn-primary">Book ${service.categoryLabel}</a>
              <a href="services.html" class="btn-outline">All Services</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header centered">
          <span class="section-kicker">Transparent Rates</span>
          <h2 class="section-title">${service.title} Pricing Tiers</h2>
          <p class="section-desc">Standardized station rates with zero hidden surcharges. Volume &amp; multi-station airline contracts available.</p>
        </div>
        <div class="grid-3">${tiersHtml}</div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container max-w-4xl">
        <div class="section-header centered">
          <span class="section-kicker">Service FAQs</span>
          <h2 class="section-title">Common Operational Questions</h2>
        </div>
        <div class="faq-list">${faqsHtml}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">Related Capabilities</span>
          <h2 class="section-title">Explore Other Aviation Services</h2>
        </div>
        <div class="grid-3">${otherServicesHtml}</div>
      </div>
    </section>
  `;

  if (window.lucide) window.lucide.createIcons();
  if (window.bindFaqAccordions) window.bindFaqAccordions();
});
