import express from 'express';
import authController from '../controllers/authController.js';

const router = express.Router();

router.get('/google',authController.startGoogleAuth)

router.get('/google/callback', authController.handleGoogleCallback)

router.get('/status' ,authController.getAuthStatus)

router.post('/logout',authController.logoutUser)

export default router;