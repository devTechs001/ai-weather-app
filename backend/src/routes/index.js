// API Routes Index
const express = require('express');
const router = express.Router();

// Import individual route modules
const weatherRoutes = require('./v1/weather.routes');
const aiRoutes = require('./v1/ai.routes');
const authRoutes = require('./v1/auth.routes');
const userRoutes = require('./v1/user.routes');
const favoritesRoutes = require('./v1/favorites.routes');
const notificationsRoutes = require('./v1/notifications.routes');

// Apply versioned routes
router.use('/v1/weather', weatherRoutes);
router.use('/v1/ai', aiRoutes);
router.use('/v1/auth', authRoutes);
router.use('/v1/users', userRoutes);
router.use('/v1/favorites', favoritesRoutes);
router.use('/v1/notifications', notificationsRoutes);

module.exports = router;