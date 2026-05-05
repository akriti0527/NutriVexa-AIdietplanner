import FoodLog from "../models/FoodLog.js";
import { analyzeNutrition } from "../services/nutritionService.js";
import { detectFoodFromImage } from "../services/scannerService.js";


export const scanFood = async (req, res) => {
  try {
    const imagePath = req.file.path;

    const detectedFood = await detectFoodFromImage(imagePath);
    const nutrition = await analyzeNutrition(detectedFood);

    const savedLog = await FoodLog.create({
      userId: req.user.id,
      imageUrl: imagePath,
      detectedFood,
      ...nutrition
    });

    res.status(200).json(savedLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadFood = async (req, res) => {
  try {
    const { detectedFood } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image required" });
    }

    const nutrition = await analyzeNutrition(detectedFood);

    const foodLog = await FoodLog.create({
      userId: req.user.id,
      imageUrl: "uploaded-image-placeholder.jpg",
      detectedFood,
      ...nutrition
    });

    res.status(201).json(foodLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFoodHistory = async (req, res) => {
  try {
    const logs = await FoodLog.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

  export const analyzeFood = async (req, res) => {
  try {
    const imagePath = req.file.path;

    const formData = new FormData();
    formData.append("file", fs.createReadStream(imagePath));

    const aiResponse = await axios.post(
      "http://127.0.0.1:8000/predict",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    const prediction = aiResponse.data;

    res.status(200).json({
      success: true,
      food: prediction.food_name,
      confidence: prediction.confidence,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Food analysis failed" });
  }
};
