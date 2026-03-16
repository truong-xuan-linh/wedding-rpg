"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setTitleVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const scrollToNext = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at center, #1a0a2e 0%, #0D0D1A 60%, #000 100%)",
        padding: "20px",
        zIndex: 2,
      }}
    >
      {/* Pixel star background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            radial-gradient(circle, #FFD700 1px, transparent 1px),
            radial-gradient(circle, #fff 1px, transparent 1px),
            radial-gradient(circle, #fff 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px, 60px 60px, 40px 40px",
          backgroundPosition: "0 0, 30px 30px, 15px 50px",
          opacity: 0.3,
        }}
      />

      {/* Top banner */}
      <div
        style={{
          background: "rgba(107, 33, 168, 0.4)",
          border: "2px solid var(--pixel-gold)",
          padding: "8px 20px",
          marginBottom: "20px",
          fontSize: "9px",
          color: "var(--pixel-gold)",
          fontFamily: "'Press Start 2P', monospace",
          animation: "blink 2s step-end infinite",
          textAlign: "center",
        }}
      >
        *** WEDDING INVITATION - A LOVE RPG ***
      </div>

      {/* Main Title */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          transition: "opacity 0.8s ease, transform 0.8s ease",
          opacity: titleVisible ? 1 : 0,
          transform: titleVisible ? "translateY(0)" : "translateY(-30px)",
        }}
      >
        <h1
          className="pixel-title"
          style={{
            fontSize: "clamp(18px, 5vw, 42px)",
            lineHeight: "1.4",
            marginBottom: "10px",
            textShadow:
              "4px 4px 0 #000, 0 0 30px rgba(255,215,0,0.6), 0 0 60px rgba(255,215,0,0.3)",
          }}
        >
          LEVEL UP:
        </h1>
        <h1
          className="pixel-title"
          style={{
            fontSize: "clamp(18px, 5vw, 42px)",
            lineHeight: "1.4",
            textShadow:
              "4px 4px 0 #000, 0 0 30px rgba(255,215,0,0.6), 0 0 60px rgba(255,215,0,0.3)",
          }}
        >
          ETERNAL QUEST
        </h1>
        <div
          style={{
            marginTop: "15px",
            fontSize: "clamp(10px, 2vw, 16px)",
            color: "var(--pixel-pink)",
            fontFamily: "'Press Start 2P', monospace",
            textShadow: "2px 2px 0 #000, 0 0 15px rgba(255,105,180,0.5)",
            animation: "float 3s ease-in-out infinite",
          }}
        >
          💍 A Love Story RPG
        </div>
      </div>

      {/* Character showcase */}
      <div
        style={{
          display: "flex",
          gap: "clamp(20px, 5vw, 80px)",
          alignItems: "flex-end",
          justifyContent: "center",
          width: "100%",
          maxWidth: "800px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        {/* Bride Character */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            flex: "1",
            minWidth: "200px",
            maxWidth: "300px",
          }}
        >
          {/* Character sprite */}
          <div
            className="pixel-border-pink"
            style={{
              background: "rgba(255,105,180,0.1)",
              padding: "20px",
              position: "relative",
              animation: "npc-idle 2s ease-in-out infinite",
            }}
          >
            <div style={{ fontSize: "clamp(60px, 10vw, 90px)", lineHeight: 1 }}>
              🧝‍♀️
            </div>
            {/* Sparkles around character */}
            {mounted && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: "5px",
                    right: "5px",
                    fontSize: "16px",
                    animation: "sparkle 2s ease-in-out infinite",
                  }}
                >
                  ✨
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "5px",
                    left: "5px",
                    fontSize: "12px",
                    animation: "sparkle 2.5s ease-in-out infinite 0.5s",
                  }}
                >
                  ⭐
                </div>
              </>
            )}
          </div>

          {/* Character info */}
          <div
            className="pixel-card"
            style={{
              width: "100%",
              padding: "12px",
              borderColor: "var(--pixel-pink)",
              boxShadow: "4px 4px 0 #000, 0 0 20px rgba(255,105,180,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <span
                className="pixel-text"
                style={{ fontSize: "9px", color: "var(--pixel-pink)" }}
              >
                Lê Thị Hạnh
              </span>
              <span
                style={{
                  background: "var(--pixel-pink)",
                  color: "#000",
                  fontSize: "7px",
                  padding: "2px 6px",
                  fontFamily: "'Press Start 2P', monospace",
                }}
              >
                LV.MAX
              </span>
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "7px",
                color: "#aaa",
                marginBottom: "8px",
              }}
            >
              CLASS: White Mage 🌸
            </div>

            {/* HP Bar */}
            <div style={{ marginBottom: "6px" }}>
              <div
                className="pixel-text"
                style={{
                  fontSize: "6px",
                  color: "var(--pixel-green)",
                  marginBottom: "3px",
                }}
              >
                LOVE HP: MAX
              </div>
              <div className="hp-bar-container">
                <div className="hp-bar-fill" style={{ width: "100%" }} />
              </div>
            </div>

            {/* Stats */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "3px" }}
            >
              {[
                ["ATK", "Tình Yêu ♾️"],
                ["DEF", "Chung Thủy ♾️"],
                ["SPD", "Cùng Nhau ♾️"],
              ].map(([stat, val]) => (
                <div
                  key={stat}
                  className="pixel-text"
                  style={{
                    fontSize: "6px",
                    color: "#ccc",
                    display: "flex",
                    gap: "5px",
                  }}
                >
                  <span style={{ color: "var(--pixel-gold)", minWidth: "25px" }}>
                    {stat}:
                  </span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* VS divider */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            padding: "20px 0",
          }}
        >
          <div
            style={{
              fontSize: "28px",
              animation: "float 2s ease-in-out infinite 0.5s",
            }}
          >
            💍
          </div>
          <div
            className="pixel-text pixel-glow"
            style={{ fontSize: "clamp(16px, 3vw, 24px)", color: "var(--pixel-gold)" }}
          >
            ×
          </div>
          <div
            style={{
              fontSize: "24px",
              animation: "sparkle 3s ease-in-out infinite",
            }}
          >
            ❤️
          </div>
        </div>

        {/* Groom Character */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            flex: "1",
            minWidth: "200px",
            maxWidth: "300px",
          }}
        >
          {/* Character sprite */}
          <div
            className="pixel-border-blue"
            style={{
              background: "rgba(65,105,225,0.1)",
              padding: "20px",
              position: "relative",
              animation: "npc-idle 2.2s ease-in-out infinite 0.3s",
            }}
          >
            <div style={{ fontSize: "clamp(60px, 10vw, 90px)", lineHeight: 1 }}>
              🧙‍♂️
            </div>
            {mounted && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: "5px",
                    left: "5px",
                    fontSize: "16px",
                    animation: "sparkle 1.8s ease-in-out infinite 0.3s",
                  }}
                >
                  ⚔️
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "5px",
                    right: "5px",
                    fontSize: "12px",
                    animation: "sparkle 2.2s ease-in-out infinite 0.8s",
                  }}
                >
                  🛡️
                </div>
              </>
            )}
          </div>

          {/* Character info */}
          <div
            className="pixel-card"
            style={{
              width: "100%",
              padding: "12px",
              borderColor: "var(--pixel-blue)",
              boxShadow: "4px 4px 0 #000, 0 0 20px rgba(65,105,225,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <span
                className="pixel-text"
                style={{ fontSize: "9px", color: "var(--pixel-blue)" }}
              >
                Nguyễn Văn Minh
              </span>
              <span
                style={{
                  background: "var(--pixel-blue)",
                  color: "#fff",
                  fontSize: "7px",
                  padding: "2px 6px",
                  fontFamily: "'Press Start 2P', monospace",
                }}
              >
                LV.MAX
              </span>
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "7px",
                color: "#aaa",
                marginBottom: "8px",
              }}
            >
              CLASS: Knight ⚔️
            </div>

            {/* HP Bar */}
            <div style={{ marginBottom: "6px" }}>
              <div
                className="pixel-text"
                style={{
                  fontSize: "6px",
                  color: "var(--pixel-green)",
                  marginBottom: "3px",
                }}
              >
                LOVE HP: MAX
              </div>
              <div className="hp-bar-container">
                <div className="hp-bar-fill" style={{ width: "100%" }} />
              </div>
            </div>

            {/* Stats */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "3px" }}
            >
              {[
                ["ATK", "Tình Yêu ♾️"],
                ["DEF", "Chung Thủy ♾️"],
                ["SPD", "Cùng Nhau ♾️"],
              ].map(([stat, val]) => (
                <div
                  key={stat}
                  className="pixel-text"
                  style={{
                    fontSize: "6px",
                    color: "#ccc",
                    display: "flex",
                    gap: "5px",
                  }}
                >
                  <span style={{ color: "var(--pixel-gold)", minWidth: "25px" }}>
                    {stat}:
                  </span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Date banner */}
      <div
        className="pixel-border animate-pulse-glow"
        style={{
          padding: "15px 30px",
          textAlign: "center",
          marginBottom: "30px",
          background: "rgba(107,33,168,0.3)",
        }}
      >
        <div
          className="pixel-text"
          style={{
            fontSize: "clamp(10px, 2.5vw, 16px)",
            color: "var(--pixel-gold)",
            marginBottom: "8px",
          }}
        >
          📅 15 / 06 / 2025
        </div>
        <div
          className="pixel-text"
          style={{ fontSize: "9px", color: "var(--pixel-cream)" }}
        >
          11:00 SA · Diamond Palace · TP.HCM
        </div>
      </div>

      {/* Scroll arrow */}
      <button
        onClick={scrollToNext}
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          background: "none",
          border: "none",
          cursor: "pointer",
          animation: "bounce-arrow 1.5s ease-in-out infinite",
          color: "var(--pixel-gold)",
          fontSize: "24px",
          padding: "10px",
        }}
        aria-label="Scroll down"
      >
        ▼
      </button>
    </section>
  );
}
