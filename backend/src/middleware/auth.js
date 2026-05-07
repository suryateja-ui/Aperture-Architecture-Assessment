/**
 * Middleware: Authentication & Authorization
 */

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token && process.env.NODE_ENV === 'production') {
    return res.status(401).json({ error: 'Missing authentication token' });
  }

  // Development fallback user for local execution
  req.user = { id: 'demo-user', role: 'user' };
  next();
};

const isDeveloper = (req, res, next) => {
  // TODO: Check if user has developer permissions
  const userRole = req.user?.role || 'user';
  
  if (userRole !== 'developer' && userRole !== 'admin') {
    return res.status(403).json({ error: 'Developer permissions required' });
  }

  next();
};

const isAdmin = (req, res, next) => {
  const userRole = req.user?.role || 'user';
  
  if (userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin permissions required' });
  }

  next();
};

module.exports = {
  authenticate,
  isDeveloper,
  isAdmin
};
