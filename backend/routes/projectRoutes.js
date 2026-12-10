import express from "express";
import { addPorfolio, GetAllProject, GetProjectByID, updateProject, DeleteProject } from "../controller/PortfolioController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addPorfolio);
router.get("/", GetAllProject);
router.get("/:id", GetProjectByID);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, DeleteProject);

export default router;
