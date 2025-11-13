const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret', (err, user) => {
    if (err) {
      logger.error('Token verification failed:', err);
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    
    req.user = user;
    next();
  });
};

const authenticateRefreshToken = (req, res, next) => {
  const token = req.body.token || req.query.token || req.headers['x-refresh-token'];
  
  if (!token) {
    return res.status(401).json({ error: 'Refresh token required' });
  }

  jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret', (err, user) => {
    if (err) {
      logger.error('Refresh token verification failed:', err);
      return res.status(403).json({ error: 'Invalid or expired refresh token' });
    }
    
    req.user = user;
    next();
  });
};

module.exports = {
  authenticateToken,
  authenticateRefreshToken
};