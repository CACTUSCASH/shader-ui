"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { createGLRunner, hexToRgb } from "../webgl.js";
import { metalFrag } from "../shaders/metal.js";

export type LiquidMetalProps = {
  color?: string;
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

export default function LiquidMetal({ color = "#22C55E", speed = 1.0, className, style }: LiquidMetalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    return createGLRunner(canvasRef.current, metalFrag, () => ({
      uColor: hexToRgb(color),
      uSpeed: speed,
    }));
  }, [color, speed]);
  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, ...style }}
    />
  );
}
