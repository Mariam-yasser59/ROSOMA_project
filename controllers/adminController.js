const productModel = require('../models/productModel');
const { getAllUsers } = require('../models/userModel');

async function dashboard(req, res) {
  res.json({ user: req.session.user });
}

async function listProducts(req, res, next) {
  try {
    const products = await productModel.getProducts();
    res.json({ products });
  } catch (err) {
    next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const product = sanitizeProduct(req.body);
    const id = await productModel.createProduct(product);
    res.status(201).json({ id, ...product });
  } catch (err) {
    next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = sanitizeProduct(req.body);
    await productModel.updateProduct(req.params.id, product);
    res.json({ id: Number(req.params.id), ...product });
  } catch (err) {
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    await productModel.deleteProduct(req.params.id);
    res.json({ message: 'Product deleted.' });
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await getAllUsers();
    res.json({ users });
  } catch (err) {
    next(err);
  }
}

function sanitizeProduct(body) {
  const product = {
    name: body.name,
    price: Number(body.price),
    image_url: body.image_url,
    category: body.category,
    description: body.description
  };

  if (!product.name || !product.price || !product.image_url || !product.category || !product.description) {
    const error = new Error('All product fields are required.');
    error.status = 400;
    throw error;
  }

  if (!['bags', 'shoes'].includes(product.category)) {
    const error = new Error('Category must be bags or shoes.');
    error.status = 400;
    throw error;
  }

  return product;
}

module.exports = {
  dashboard,
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  listUsers
};
