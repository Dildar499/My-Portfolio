import express from "express";
import { login, me } from "../controller/AuthController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.get("/me", protect, me);

export default router;
