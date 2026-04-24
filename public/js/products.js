async function loadProducts(category) {
  const grid = document.querySelector('[data-products]');
  if (!grid) return;

  grid.innerHTML = '<p>Loading products...</p>';
  try {
    const query = category ? `?category=${category}` : '';
    const { products } = await apiRequest(`/api/products${query}`);
    grid.innerHTML = products.map(productCard).join('');
  } catch (err) {
    grid.innerHTML = `<p class="error">${err.message}</p>`;
  }
}

function productCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image_url}" alt="${product.name}">
      <div class="product-info">
        <div class="product-top">
          <h3>${product.name}</h3>
          <span class="price">${money(product.price)}</span>
        </div>
        <span class="tag">${product.category}</span>
        <p>${product.description}</p>
        <button class="button" data-add-cart="${product.id}">Add to cart</button>
      </div>
    </article>
  `;
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-add-cart]');
  if (!button) return;

  button.disabled = true;
  const originalText = button.textContent;
  try {
    await apiRequest('/api/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId: button.dataset.addCart, quantity: 1 })
    });
    button.textContent = 'Added';
  } catch (err) {
    alert(err.message);
    if (err.message.toLowerCase().includes('sign in')) {
      window.location.href = '/signin.html';
    }
  } finally {
    setTimeout(() => {
      button.disabled = false;
      button.textContent = originalText;
    }, 900);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const category = document.body.dataset.category || '';
  loadProducts(category);
});
