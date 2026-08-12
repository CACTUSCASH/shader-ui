"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { createGLRunner, hexToRgb } from "../webgl.js";
import { flowFrag } from "../shaders/flow.js";

export type FlowFieldProps = {
  colorA?: string;
  colorB?: string;
  scale?: number;
  className?: string;
  style?: CSSProperties;
};

export default function FlowField({
  colorA = "#0EA5E9",
  colorB = "#F59E0B",
  scale = 4.0,
  className,
  style,
}: FlowFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    return createGLRunner(canvasRef.current, flowFrag, () => ({
      uColorA: hexToRgb(colorA),
      uColorB: hexToRgb(colorB),
      uScale: scale,
    }));
  }, [colorA, colorB, scale]);
  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, ...style }}
    />
  );
}
