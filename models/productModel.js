const pool = require('../config/db');

async function getProducts(category) {
  const params = [];
  let sql = 'SELECT * FROM products';
  if (category) {
    sql += ' WHERE category = ?';
    params.push(category);
  }
  sql += ' ORDER BY created_at DESC, id DESC';
  const [rows] = await pool.execute(sql, params);
  return rows;
}

async function getProductById(id) {
  const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
}

async function createProduct(product) {
  const [result] = await pool.execute(
    'INSERT INTO products (name, price, image_url, category, description) VALUES (?, ?, ?, ?, ?)',
    [product.name, product.price, product.image_url, product.category, product.description]
  );
  return result.insertId;
}

async function updateProduct(id, product) {
  await pool.execute(
    'UPDATE products SET name = ?, price = ?, image_url = ?, category = ?, description = ? WHERE id = ?',
    [product.name, product.price, product.image_url, product.category, product.description, id]
  );
}

async function deleteProduct(id) {
  await pool.execute('DELETE FROM products WHERE id = ?', [id]);
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
