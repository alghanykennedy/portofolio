"use client";

import React from "react";

export interface RippleProps {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  spaceBetweenCircles?: number;
  circleOpacityDowngradeRatio?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 7,
  spaceBetweenCircles = 65,
  circleOpacityDowngradeRatio = 0.03,
  className = "",
  style = {},
}: RippleProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        userSelect: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}>
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * spaceBetweenCircles;
        const opacity = Math.max(
          mainCircleOpacity - i * circleOpacityDowngradeRatio,
          0.02,
        );
        const animationDelay = `${i * 0.2}s`;
        const borderStyle = i === numCircles - 1 ? "dashed" : "solid";

        return (
          <div
            key={i}
            className="inspira-ripple-circle"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              borderWidth: "1px",
              borderStyle,
              borderColor: `rgba(20, 20, 19, ${opacity})`,
              background: `radial-gradient(circle, rgba(20, 20, 19, ${opacity * 0.12}) 0%, transparent 75%)`,
              animation: "inspiraRipple 8s ease-in-out infinite",
              animationDelay,
              transform: "translate(-50%, -50%) scale(1)",
            }}
          />
        );
      })}
    </div>
  );
});

export default Ripple;
