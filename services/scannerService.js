import vision from "@google-cloud/vision";

const client = new vision.ImageAnnotatorClient();

export const detectFoodFromImage = async (imagePath) => {
  try {
    const [result] = await client.labelDetection(imagePath);

    const labels = result.labelAnnotations.map((label) =>
      label.description.toLowerCase()
    );

    const foodKeywords = [
      "apple",
      "banana",
      "rice",
      "pizza",
      "burger",
      "salad",
      "bread",
      "pasta",
      "chicken",
      "egg"
    ];

    const detectedFood = labels.find((label) =>
      foodKeywords.includes(label)
    );

    return detectedFood || "unknown food";
  } catch (error) {
    console.error("Scanner Error:", error.message);
    throw new Error("Food detection failed");
  }
};