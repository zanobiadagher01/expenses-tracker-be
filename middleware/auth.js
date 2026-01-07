const jwt = require('jsonwebtoken');
require('dotenv').config();
// const { User } = require('../models'); // optional: verify against DB

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token missing' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user; // { id, username }
    next();
  });
}





function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Not authenticated' });
    if (req.user.role !== role) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
}

// require any one of roles
function requireRoles(roles = []) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Not authenticated' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
}

// allow owner (resource owner) OR a role (e.g. admin)
function requireOwnerOrRole({ ownerIdParam = 'userId', role = 'admin' } = {}) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Not authenticated' });

    const ownerId = Number(req.params[ownerIdParam] || req.body[ownerIdParam]);
    if (req.user.id === ownerId) return next(); // owner
    if (req.user.role === role) return next();   // admin
    return res.status(403).json({ message: 'Forbidden' });
  };
}


module.exports = {authMiddleware, requireRole, requireRoles, requireOwnerOrRole};