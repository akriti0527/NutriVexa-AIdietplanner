import express from "express";
import {
  getSummary,
  getWeeklyReport
} from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, getSummary);
router.get("/report", protect, getWeeklyReport);

export default router;