"use client";

import { useMemo } from "react";

interface FloatingElement {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  startY: number;
}

export default function FloatingElements() {
  const elements = useMemo<FloatingElement[]>(() => {
    const emojis = ["❤️", "⭐", "✨", "💫", "🌟", "💎", "🔮", "⚡"];
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: (i * 7 + 3) % 97,
      size: 16 + (i % 3) * 8,
      duration: 8 + (i % 5) * 3,
      delay: (i * 1.3) % 10,
      startY: (i * 13) % 80,
    }));
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      {elements.map((el) => (
        <div
          key={el.id}
          style={{
            position: "absolute",
            left: `${el.left}%`,
            fontSize: `${el.size}px`,
            animation: `pixel-float-up ${el.duration}s ${el.delay}s linear infinite`,
            opacity: 0,
            userSelect: "none",
            imageRendering: "pixelated",
          }}
        >
          {el.emoji}
        </div>
      ))}

      {/* Pixel star decorations - static */}
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={`star-${i}`}
          style={{
            position: "absolute",
            left: `${(i * 3.3) % 100}%`,
            top: `${(i * 7.7) % 100}%`,
            width: i % 3 === 0 ? "3px" : "2px",
            height: i % 3 === 0 ? "3px" : "2px",
            background: i % 5 === 0 ? "#FFD700" : "#fff",
            animation: `star-twinkle ${2 + (i % 3)}s ${(i * 0.3) % 3}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
