async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    credentials: 'include',
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed.');
  }
  return data;
}

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

async function updateNav() {
  const navUser = document.querySelector('[data-nav-user]');
  const adminLink = document.querySelector('[data-admin-link]');
  const signInLink = document.querySelector('[data-signin-link]');
  const signUpLink = document.querySelector('[data-signup-link]');
  const logoutButton = document.querySelector('[data-logout]');

  try {
    const { user } = await apiRequest('/api/auth/me');
    if (navUser) navUser.textContent = user ? `Hi, ${user.name}` : '';
    if (adminLink) adminLink.hidden = !user || user.role !== 'admin';
    if (signInLink) signInLink.hidden = Boolean(user);
    if (signUpLink) signUpLink.hidden = Boolean(user);
    if (logoutButton) logoutButton.hidden = !user;
  } catch (err) {
    if (navUser) navUser.textContent = '';
  }
}

document.addEventListener('click', async (event) => {
  if (!event.target.matches('[data-logout]')) return;
  await apiRequest('/api/auth/logout', { method: 'POST' });
  window.location.href = '/';
});

document.addEventListener('DOMContentLoaded', updateNav);
