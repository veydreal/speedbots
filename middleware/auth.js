/**
 * Authentication Middleware
 */

// Require user to be logged in
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  if (req.xhr || req.headers.accept?.includes('json')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  res.redirect('/login?redirect=' + encodeURIComponent(req.originalUrl));
};

// Require admin role
const requireAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  if (req.xhr || req.headers.accept?.includes('json')) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  res.redirect('/login');
};

// Optional auth (attach user if logged in, continue anyway)
const optionalAuth = (req, res, next) => {
  next();
};

module.exports = { requireAuth, requireAdmin, optionalAuth };
