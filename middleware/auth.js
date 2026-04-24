function requireUser(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Please sign in first.' });
  }
  if (req.session.user.role !== 'user') {
    return res.status(403).json({ message: 'Please use a customer account for the cart.' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only.' });
  }
  next();
}

module.exports = { requireUser, requireAdmin };
