const contactForm = document.querySelector('[data-contact-form]');
const contactMessage = document.querySelector('[data-message]');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    contactMessage.textContent = '';
    contactMessage.classList.remove('error');

    try {
      const formData = Object.fromEntries(new FormData(contactForm).entries());
      const data = await apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      contactForm.reset();
      contactMessage.textContent = data.message;
    } catch (err) {
      contactMessage.textContent = err.message;
      contactMessage.classList.add('error');
    }
  });
}
