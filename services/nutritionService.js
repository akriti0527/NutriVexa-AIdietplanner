// Mock nutrition lookup (replace with API later)
/*
const nutritionDB = {
    apple: { calories: 95, protein: 0.5, carbs: 25, fats: 0.3, fiber: 4.4 },
    rice: { calories: 205, protein: 4.3, carbs: 45, fats: 0.4, fiber: 0.6 },
    paneer: { calories: 265, protein: 18, carbs: 6, fats: 20, fiber: 0 },
    banana: { calories: 105, protein: 1.3, carbs: 27, fats: 0.4, fiber: 3.1 }
  };
  
  export const analyzeNutrition = async (foodName) => {
    return nutritionDB[foodName.toLowerCase()] || {
      calories: 120,
      protein: 3,
      carbs: 15,
      fats: 2,
      fiber: 1
    };
  };*/

  import axios from "axios";

export const analyzeNutrition = async (foodName) => {
  try {
    const response = await axios.post(
      `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${process.env.USDA_API_KEY}`,
      {
        query: foodName,
        pageSize: 1
      }
    );

    const food = response.data.foods[0];

    if (!food) {
      return {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        fiber: 0
      };
    }

    const nutrients = food.foodNutrients;

    const getValue = (name) =>
      nutrients.find((n) => n.nutrientName === name)?.value || 0;

    return {
      calories: getValue("Energy"),
      protein: getValue("Protein"),
      carbs: getValue("Carbohydrate, by difference"),
      fats: getValue("Total lipid (fat)"),
      fiber: getValue("Fiber, total dietary")
    };
  } catch (error) {
    console.error("USDA API Error:", error.message);

    return {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0
    };
  }
};