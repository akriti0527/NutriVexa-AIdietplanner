import express from "express";
import {
  generateDietPlan,
  getDietPlans
} from "../controllers/dietController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
 @route   POST /api/diet/generate
 @desc    Generate a personalized diet plan
 @access  Private
*/
router.post("/generate", protect, generateDietPlan);

/*
 @route   GET /api/diet/history
 @desc    Get user's previous diet plans
 @access  Private
*/
router.get("/history", protect, getDietPlans);

export default router;