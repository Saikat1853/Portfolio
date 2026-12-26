document.addEventListener('DOMContentLoaded', async () => {
    const blogGrid = document.getElementById('blog-grid');
    const searchInput = document.getElementById('blog-search');
    const clearSearch = document.getElementById('clear-blog-search');
    const categoryFilter = document.getElementById('blog-category-filter');
    const sortSelect = document.getElementById('blog-sort');
    const resetButton = document.getElementById('reset-blog-filters');
    const emptyState = document.getElementById('blog-empty');
    let loadedArticles = [];
    let viewMode = localStorage.getItem('blog-view-mode') || 'grid';
    const track = (event, params = {}) => { if (typeof window.gtag === 'function') window.gtag('event', event, params); };

    // Helper: Format Date to DD/MM/YYYY
    function formatDate(dateString) {
        if (!dateString) return '';
        const d = new Date(dateString);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    }

    // 1. FETCH BLOGS FROM SUPABASE
    async function loadBlogs() {
        if (!blogGrid) return;

        blogGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">Loading blogs...</p>';

        try {
            const { data: blogs, error } = await window.supabaseClient
                .from('blogs')
                .select('*')
                .or('status.eq.published,status.is.null')
                .order('created_at', { ascending: false });

            if (error) throw error;

            loadedArticles = (blogs || []).filter(article => !article.status || article.status === 'published');
            const categories = [...new Set(loadedArticles.map(article => article.category).filter(Boolean))].sort();
            categoryFilter.innerHTML = '<option value="">All categories</option>' + categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
            applyFilters();

        } catch (err) {
            console.error('Error fetching blogs:', err);
            blogGrid.innerHTML = '<p style="text-align: center; color: #ef4444; grid-column: 1/-1;">Failed to load blogs.</p>';
        }
    }

    // 2. RENDER BLOG CARDS
    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
    }

    function readingTime(article) {
        const words = String(article.content || '').replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
        return `${Math.max(1, Math.ceil(words / 200))} min read`;
    }

    function renderBlogs(articles) {
        blogGrid.classList.toggle('blog-list-view', viewMode === 'list');
        document.querySelectorAll('.view-toggle').forEach(button => button.classList.toggle('active', button.dataset.view === viewMode));
        if (!articles.length) {
            blogGrid.innerHTML = '';
            emptyState.hidden = false;
            emptyState.innerHTML = '<p>No articles match your filters.</p><button type="button" class="btn btn-secondary" id="empty-reset">Clear filters</button>';
            document.getElementById('empty-reset').addEventListener('click', resetFilters);
            return;
        }
        emptyState.hidden = true;

        blogGrid.innerHTML = articles.map(article => `
            <article class="blog-card" data-id="${escapeHtml(article.id)}" tabindex="0" role="link" aria-label="Read ${escapeHtml(article.title)}">
                <div class="blog-card-content">
                    <div class="blog-meta">
                        <span class="blog-date"><i class="fa-regular fa-calendar"></i> ${formatDate(article.created_at)}</span>
                        <span class="tag">${escapeHtml(article.category || 'General')}</span>
                    </div>
                    <h3>${escapeHtml(article.title)}</h3>
                    <p>${escapeHtml(article.excerpt || '')}</p>
                </div>
                <div class="blog-card-footer">
                    <span class="blog-reading-time">${readingTime(article)}</span>
                    <span class="read-more-btn">Read Article <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </article>
        `).join('');
        document.querySelectorAll('.blog-card').forEach(card => card.addEventListener('click', () => {
            const article = loadedArticles.find(a => String(a.id) === card.dataset.id);
            if (article) { track('view_blog_article', { article_slug: article.slug || article.id, category: article.category || 'General' }); window.location.href = `article/?slug=${encodeURIComponent(article.slug || article.id)}`; }
        }));
    }

    function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        const category = categoryFilter.value;
        const filtered = loadedArticles.filter(article => (!category || article.category === category) && (!query || [article.title, article.excerpt, article.category].some(value => String(value || '').toLowerCase().includes(query))));
        filtered.sort((a, b) => {
            const dateDiff = new Date(a.created_at || 0) - new Date(b.created_at || 0);
            return sortSelect.value === 'oldest' ? dateDiff || String(a.id).localeCompare(String(b.id)) : -dateDiff || String(b.id).localeCompare(String(a.id));
        });
        clearSearch.hidden = !searchInput.value;
        renderBlogs(filtered);
    }

    let searchTimer;
    searchInput.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { track('search_blog', { search_term: searchInput.value }); applyFilters(); }, 250); });
    categoryFilter.addEventListener('change', () => { track('filter_blog_category', { category: categoryFilter.value || 'all' }); applyFilters(); });
    sortSelect.addEventListener('change', applyFilters);
    document.querySelectorAll('.view-toggle').forEach(button => button.addEventListener('click', () => { viewMode = button.dataset.view; localStorage.setItem('blog-view-mode', viewMode); track('change_blog_view', { view_mode: viewMode }); applyFilters(); }));
    clearSearch.addEventListener('click', () => { searchInput.value = ''; applyFilters(); });
    function resetFilters() { searchInput.value = ''; categoryFilter.value = ''; sortSelect.value = 'newest'; applyFilters(); }
    resetButton.addEventListener('click', resetFilters);
    applyFilters();
    loadBlogs();
});
