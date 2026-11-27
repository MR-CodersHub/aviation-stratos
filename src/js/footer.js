/* ==========================================================================
   Stratos.aero — Shared Footer & Newsletter Subscription
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const base = isInPages ? '../' : '';
  const pagesBase = isInPages ? '' : 'pages/';

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${base}index.html" class="brand-logo">
              <img src="${base}assets/images/stratos-logo.png" alt="Stratos Logo" class="h-8 w-8 object-contain rounded-md" />
              <span>Stratos</span>
            </a>
            <p>
              Precision ground handling, 24/7 global flight support, and aviation consultancy across 120+ international airports.
            </p>
            <form id="footerNewsletterForm" class="mt-5 flex items-center gap-2 max-w-xs" novalidate>
              <input
                type="email"
                id="footerNewsletterEmail"
                placeholder="Ops updates email..."
                aria-label="Newsletter email"
                class="w-full px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/60 text-sm focus:outline-none focus:border-sky-400"
                required
              />
              <button type="submit" class="px-4 py-2 rounded-full bg-white text-slate-900 font-semibold text-xs hover:bg-slate-100 transition whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p id="footerNewsletterMsg" class="mt-2 text-xs text-sky-300 hidden" role="status"></p>
          </div>

          <div class="footer-col">
            <h4>Company &amp; Pages</h4>
            <ul>
              <li><a href="${base}index.html">Home (General)</a></li>
              <li><a href="${pagesBase}home-2.html">Executive Aviation</a></li>
              <li><a href="${pagesBase}about.html">About Us</a></li>
              <li><a href="${pagesBase}industries.html">Industries Served</a></li>
              <li><a href="${pagesBase}blog.html">Aviation Blog</a></li>
              <li><a href="${pagesBase}pricing.html">Pricing &amp; Plans</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Services &amp; Support</h4>
            <ul>
              <li><a href="${pagesBase}services.html">All Services</a></li>
              <li><a href="${pagesBase}service-details.html?id=ramp-marshalling">Ground Handling</a></li>
              <li><a href="${pagesBase}service-details.html?id=permits-clearance">Flight Support</a></li>
              <li><a href="${pagesBase}service-details.html?id=aviation-consultancy">Aviation Consultancy</a></li>
              <li><a href="${pagesBase}faq.html">Global FAQs</a></li>
              <li><a href="${pagesBase}contact.html">Contact &amp; 24/7 AOG</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Legal &amp; Dispatch</h4>
            <ul>
              <li><a href="${pagesBase}privacy-policy.html">Privacy Policy</a></li>
              <li><a href="${pagesBase}terms-of-service.html">Terms of Service</a></li>
              <li><a href="${pagesBase}coming-soon.html">Station Launch (2027)</a></li>
              <li class="pt-2 text-white/90 font-medium">ops@stratos.aero</li>
              <li class="text-white/75">+44 20 7946 0821 (OCC)</li>
              <li class="text-xs text-white/55">SITA: LONSTXH &bull; AFTN: EGSSSTRX</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 Stratos Aviation Services Ltd. All rights reserved.</span>
          <span>ISAGO &amp; IS-BAH Stage III Certified &bull; 120+ Stations</span>
        </div>
      </div>
    </footer>
  `;

  const newsForm = document.getElementById('footerNewsletterForm');
  const newsEmail = document.getElementById('footerNewsletterEmail');
  const newsMsg = document.getElementById('footerNewsletterMsg');
  if (newsForm && newsEmail && newsMsg) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = newsEmail.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!emailOk) {
        newsMsg.textContent = 'Please enter a valid work email address.';
        newsMsg.className = 'mt-2 text-xs text-rose-300';
        return;
      }
      newsMsg.textContent = `Subscribed ${val} to Stratos NOTAM & operational briefings.`;
      newsMsg.className = 'mt-2 text-xs text-emerald-300';
      newsForm.reset();
    });
  }
});
