import express from "express";
import authMiddleware from '../middleware/authMiddleware.js'
import { signup, login, profile} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", authMiddleware, profile);

export default router;