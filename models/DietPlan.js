import mongoose from "mongoose";

const dietPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    goal: String,
    dailyCalories: Number,
    mealPlan: {
      breakfast: String,
      lunch: String,
      dinner: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("DietPlan", dietPlanSchema);