"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { createGLRunner, hexToRgb } from "../webgl.js";
import { auroraFrag } from "../shaders/aurora.js";

export type AuroraBackgroundProps = {
  colorA?: string;
  colorB?: string;
  colorC?: string;
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

export default function AuroraBackground({
  colorA = "#22C55E",
  colorB = "#3B82F6",
  colorC = "#A855F7",
  speed = 1.0,
  className,
  style,
}: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    return createGLRunner(canvasRef.current, auroraFrag, () => ({
      uColorA: hexToRgb(colorA),
      uColorB: hexToRgb(colorB),
      uColorC: hexToRgb(colorC),
      uSpeed: speed,
    }));
  }, [colorA, colorB, colorC, speed]);
  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, ...style }}
    />
  );
}
