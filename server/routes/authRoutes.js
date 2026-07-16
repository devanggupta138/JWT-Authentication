import express from "express";
import authMiddleware from '../middleware/authMiddleware.js'
import { signup, login, profile, verifyEmail, resendVerificationOTP} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification-otp", resendVerificationOTP);
router.get("/profile", authMiddleware, profile);

export default router;