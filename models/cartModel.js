const pool = require('../config/db');

async function getOrCreateCart(userId) {
  const [existing] = await pool.execute(
    'SELECT id FROM cart WHERE user_id = ? AND status = "active"',
    [userId]
  );
  if (existing[0]) return existing[0].id;

  const [result] = await pool.execute('INSERT INTO cart (user_id) VALUES (?)', [userId]);
  return result.insertId;
}

async function getCartItems(userId) {
  const cartId = await getOrCreateCart(userId);
  const [items] = await pool.execute(
    `SELECT ci.id, ci.product_id, ci.quantity, p.name, p.price, p.image_url, p.category, p.description
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?
     ORDER BY ci.id DESC`,
    [cartId]
  );
  return items;
}

async function addItem(userId, productId, quantity = 1) {
  const cartId = await getOrCreateCart(userId);
  const [existing] = await pool.execute(
    'SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ?',
    [cartId, productId]
  );

  if (existing[0]) {
    await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ?', [
      existing[0].quantity + quantity,
      existing[0].id
    ]);
    return;
  }

  await pool.execute('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)', [
    cartId,
    productId,
    quantity
  ]);
}

async function updateQuantity(userId, itemId, quantity) {
  const cartId = await getOrCreateCart(userId);
  if (quantity <= 0) {
    await removeItem(userId, itemId);
    return;
  }
  await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ? AND cart_id = ?', [
    quantity,
    itemId,
    cartId
  ]);
}

async function removeItem(userId, itemId) {
  const cartId = await getOrCreateCart(userId);
  await pool.execute('DELETE FROM cart_items WHERE id = ? AND cart_id = ?', [itemId, cartId]);
}

module.exports = { getCartItems, addItem, updateQuantity, removeItem };
