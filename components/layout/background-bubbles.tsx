"use client";

import React, { useSyncExternalStore } from "react";

interface BackgroundBubblesProps {
  count?: number;
  multicolor?: boolean;
}

const platformColors = [
  "rgba(0, 0, 0, 0.95)",  // Pure Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
  "rgba(0, 0, 0, 0.9)",   // Black Star
];

const emptySubscribe = () => () => {};

export function BackgroundBubbles({ count = 8, multicolor = true }: BackgroundBubblesProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const stars = React.useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const size = ((i * 1.618) % 3) + 1.5;
      const left = (i * 37.1) % 100;
      const duration = ((i * 3.14) % 14) + 10;
      const delay = (i * 2.71) % 12;
      const opacity = ((i * 0.577) % 0.5) + 0.5;
      const color = multicolor ? platformColors[i % platformColors.length] : "rgba(0, 0, 0, 0.9)";

      return {
        id: i,
        size,
        left,
        duration,
        delay,
        opacity,
        color,
      };
    });
  }, [count, multicolor]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-bubble bg-black"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.left}%`,
            bottom: `-20px`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            boxShadow: `0 0 ${star.size * 3}px #000000, 0 0 ${star.size * 5}px ${star.color}, 0 0 ${star.size * 8}px ${star.color}`,
          }}
        />
      ))}
    </div>
  );
}
