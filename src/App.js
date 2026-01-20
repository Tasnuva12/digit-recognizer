
import './App.css';

import Canvas from "./components/Canvas";
import Controls from "./components/Controls";
import Result from "./components/Result";
import { useRef ,useState,useEffect} from 'react';
import { loadModel, predictDigit } from "./utils/modelUtils";

function App() {
  const canvasRef = useRef(null);
  const [prediction, setPrediction] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    const initModel = async () => {
      try {
        console.log("Initializing model...");
        await loadModel();
        setModelReady(true);
        console.log("Model is ready!");
      } catch (error) {
        console.error("Failed to load model:", error);
        alert("Failed to load ML model. Please check console for errors.");
      }
    };

    initModel();
  }, []);

  const handleCanvasReady = (canvas) => {
    canvasRef.current = canvas;
  };
  // ========== UPDATED: Real ML prediction ==========
  const handlePredict = async () => {
    if (!canvasRef.current) {
      alert("Please draw something first!");
      return;
    }

    if (!modelReady) {
      alert("Model is still loading. Please wait...");
      return;
    }

    setIsLoading(true); // Show loading state

    try {
      console.log("Making prediction...");

      // Call the REAL prediction function!
      const result = await predictDigit(canvasRef.current);

      console.log("Prediction result:", result);

      // Update state with real results
      setPrediction(result.digit);
      setConfidence(result.confidence);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert("Prediction failed. Please try again.");
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  return (
    <div className="main-container">
      <h1>Handwritten Digit Recognition</h1>
      <p>Draw a digit and let AI predict it!</p>

      {!modelReady && (
        <div className="loading-model">
          <p>Loading ML Model...</p>
        </div>
      )}

      <div className="main-content">
        <Canvas onCanvasReady={handleCanvasReady} />
        <Controls
          onPredict={handlePredict}
          disabled={!modelReady || isLoading} // Disable if not ready
        />
        <Result
          prediction={prediction}
          confidence={confidence}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default App;
