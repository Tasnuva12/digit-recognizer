import * as tf from "@tensorflow/tfjs";

let model = null;

/**
 * Load the TensorFlow.js model
 * Call this once when app starts
 */
export const loadModel = async () => {
  try {
    if (!model) {
      console.log("Loading model...");
      model = await tf.loadLayersModel("/model/model.json");
      console.log("Model loaded successfully!");
    }
    return model;
  } catch (error) {
    console.error("Error loading model:", error);
    throw error;
  }
};

/**
 * Preprocess canvas image for the model
 * Converts 280x280 color canvas to 28x28 grayscale
 */
export const preprocessCanvas = (canvas) => {
  // Step 1: Get image from canvas as tensor
  let tensor = tf.browser.fromPixels(canvas, 1); // 1 = grayscale

  // Step 2: Resize to 28x28 (MNIST size)
  tensor = tf.image.resizeBilinear(tensor, [28, 28]);

  // Step 3: Normalize to [0, 1] range
  tensor = tensor.div(255.0);

  // Step 4: Invert colors (model expects white digit on black)
  // Canvas has black on white, so we invert
  tensor = tf.scalar(1.0).sub(tensor);

  // Step 5: Add batch dimension [1, 28, 28, 1]
  tensor = tensor.expandDims(0);

  return tensor;
};

/**
 * Make prediction on canvas drawing
 * Returns digit (0-9) and confidence (0-100)
 */
export const predictDigit = async (canvas) => {
  try {
    // Ensure model is loaded
    if (!model) {
      await loadModel();
    }

    // Preprocess the canvas
    const tensor = preprocessCanvas(canvas);

    // Make prediction
    const predictions = model.predict(tensor);

    // Get probabilities as array
    const probArray = await predictions.data();

    // Find digit with highest probability
    const predictedDigit = probArray.indexOf(Math.max(...probArray));

    // Get confidence percentage
    const confidence = Math.max(...probArray) * 100;

    // Clean up tensors to free memory
    tensor.dispose();
    predictions.dispose();

    return {
      digit: predictedDigit,
      confidence: confidence,
    };
  } catch (error) {
    console.error("Prediction error:", error);
    throw error;
  }
};
