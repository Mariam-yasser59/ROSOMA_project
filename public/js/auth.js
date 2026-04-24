const form = document.querySelector('[data-auth-form]');
const message = document.querySelector('[data-message]');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    message.classList.remove('error');

    const formData = Object.fromEntries(new FormData(form).entries());
    const mode = form.dataset.authForm;

    try {
      const { user } = await apiRequest(`/api/auth/${mode}`, {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      window.location.href = user.role === 'admin' ? '/admin.html' : '/';
    } catch (err) {
      message.textContent = err.message;
      message.classList.add('error');
    }
  });
}
