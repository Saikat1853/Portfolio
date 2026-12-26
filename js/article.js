document.addEventListener('DOMContentLoaded', async () => {
    const state = document.getElementById('article-state');
    const reader = document.getElementById('article-reader');
    const slug = new URLSearchParams(window.location.search).get('slug');
    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
    const formatDate = value => value ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
    const setMeta = (name, content, property = false) => { let tag = document.querySelector(property ? `meta[property="${name}"]` : `meta[name="${name}"]`); if (!tag) { tag = document.createElement('meta'); tag.setAttribute(property ? 'property' : 'name', name); document.head.appendChild(tag); } tag.content = content; };
    const showError = message => { state.textContent = message; state.hidden = false; reader.hidden = true; setMeta('robots', 'noindex, nofollow'); };
    if (!slug) return showError('This article link is missing a slug.');
    try {
        const { data: article, error } = await window.supabaseClient.from('blogs').select('*').eq('slug', slug).maybeSingle();
        if (error) throw error;
        if (!article || (article.status && article.status !== 'published')) return showError('Article not found.');
        const title = escapeHtml(article.title || 'Untitled article');
        const excerpt = escapeHtml(article.excerpt || '');
        reader.innerHTML = `<nav class="article-breadcrumb"><a href="../"><i class="fa-solid fa-arrow-left"></i> Back to Blogs</a></nav><header class="article-header"><span class="tag">${escapeHtml(article.category || 'General')}</span><h1>${title}</h1><p class="article-excerpt">${excerpt}</p><div class="article-meta"><span><i class="fa-regular fa-calendar"></i> ${formatDate(article.created_at)}</span></div></header><div class="article-content">${article.content || ''}</div>`;
        document.title = `${article.title} | Saikat Sarkar`;
        setMeta('robots', 'index, follow, max-image-preview:large');
        setMeta('description', article.excerpt || article.title);
        setMeta('og:title', article.title, true); setMeta('og:description', article.excerpt || article.title, true); setMeta('og:url', window.location.href, true);
        const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = window.location.href; document.head.appendChild(canonical);
        reader.querySelectorAll('img').forEach(image => { image.loading = 'lazy'; image.decoding = 'async'; });
        const schema = document.createElement('script'); schema.type = 'application/ld+json'; schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article.title, description: article.excerpt || '', datePublished: article.created_at, dateModified: article.updated_at || article.created_at, mainEntityOfPage: window.location.href, author: { '@type': 'Person', name: 'Saikat Sarkar', url: 'https://saikatsarkar.com/' } }); document.head.appendChild(schema);
        state.hidden = true; reader.hidden = false;
    } catch (error) { console.error('Unable to load article:', error); showError('Unable to load this article right now.'); }
});
