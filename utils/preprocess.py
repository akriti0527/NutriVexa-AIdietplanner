import PIL # type: ignore
import numpy as np # pyright: ignore[reportMissingImports]

def preprocess_image(image_file):
    img = PIL.Image.open(image_file).convert("RGB")
    img = img.resize((224, 224))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array