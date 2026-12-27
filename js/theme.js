(function () {
    const fallback = 'midnight-aurora';
    const themeKey = 'public-active-theme';
    const modeKey = 'public-theme-mode';
    const allowed = ['midnight-aurora', 'aurora-light', 'ocean-depths', 'copper-ember', 'graphite-minimal', 'monochrome-light'];
    const validTheme = theme => allowed.includes(theme) ? theme : fallback;
    window.applyPublicTheme = theme => { document.documentElement.dataset.publicTheme = validTheme(theme); };
    window.setPublicThemeMode = function (mode, publishedTheme = localStorage.getItem(themeKey) || fallback) {
        const displayMode = mode === 'light' ? 'light' : 'dark';
        const effectiveTheme = displayMode === 'light' ? 'aurora-light' : validTheme(publishedTheme);
        localStorage.setItem(modeKey, displayMode);
        window.applyPublicTheme(effectiveTheme);
    };
    const cachedTheme = validTheme(localStorage.getItem(themeKey));
    window.setPublicThemeMode(localStorage.getItem(modeKey) || 'dark', cachedTheme);
    window.loadPublicTheme = async function () {
        try {
            const { data } = await window.supabaseClient.from('site_theme_settings').select('active_theme').eq('id', 1).maybeSingle();
            const publishedTheme = validTheme(data?.active_theme);
            localStorage.setItem(themeKey, publishedTheme);
            window.setPublicThemeMode(localStorage.getItem(modeKey) || 'dark', publishedTheme);
        } catch (error) { window.setPublicThemeMode(localStorage.getItem(modeKey) || 'dark', cachedTheme); }
    };
    document.addEventListener('DOMContentLoaded', window.loadPublicTheme);
})();
