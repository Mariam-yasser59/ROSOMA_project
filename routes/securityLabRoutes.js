const express = require('express');
const path = require('path');
const pool = require('../config/db');

const router = express.Router();

router.get('/search', async (req, res, next) => {
  try {
    const query = req.query.q || '';
    // EDUCATIONAL VULNERABILITY: this route intentionally concatenates user input into SQL.
    // It is unsafe and exists only for a local Software Security lab demonstration.
    const sql = `SELECT id, name, price, image_url, category, description FROM products WHERE name LIKE '%${query}%' OR category LIKE '%${query}%' OR description LIKE '%${query}%'`;
    const [products] = await pool.query(sql);

    res.send(renderSearchPage({
      title: 'Vulnerable Search',
      action: '/search',
      query,
      products,
      note: 'This page intentionally reflects search text and uses unsafe SQL for local testing.',
      isSecure: false
    }));
  } catch (err) {
    next(err);
  }
});

router.get('/secure-search', async (req, res, next) => {
  try {
    const query = req.query.q || '';
    const likeQuery = `%${query}%`;
    // MITIGATION: this secure route uses prepared statements / parameterized queries.
    // The database receives user input as values, not executable SQL.
    const [products] = await pool.execute(
      'SELECT id, name, price, image_url, category, description FROM products WHERE name LIKE ? OR category LIKE ? OR description LIKE ?',
      [likeQuery, likeQuery, likeQuery]
    );

    res.send(renderSearchPage({
      title: 'Secure Search',
      action: '/secure-search',
      query,
      products,
      note: 'This version uses prepared statements to prevent SQL injection.',
      isSecure: true
    }));
  } catch (err) {
    next(err);
  }
});

router.get('/profile', async (req, res, next) => {
  try {
    const id = req.query.id || '1';
    // EDUCATIONAL VULNERABILITY: IDOR demo. No ownership check is performed.
    const [users] = await pool.execute('SELECT id, name, email, created_at FROM users WHERE id = ?', [id]);
    const user = users[0];
    res.send(renderProfilePage(user, id));
  } catch (err) {
    next(err);
  }
});

router.get('/scoreboard', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'scoreboard.html'));
});

router.get('/admin-hidden-panel', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'admin-hidden-panel.html'));
});

router.get('/internal/confidential-report', async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT title, content FROM internal_documents WHERE slug = ? LIMIT 1',
      ['confidential-report']
    );
    const document = rows[0] || {
      title: 'ROSOMA Confidential Report',
      content: 'Fake demo document. Database seed has not been loaded yet.'
    };
    res.send(renderConfidentialReport(document));
  } catch (err) {
    next(err);
  }
});

function renderSearchPage({ title, action, query, products, note, isSecure }) {
  const productCards = products.map((product) => `
    <article class="product-card">
      <img src="${product.image_url}" alt="${product.name}">
      <div class="product-info">
        <div class="product-top">
          <h3>${product.name}</h3>
          <span class="price">$${Number(product.price).toFixed(2)}</span>
        </div>
        <span class="tag">${product.category}</span>
        <p>${product.description}</p>
      </div>
    </article>
  `).join('');

  return pageShell(title, `
    <!-- Lab hint: compare /search?q= with /secure-search?q= -->
    <main class="container">
      <div class="page-intro">
        <h1>${title}</h1>
        <p>${note}</p>
      </div>
      <form class="form-card" action="${action}" method="GET">
        <div class="field">
          <label for="q">Product search</label>
          <input id="q" name="q" value="${query}" placeholder="Try a product name">
        </div>
        <button class="button" type="submit">Search</button>
      </form>
      <section class="about-panel lab-result">
        <h2>Search results for: ${query}</h2>
        <p>${isSecure ? 'Parameterized query active.' : 'Unsafe reflection active.'}</p>
      </section>
      <section class="grid">${productCards || '<p>No products found.</p>'}</section>
    </main>
  `);
}

function renderProfilePage(user, requestedId) {
  const profile = user
    ? `
      <p><strong>Demo ID:</strong> ${user.id}</p>
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Joined:</strong> ${new Date(user.created_at).toLocaleDateString()}</p>
    `
    : `<p>No fake profile found for id ${requestedId}.</p>`;

  return pageShell('Demo Profile', `
    <main class="container">
      <div class="page-intro">
        <h1>Demo User Profile</h1>
        <p>Local IDOR lab route using fake users only.</p>
      </div>
      <section class="about-panel">
        ${profile}
        <p class="message">Change the id query value to view another fake profile.</p>
      </section>
    </main>
  `);
}

function renderConfidentialReport(document) {
  return pageShell(document.title, `
    <main class="container">
      <div class="page-intro">
        <h1>${document.title}</h1>
        <p>Fake internal document for local discovery testing.</p>
      </div>
      <section class="about-panel">
        <pre class="report-text">${document.content}</pre>
      </section>
    </main>
  `);
}

function pageShell(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | ROSOMA</title>
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body>
  <header class="navbar">
    <nav class="nav-inner">
      <a class="brand" href="/">ROSOMA</a>
      <div class="nav-links">
        <a href="/">All Shopping</a>
        <a href="/bags.html">Bags</a>
        <a href="/shoes.html">Shoes</a>
        <a href="/scoreboard">Scoreboard</a>
        <a href="/privacy-policy.html">Privacy</a>
      </div>
    </nav>
  </header>
  ${body}
  <footer class="footer">ROSOMA local security lab</footer>
</body>
</html>`;
}

module.exports = router;
