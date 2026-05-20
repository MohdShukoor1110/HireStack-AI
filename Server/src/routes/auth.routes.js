import express from 'express';
import { registerController, loginController, logoutController, getMeController, verifyEmailController, refreshTokenController, logoutAllController } from '../controllers/auth.controller.js';
import { authUser } from '../middlewares/auth.middleware.js'

const authRoutes = express.Router();

/**
 * @route POST /api/register
 * @description Register a new user
 * @access Public
 */
authRoutes.post('/register', registerController);

/**
 * @route POST /api/login
 * @description Login user
 * @access Public
 */
authRoutes.post('/login', loginController);

/**
 * @route GET /api/get-me
 * @description Get current logged in user details
 * @access Private (requires authentication)
 */
authRoutes.get('/get-me', authUser, getMeController);

/**
 * @route GET /api/logout
 * @description Logout user by blacklisting the token
 * @access Public
 */
authRoutes.get('/logout', logoutController);

/**
 * @route GET /api/logout-all
 * @description Logout user from all device's
 * @access Public
 */
authRoutes.get('/logout-all', logoutAllController);

/**
 * @route GET /api/refresh-token
 * @description Generate's a refresh token
 * @access Public
 */
authRoutes.get('/refresh-token', refreshTokenController);

/**
 * @route GET /api/verify-email
 * @description Verification of Email via OTP
 * @access Public
 */
authRoutes.post('/verify-email', verifyEmailController);

export default authRoutes;