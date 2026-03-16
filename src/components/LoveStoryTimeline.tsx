"use client";

import { useEffect, useRef, useState } from "react";
import { weddingData } from "@/data/mockData";

export default function LoveStoryTimeline() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => new Set([...prev, index]));
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const rarityColors: Record<string, string> = {
    COMMON: "#9CA3AF",
    RARE: "#4169E1",
    LEGENDARY: "#FFD700",
    MYTHIC: "#FF4444",
  };

  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #0a0520 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Section title */}
        <div className="section-title">
          📖 STORY MODE: Hành Trình Tình Yêu
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Center line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "4px",
              background:
                "repeating-linear-gradient(180deg, var(--pixel-gold) 0px, var(--pixel-gold) 10px, transparent 10px, transparent 20px)",
              transform: "translateX(-50%)",
            }}
            aria-hidden="true"
          />

          {weddingData.story.map((milestone, index) => {
            const isLeft = index % 2 === 0;
            const isVisible = visibleItems.has(index);
            const rarityColor =
              rarityColors[milestone.rarity] || "var(--pixel-gold)";

            return (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                style={{
                  display: "flex",
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  padding: "20px 0",
                  position: "relative",
                  marginBottom: "20px",
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible
                    ? "translateX(0)"
                    : isLeft
                    ? "translateX(-60px)"
                    : "translateX(60px)",
                  transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
                }}
              >
                {/* Card */}
                <div
                  style={{
                    width: "calc(50% - 40px)",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(10,5,30,0.95)",
                      border: `3px solid ${rarityColor}`,
                      boxShadow: `4px 4px 0 #000, 0 0 20px ${rarityColor}33`,
                      padding: "0",
                      position: "relative",
                    }}
                  >
                    {/* Card header */}
                    <div
                      style={{
                        background: `linear-gradient(90deg, ${rarityColor}22, transparent)`,
                        borderBottom: `2px solid ${rarityColor}66`,
                        padding: "8px 12px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        className="pixel-text"
                        style={{ fontSize: "7px", color: rarityColor }}
                      >
                        [{milestone.rarity}]
                      </span>
                      <span
                        className="pixel-text"
                        style={{
                          fontSize: "7px",
                          color: "var(--pixel-gold)",
                        }}
                      >
                        {milestone.date}
                      </span>
                    </div>

                    {/* Card body */}
                    <div style={{ padding: "15px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "12px",
                          marginBottom: "10px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "30px",
                            animation: "float 3s ease-in-out infinite",
                            flexShrink: 0,
                          }}
                        >
                          {milestone.icon}
                        </div>
                        <div>
                          <div
                            className="pixel-text"
                            style={{
                              fontSize: "9px",
                              color: rarityColor,
                              marginBottom: "6px",
                              textShadow: `0 0 10px ${rarityColor}66`,
                            }}
                          >
                            {milestone.title}
                          </div>
                          <div
                            className="pixel-text"
                            style={{
                              fontSize: "7px",
                              color: "#ccc",
                              lineHeight: "2",
                            }}
                          >
                            {milestone.description}
                          </div>
                        </div>
                      </div>

                      {/* XP reward */}
                      <div
                        style={{
                          background: "rgba(255,215,0,0.08)",
                          border: "1px solid #333",
                          padding: "8px 10px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          className="pixel-text"
                          style={{
                            fontSize: "6px",
                            color: "var(--pixel-gold)",
                          }}
                        >
                          EXP GAINED:
                        </span>
                        <span
                          className="pixel-text"
                          style={{
                            fontSize: "8px",
                            color: "var(--pixel-green)",
                            textShadow: "0 0 8px rgba(0,255,127,0.6)",
                          }}
                        >
                          +{milestone.xp.toLocaleString()} XP
                        </span>
                      </div>

                      {/* XP bar */}
                      <div className="xp-bar" style={{ marginTop: "6px" }}>
                        <div
                          className="xp-bar-fill"
                          style={{
                            width: isVisible
                              ? `${Math.min(100, (milestone.xp / 99999) * 100)}%`
                              : "0%",
                            transition: `width 1.5s ease ${index * 0.2 + 0.5}s`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Arrow pointing to center line */}
                  <div
                    style={{
                      position: "absolute",
                      top: "30px",
                      [isLeft ? "right" : "left"]: "-20px",
                      width: 0,
                      height: 0,
                      borderTop: "10px solid transparent",
                      borderBottom: "10px solid transparent",
                      [isLeft ? "borderLeft" : "borderRight"]: `20px solid ${rarityColor}`,
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Center dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "28px",
                    transform: "translateX(-50%)",
                    width: "20px",
                    height: "20px",
                    background: rarityColor,
                    border: "3px solid #000",
                    boxShadow: `0 0 15px ${rarityColor}`,
                    zIndex: 1,
                    animation: "pulse-glow 2s ease-in-out infinite",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "8px",
                  }}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

        {/* Total XP */}
        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            padding: "20px",
            background: "rgba(255,215,0,0.05)",
            border: "3px solid var(--pixel-gold)",
            boxShadow: "4px 4px 0 #000, 0 0 30px rgba(255,215,0,0.2)",
          }}
        >
          <div
            className="pixel-text"
            style={{
              fontSize: "9px",
              color: "#aaa",
              marginBottom: "8px",
            }}
          >
            TOTAL STORY EXP:
          </div>
          <div
            className="pixel-text pixel-glow"
            style={{ fontSize: "clamp(14px, 3vw, 22px)", color: "var(--pixel-gold)" }}
          >
            +{weddingData.story
              .reduce((sum, s) => sum + s.xp, 0)
              .toLocaleString()}{" "}
            XP
          </div>
          <div
            className="pixel-text"
            style={{
              fontSize: "8px",
              color: "var(--pixel-green)",
              marginTop: "8px",
            }}
          >
            ✅ ACHIEVEMENT: Love Story Complete!
          </div>
        </div>
      </div>
    </section>
  );
}
