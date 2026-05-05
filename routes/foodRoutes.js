import express from "express";
import { uploadFood ,getFoodHistory } from "../controllers/foodController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import multer from "multer";
import { analyzeFood } from "../controllers/foodController.js";

import { scanFood } from "../controllers/foodController.js";

const router = express.Router();
//const upload = multer({ dest: "uploads/" });


router.post("/scan", protect, upload.single("image"), scanFood);
router.post("/analyze", upload.single("image"), analyzeFood);
router.post("/upload", protect, upload.single("image"), uploadFood);
router.get("/history", protect, getFoodHistory);

export default router;