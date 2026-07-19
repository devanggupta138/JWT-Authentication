import express from "express";
import authMiddleware from '../middleware/authMiddleware.js'
import { signup, login, logout, profile, verifyEmail, resendVerificationOTP, forgotPassword, resetPassword, verifyResetOtp} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification-otp", resendVerificationOTP);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", authMiddleware, resetPassword);
router.post("/verify-reset-otp", verifyResetOtp);
router.get("/profile", authMiddleware, profile);

export default router;