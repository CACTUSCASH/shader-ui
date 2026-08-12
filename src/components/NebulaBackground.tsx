"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { createGLRunner, hexToRgb } from "../webgl.js";
import { nebulaFrag } from "../shaders/nebula.js";

export type NebulaBackgroundProps = {
  colorA?: string;
  colorB?: string;
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

export default function NebulaBackground({
  colorA = "#22C55E",
  colorB = "#3B82F6",
  speed = 1.0,
  className,
  style,
}: NebulaBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    const cleanup = createGLRunner(canvasRef.current, nebulaFrag, () => ({
      uColorA: hexToRgb(colorA),
      uColorB: hexToRgb(colorB),
      uSpeed: speed,
    }));
    return cleanup;
  }, [colorA, colorB, speed]);
  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, ...style }}
    />
  );
}
