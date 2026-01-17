import React, { useEffect, useRef } from 'react';

interface FlickeringBackgroundProps {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  maxOpacity?: number;
}

const FlickeringBackground: React.FC<FlickeringBackgroundProps> = ({
  squareSize = 40,
  gridGap = 1,
  flickerChance = 0.005,
  color = '#7c3aed', // Default to Purple
  maxOpacity = 0.3,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let gridCols = 0;
    let gridRows = 0;
    
    // Store state of flickering squares
    const flickeringSquares = new Map<string, { opacity: number; target: number; speed: number }>();

    const resizeCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      gridCols = Math.ceil(canvas.width / (squareSize + gridGap));
      gridRows = Math.ceil(canvas.height / (squareSize + gridGap));
    };

    const drawGrid = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw active flickering squares
      flickeringSquares.forEach((data, key) => {
        const [c, r] = key.split(',').map(Number);
        
        // Update opacity
        if (data.opacity < data.target) {
          data.opacity += data.speed;
          if (data.opacity > data.target) data.opacity = data.target;
        } else if (data.opacity > data.target) {
          data.opacity -= data.speed;
          if (data.opacity < data.target) data.opacity = data.target;
        }

        // Draw the square
        ctx.fillStyle = color;
        ctx.globalAlpha = data.opacity;
        ctx.fillRect(
          c * (squareSize + gridGap),
          r * (squareSize + gridGap),
          squareSize,
          squareSize
        );
        ctx.globalAlpha = 1.0;

        // Remove if finished flickering (back to 0)
        if (data.opacity <= 0.01 && data.target === 0) {
          flickeringSquares.delete(key);
        } else if (data.opacity >= data.target - 0.01 && data.target > 0) {
          // Once reached peak, start fading out
          data.target = 0;
        }
      });
      
      // Draw Grid Lines (subtle static grid)
      ctx.strokeStyle = '#18022e'; // Deep Inazuma Purple for grid lines
      ctx.lineWidth = 1;
      
      // Vertical
      for (let i = 0; i <= gridCols; i++) {
        const x = i * (squareSize + gridGap);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal
      for (let i = 0; i <= gridRows; i++) {
        const y = i * (squareSize + gridGap);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const update = () => {
      // Randomly start new flickers
      const attempts = Math.max(1, Math.floor(gridCols * gridRows * flickerChance));
      
      for (let i = 0; i < attempts; i++) {
        const c = Math.floor(Math.random() * gridCols);
        const r = Math.floor(Math.random() * gridRows);
        const key = `${c},${r}`;

        if (!flickeringSquares.has(key)) {
           // Start a flicker
           const peakOpacity = Math.random() * maxOpacity;
           flickeringSquares.set(key, {
             opacity: 0,
             target: peakOpacity,
             speed: 0.02 + Math.random() * 0.03 // Random speed
           });
        }
      }

      drawGrid();
      animationFrameId = requestAnimationFrame(update);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    update();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [squareSize, gridGap, flickerChance, color, maxOpacity]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full" />
      {/* Vignette Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#090014] opacity-90"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#090014_100%)] opacity-80"></div>
    </div>
  );
};

export default FlickeringBackground;