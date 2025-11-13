const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validateAuthRequest } = require('../validators/auth.validator');

// Register a new user
router.post('/register', validateAuthRequest.register, authController.register);

// Login user
router.post('/login', validateAuthRequest.login, authController.login);

// Logout user
router.post('/logout', authController.logout);

// Refresh token
router.post('/refresh', authController.refreshToken);

// Forgot password
router.post('/forgot-password', authController.forgotPassword);

// Reset password
router.post('/reset-password', authController.resetPassword);

// Verify email
router.get('/verify-email/:token', authController.verifyEmail);

module.exports = router;