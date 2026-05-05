import DietPlan from "../models/DietPlan.js";

// Simple calorie logic
const calculateCalories = (weight, height, age, goal) => {
  let bmr = 10 * weight + 6.25 * height - 5 * age + 5;

  if (goal === "weight_loss") return bmr - 300;
  if (goal === "weight_gain") return bmr + 300;

  return bmr;
};

export const generateDietPlan = async (req, res) => {
  try {
    const { goal, weight, height, age } = req.body;

    const dailyCalories = calculateCalories(weight, height, age, goal);

    let mealPlan;

    if (goal === "weight_loss") {
      mealPlan = {
        breakfast: "Oats + Green Tea",
        lunch: "Brown Rice + Dal + Salad",
        dinner: "Soup + Paneer"
      };
    } else {
      mealPlan = {
        breakfast: "Banana Shake + Eggs",
        lunch: "Rice + Chicken + Vegetables",
        dinner: "Paneer + Roti + Milk"
      };
    }

    const plan = await DietPlan.create({
      userId: req.user.id,
      goal,
      dailyCalories,
      mealPlan
    });

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDietPlans = async (req, res) => {
  try {
    const plans = await DietPlan.find({ userId: req.user.id }).sort({
      createdAt: -1
    });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};