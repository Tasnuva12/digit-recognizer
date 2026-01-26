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

      // 🔍 CHECK: Print what the model expects
      console.log("=== MODEL INFO ===");
      console.log("Expected input shape:", model.inputs[0].shape);
      console.log("Expected output shape:", model.outputs[0].shape);

      // 🔍 CHECK: Test with blank image
      console.log("=== TESTING WITH BLANK IMAGE ===");
      const testInput = tf.zeros([1, 28, 28, 1]);
      const testOutput = model.predict(testInput);
      const testPredictions = await testOutput.data();
      console.log("Blank image predictions:", testPredictions);
      testInput.dispose();
      testOutput.dispose();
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
    if (!model) {
      await loadModel();
    }

    const tensor = preprocessCanvas(canvas);

    // 🔍 DEBUG: Check tensor values
    console.log("Tensor shape:", tensor.shape);
    const minVal = await tf.min(tensor).data();
    const maxVal = await tf.max(tensor).data();
    console.log("Tensor min:", minVal[0], "max:", maxVal[0]);

    const predictions = model.predict(tensor);
    const probArray = await predictions.data();

    // 🔍 DEBUG: Show ALL predictions
    console.log("=== All Predictions ===");
    for (let i = 0; i < 10; i++) {
      console.log(`Digit ${i}: ${(probArray[i] * 100).toFixed(2)}%`);
    }

    const predictedDigit = probArray.indexOf(Math.max(...probArray));
    const confidence = Math.max(...probArray) * 100;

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