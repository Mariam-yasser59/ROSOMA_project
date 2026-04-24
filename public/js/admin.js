const productForm = document.querySelector('[data-product-form]');
const productTable = document.querySelector('[data-product-table]');
const userTable = document.querySelector('[data-user-table]');
const adminMessage = document.querySelector('[data-message]');

let editingId = null;
let productsCache = [];

async function requireAdminPage() {
  try {
    await apiRequest('/api/admin');
  } catch (err) {
    window.location.href = '/signin.html';
  }
}

async function loadAdminProducts() {
  const { products } = await apiRequest('/api/admin/products');
  productsCache = products;
  productTable.innerHTML = products.map(adminProductRow).join('');
}

async function loadUsers() {
  const { users } = await apiRequest('/api/admin/users');
  userTable.innerHTML = users
    .map((user) => `<tr><td>${user.name}</td><td>${user.email}</td><td>${new Date(user.created_at).toLocaleDateString()}</td></tr>`)
    .join('');
}

function adminProductRow(product) {
  return `
    <tr>
      <td><img class="thumb" src="${product.image_url}" alt="${product.name}"></td>
      <td>${product.name}</td>
      <td>${money(product.price)}</td>
      <td>${product.category}</td>
      <td>
        <button class="button light" data-edit="${product.id}">Edit</button>
        <button class="button danger" data-delete="${product.id}">Delete</button>
      </td>
    </tr>
  `;
}

if (productForm) {
  productForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(productForm).entries());
    const url = editingId ? `/api/admin/products/${editingId}` : '/api/admin/products';
    const method = editingId ? 'PUT' : 'POST';

    try {
      await apiRequest(url, { method, body: JSON.stringify(formData) });
      productForm.reset();
      editingId = null;
      productForm.querySelector('button[type="submit"]').textContent = 'Save product';
      adminMessage.textContent = 'Product saved.';
      await loadAdminProducts();
    } catch (err) {
      adminMessage.textContent = err.message;
      adminMessage.classList.add('error');
    }
  });
}

document.addEventListener('click', async (event) => {
  const editButton = event.target.closest('[data-edit]');
  const deleteButton = event.target.closest('[data-delete]');

  if (editButton) {
    const product = productsCache.find((item) => item.id === Number(editButton.dataset.edit));
    if (!product) return;
    editingId = product.id;
    for (const [key, value] of Object.entries(product)) {
      if (productForm.elements[key]) productForm.elements[key].value = value;
    }
    productForm.querySelector('button[type="submit"]').textContent = 'Update product';
  }

  if (deleteButton && confirm('Delete this product?')) {
    await apiRequest(`/api/admin/products/${deleteButton.dataset.delete}`, { method: 'DELETE' });
    await loadAdminProducts();
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  if (!productForm) return;
  await requireAdminPage();
  await Promise.all([loadAdminProducts(), loadUsers()]);
});
