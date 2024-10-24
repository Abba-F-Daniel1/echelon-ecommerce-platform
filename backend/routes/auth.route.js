import express from 'express'
import { signup, signin, google, facebook, verifyOTP, resendOTP, signupAdmin, verifyAdminOTP } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/signup-admin', signupAdmin);
router.post('/verify-otp', verifyOTP);
router.post('/verify-admin-otp', verifyAdminOTP);
router.post('/resend-otp', resendOTP);
router.post('/signin', signin);
router.post('/google', google);
router.post('/facebook', facebook);

export default router;