const cartList = document.querySelector('[data-cart-list]');
const cartTotal = document.querySelector('[data-cart-total]');
const checkoutToggle = document.querySelector('[data-checkout-toggle]');
const checkoutPanel = document.querySelector('[data-checkout-panel]');
const checkoutForm = document.querySelector('[data-checkout-form]');
const orderMessage = document.querySelector('[data-order-message]');
const cardDemoField = document.querySelector('[data-card-demo]');
const paymentMethod = document.querySelector('#paymentMethod');
let currentCart = { items: [], total: 0 };

async function loadCart() {
  if (!cartList) return;
  try {
    const cart = await apiRequest('/api/cart');
    currentCart = cart;
    renderCart(cart);
  } catch (err) {
    currentCart = { items: [], total: 0 };
    cartList.innerHTML = `<p class="error">${err.message}</p>`;
    if (cartTotal) cartTotal.textContent = money(0);
    if (checkoutToggle) checkoutToggle.disabled = true;
  }
}

function renderCart(cart) {
  if (!cart.items.length) {
    cartList.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cartList.innerHTML = cart.items.map(cartItem).join('');
  }
  cartTotal.textContent = money(cart.total);
  if (checkoutToggle) checkoutToggle.disabled = cart.items.length === 0;
  if (!cart.items.length && checkoutPanel) checkoutPanel.hidden = true;
}

function cartItem(item) {
  return `
    <article class="cart-card cart-item">
      <img src="${item.image_url}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${money(item.price)} each</p>
        <div class="quantity-row">
          <label for="quantity-${item.id}">Qty</label>
          <input id="quantity-${item.id}" type="number" min="1" value="${item.quantity}" data-quantity="${item.id}">
        </div>
      </div>
      <button class="button danger" data-remove="${item.id}">Remove</button>
    </article>
  `;
}

document.addEventListener('change', async (event) => {
  if (!event.target.matches('[data-quantity]')) return;
  await apiRequest(`/api/cart/items/${event.target.dataset.quantity}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity: Number(event.target.value) })
  });
  loadCart();
});

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-remove]');
  const checkoutButton = event.target.closest('[data-checkout-toggle]');

  if (button) {
    await apiRequest(`/api/cart/items/${button.dataset.remove}`, { method: 'DELETE' });
    loadCart();
  }

  if (checkoutButton) {
    if (!currentCart.items.length) {
      alert('Your cart is empty.');
      return;
    }
    checkoutPanel.hidden = false;
    checkoutPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

if (paymentMethod) {
  paymentMethod.addEventListener('change', () => {
    const cardInput = document.querySelector('#cardNumber');
    const showCardField = paymentMethod.value === 'card-demo';
    cardDemoField.hidden = !showCardField;
    cardInput.required = showCardField;
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!currentCart.items.length) {
      orderMessage.textContent = 'Your cart is empty. Please add products before placing an order.';
      orderMessage.classList.add('error');
      return;
    }

    const formData = Object.fromEntries(new FormData(checkoutForm).entries());
    const orderNumber = `ROS-${Date.now().toString().slice(-6)}`;
    const paymentLabels = {
      cash: 'Cash on delivery',
      'card-demo': 'Demo credit/debit card',
      'wallet-demo': 'Demo mobile wallet'
    };
    orderMessage.classList.remove('error');
    orderMessage.textContent = `Order placed successfully! Order number: ${orderNumber}. Payment: ${paymentLabels[formData.paymentMethod]}. Delivery contact: ${formData.phone}.`;
    checkoutForm.reset();
    cardDemoField.hidden = true;
  });
}

document.addEventListener('DOMContentLoaded', loadCart);
