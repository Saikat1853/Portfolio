const ADMIN_USER_ID = '82746e60-126d-4fd9-b89c-bb2f266c246a';
const ADMIN_LOGIN_PATH = '/admin/';

function redirectToAdminLogin() {
    if (window.location.pathname !== ADMIN_LOGIN_PATH && !window.location.pathname.endsWith('/admin/index.html')) window.location.replace(ADMIN_LOGIN_PATH);
}

async function verifyAdministrator() {
    if (!window.supabaseClient) throw new Error('Authentication service unavailable');
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) throw new Error('No active session');
    const { data: { user }, error } = await window.supabaseClient.auth.getUser();
    if (error || !user || user.id !== ADMIN_USER_ID) {
        await window.supabaseClient.auth.signOut();
        throw new Error('Administrator access required');
    }
    return user;
}

async function guardDashboard() {
    const dashboard = document.querySelector('.admin-layout');
    if (dashboard) dashboard.hidden = true;
    try {
        await verifyAdministrator();
        window.adminAuthorized = true;
        document.body.classList.add('admin-ready');
        if (dashboard) dashboard.hidden = false;
        document.dispatchEvent(new CustomEvent('admin-authorized'));
    } catch (error) { redirectToAdminLogin(); }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.admin-layout')) {
        window.adminAuthReady = guardDashboard();
        window.supabaseClient?.auth.onAuthStateChange(event => {
            if (['SIGNED_OUT', 'TOKEN_REFRESH_FAILED', 'USER_DELETED'].includes(event)) redirectToAdminLogin();
            if (event === 'USER_UPDATED') guardDashboard();
        });
    }
    document.getElementById('logout-btn')?.addEventListener('click', async () => {
        await window.supabaseClient?.auth.signOut();
        redirectToAdminLogin();
    });
});
