const bcrypt = require('bcryptjs');
const { createUser, findUserByEmail } = require('../models/userModel');
const { findAdminByEmail } = require('../models/adminModel');

async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existingUser = await findUserByEmail(email);
    const existingAdmin = await findAdminByEmail(email);
    if (existingUser || existingAdmin) {
      return res.status(409).json({ message: 'This email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = await createUser({ name, email, passwordHash });
    req.session.user = { id: userId, name, email, role: 'user' };
    res.status(201).json({ user: req.session.user });
  } catch (err) {
    next(err);
  }
}

async function signin(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const admin = await findAdminByEmail(email);
    if (admin && (await verifyPassword(password, admin.password_hash))) {
      req.session.user = {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
      };
      return res.json({ user: req.session.user });
    }

    const user = await findUserByEmail(email);
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    req.session.user = { id: user.id, name: user.name, email: user.email, role: 'user' };
    res.json({ user: req.session.user });
  } catch (err) {
    next(err);
  }
}

function me(req, res) {
  res.json({ user: req.session.user || null });
}

function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.json({ message: 'Signed out successfully.' });
  });
}

module.exports = { signup, signin, me, logout };

async function verifyPassword(password, storedPassword) {
  if (storedPassword && storedPassword.startsWith('$2')) {
    return bcrypt.compare(password, storedPassword);
  }
  return password === storedPassword;
}
