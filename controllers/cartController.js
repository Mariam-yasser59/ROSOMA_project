const cartModel = require('../models/cartModel');

function formatCart(items) {
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  return { items, total: Number(total.toFixed(2)) };
}

async function getCart(req, res, next) {
  try {
    const items = await cartModel.getCartItems(req.session.user.id);
    res.json(formatCart(items));
  } catch (err) {
    next(err);
  }
}

async function addToCart(req, res, next) {
  try {
    const { productId, quantity } = req.body;
    if (!productId) return res.status(400).json({ message: 'Product ID is required.' });

    await cartModel.addItem(req.session.user.id, Number(productId), Number(quantity) || 1);
    const items = await cartModel.getCartItems(req.session.user.id);
    res.status(201).json(formatCart(items));
  } catch (err) {
    next(err);
  }
}

async function updateCartItem(req, res, next) {
  try {
    await cartModel.updateQuantity(req.session.user.id, Number(req.params.itemId), Number(req.body.quantity));
    const items = await cartModel.getCartItems(req.session.user.id);
    res.json(formatCart(items));
  } catch (err) {
    next(err);
  }
}

async function removeCartItem(req, res, next) {
  try {
    await cartModel.removeItem(req.session.user.id, Number(req.params.itemId));
    const items = await cartModel.getCartItems(req.session.user.id);
    res.json(formatCart(items));
  } catch (err) {
    next(err);
  }
}

module.exports = { getCart, addToCart, updateCartItem, removeCartItem };
