import React, { useRef, useState ,useEffect} from "react";
import "./Canvas.css";

function Canvas({onCanvasReady}) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
     const canvas = canvasRef.current;
    if(canvas){
       const ctx = canvas.getContext("2d");
       ctx.fillStyle = "white";
       ctx.fillRect(0, 0, canvas.width, canvas.height);
       if(onCanvasReady){
         onCanvasReady(canvas);
       }
    }
  },[onCanvasReady]);

  const startDrawing = (e) => {
    e.preventDefault();
    console.log("Mouse pressed!");
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
  };

  const stopDrawing = (e) => {
    e.preventDefault();
    console.log("Mouse released!");
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.closePath();
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    console.log("Drawing!");

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const rect = canvas.getBoundingClientRect();
    let x, y;
    if (e.touches) {
      // Touch event
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      // Mouse event
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.lineWidth = 15;
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };
   const clearCanvas = () => {
     const canvas = canvasRef.current;
     const ctx = canvas.getContext("2d");
     ctx.fillStyle = "white";
     ctx.clearRect(0, 0, canvas.width, canvas.height);
   };

  return (
    <div className="canvas-container">
      <h2>Draw Here</h2>
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="drawing-canvas"
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseMove={draw}
        onTouchStart={startDrawing}
        onTouchEnd={stopDrawing}
        onTouchMove={draw}
      ></canvas>
      <button onClick={clearCanvas} className="clear-button">
        Clear Canvas
      </button>
    </div>
  );
}

export default Canvas;
