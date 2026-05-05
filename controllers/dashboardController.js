import FoodLog from "../models/FoodLog.js";

export const getSummary = async (req, res) => {
  try {
    const logs = await FoodLog.find({ userId: req.user.id });

    const summary = logs.reduce(
      (acc, item) => {
        acc.calories += item.calories || 0;
        acc.protein += item.protein || 0;
        acc.carbs += item.carbs || 0;
        acc.fats += item.fats || 0;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWeeklyReport = async (req, res) => {
  try {
    const logs = await FoodLog.find({ userId: req.user.id });

    const last7Days = logs.filter((log) => {
      const diff = (Date.now() - new Date(log.createdAt)) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    });

    const report = last7Days.map((log) => ({
      date: log.createdAt,
      calories: log.calories
    }));

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};