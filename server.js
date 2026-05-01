const path = require('path');
const express = require('express');
const session = require('express-session');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const contactRoutes = require('./routes/contactRoutes');
const adminRoutes = require('./routes/adminRoutes');
const securityLabRoutes = require('./routes/securityLabRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// LOCAL SECURITY LAB NOTE:
// Helmet is intentionally not used in this educational project so OWASP ZAP can
// report missing headers such as CSP, X-Frame-Options, X-Content-Type-Options,
// and HSTS during localhost testing.
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'rosoma_dev_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

app.get(['/admin', '/admin.html'], (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.redirect('/signin.html');
  }
  return res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/privacy-policy', (req, res) => {
  return res.sendFile(path.join(__dirname, 'public', 'privacy-policy.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

app.use(securityLabRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found' });
  }
  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Something went wrong. Please try again.' });
});

app.listen(PORT, () => {
  console.log(`ROSOMA is running at http://localhost:${PORT}`);
});
