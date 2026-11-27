/* ==========================================================================
   Stratos.aero — Blog Search/Filter & Dynamic Article Details Loader
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const blogs = window.STRATOS_BLOGS || [];

  // 1. Blog Listing Page: Render + Client-Side Search & Category Filter
  const blogGrid = document.getElementById('blogGridMount');
  const searchInput = document.getElementById('blogSearchInput');
  const filterBtns = document.querySelectorAll('[data-blog-filter]');
  const emptyState = document.getElementById('blogEmptyState');

  if (blogGrid && blogs.length) {
    let activeCategory = 'all';
    let searchTerm = '';

    const renderBlogs = () => {
      const filtered = blogs.filter((post) => {
        const matchCat = activeCategory === 'all' || post.category === activeCategory;
        const q = searchTerm.toLowerCase();
        const matchSearch =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      if (emptyState) {
        emptyState.classList.toggle('hidden', filtered.length > 0);
      }

      blogGrid.innerHTML = filtered
        .map(
          (post) => `
          <article class="card overflow-hidden p-0">
            <img src="${post.image}" alt="${post.title}" class="w-full h-48 object-cover" loading="lazy" />
            <div class="p-6 flex flex-col flex-1">
              <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wider mb-2" style="color: var(--accent-blue);">
                <span>${post.category}</span>
                <span style="color: var(--ink-muted);">${post.readTime}</span>
              </div>
              <h3 class="mb-2">${post.title}</h3>
              <p class="mb-4">${post.excerpt}</p>
              <div class="flex items-center justify-between pt-3 border-t" style="border-color: var(--border-subtle);">
                <span class="text-xs" style="color: var(--ink-muted);">${post.date}</span>
                <a href="blog-details.html?id=${post.id}" class="card-link">Read Article &rarr;</a>
              </div>
            </div>
          </article>`
        )
        .join('');
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-blog-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderBlogs();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.trim();
        renderBlogs();
      });
    }

    renderBlogs();
  }

  // 2. Blog Details Page: Dynamic ?id=... Rendering + Sidebar
  const articleMount = document.getElementById('blogArticleMount');
  const sidebarMount = document.getElementById('blogSidebarMount');

  if (articleMount && blogs.length) {
    const params = new URLSearchParams(window.location.search);
    const articleId = params.get('id') || blogs[0].id;
    const post = blogs.find((b) => b.id === articleId) || blogs[0];

    document.title = `${post.title} — Stratos Insights`;

    const eyebrow = document.getElementById('blogDetailEyebrow');
    const titleEl = document.getElementById('blogDetailTitle');
    const metaEl = document.getElementById('blogDetailMeta');
    if (eyebrow) eyebrow.textContent = post.category;
    if (titleEl) titleEl.textContent = post.title;
    if (metaEl) metaEl.textContent = `By ${post.author} (${post.authorRole}) • ${post.date} • ${post.readTime}`;

    articleMount.innerHTML = `
      <div class="showcase-image-wrap mb-8">
        <img src="${post.image}" alt="${post.title}" />
      </div>
      <div class="space-y-5 text-base leading-relaxed" style="color: var(--ink-secondary);">
        ${post.paragraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <div class="card mt-8">
        <span class="section-kicker">Key Operational Takeaways</span>
        <ul class="check-list" style="margin: 0.75rem 0 0;">
          ${post.takeaways.map((t) => `<li><span class="check-icon">&#10003;</span><span>${t}</span></li>`).join('')}
        </ul>
      </div>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="blog.html" class="btn-outline">&larr; Back to All Briefings</a>
        <a href="contact.html?ref=${encodeURIComponent(post.title)}" class="btn-primary">Speak with Our Ops Team</a>
      </div>
    `;

    if (sidebarMount) {
      const related = blogs.filter((b) => b.id !== post.id).slice(0, 3);
      sidebarMount.innerHTML = `
        <div class="card">
          <h3>Related Briefings</h3>
          <div class="flex flex-col gap-4 mt-2">
            ${related
              .map(
                (r) => `
              <a href="blog-details.html?id=${r.id}" class="block pb-3 border-b last:border-b-0" style="border-color: var(--border-subtle);">
                <span class="text-xs font-semibold uppercase" style="color: var(--accent-blue);">${r.category}</span>
                <div class="font-semibold text-sm mt-1 hover:underline" style="color: var(--ink-primary);">${r.title}</div>
                <span class="text-xs" style="color: var(--ink-muted);">${r.date}</span>
              </a>`
              )
              .join('')}
          </div>
        </div>
        <div class="card mt-6">
          <h3>24/7 Dispatch Desk</h3>
          <p>Need immediate flight permits, fuel release, or ground handling?</p>
          <a href="contact.html" class="btn-primary" style="width: 100%;">Contact OCC</a>
        </div>
      `;
    }
  }
});
