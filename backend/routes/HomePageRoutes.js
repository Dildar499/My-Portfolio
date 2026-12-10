import express from "express";
import {
  getHomePageContent,
  updateHomePageContent,
} from "../controller/HomePageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getHomePageContent);
router.put("/", protect, updateHomePageContent);

export default router;
