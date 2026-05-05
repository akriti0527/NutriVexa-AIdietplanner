from fastapi import FastAPI, File, UploadFile # pyright: ignore[reportMissingImports]
from tensorflow.keras.models import load_model # pyright: ignore[reportMissingModuleSource]
from utils.preprocess import preprocess_image
import numpy as np # type: ignore

app = FastAPI()

# Load trained model
model = load_model("model/food_model.h5")

# Load labels
with open("labels.txt", "r") as f:
    labels = [line.strip() for line in f.readlines()]

@app.get("/")
def home():
    return {"message": "AI Food Recognition Service Running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    img_array = preprocess_image(file.file)

    predictions = model.predict(img_array)
    predicted_index = np.argmax(predictions)
    confidence = float(np.max(predictions))

    return {
        "food_name": labels[predicted_index],
        "confidence": round(confidence * 100, 2)
    }