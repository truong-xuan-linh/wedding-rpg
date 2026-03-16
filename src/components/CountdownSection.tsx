"use client";

import { useState, useEffect } from "react";
import { weddingData } from "@/data/mockData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: diff };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    total: diff,
  };
}

function DigitBlock({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const str = String(value).padStart(2, "0");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          background: "#0a0a1a",
          border: "3px solid var(--pixel-gold)",
          boxShadow: "4px 4px 0 #000, inset 0 0 15px rgba(255,215,0,0.1)",
          padding: "15px 10px",
          minWidth: "80px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Scanline effect */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: "2px",
            background: "rgba(0,0,0,0.3)",
          }}
          aria-hidden="true"
        />
        <div
          className="pixel-text pixel-glow"
          style={{
            fontSize: "clamp(24px, 5vw, 40px)",
            color: "var(--pixel-gold)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {str[0]}
        </div>
        <div
          className="pixel-text pixel-glow"
          style={{
            fontSize: "clamp(24px, 5vw, 40px)",
            color: "var(--pixel-gold)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {str[1]}
        </div>
      </div>
      <div
        className="pixel-text"
        style={{ fontSize: "8px", color: "#aaa", letterSpacing: "1px" }}
      >
        {label}
      </div>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingData.weddingDate)
  );
  const [colonVisible, setColonVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingData.weddingDate));
      setColonVisible((v) => !v);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isCompleted = timeLeft.total <= 0;
  const isApproaching = !isCompleted && timeLeft.days < 30;

  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #1a0505 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        {/* Section title */}
        <div className="section-title">⏳ FINAL BOSS COUNTDOWN</div>

        {/* Warning banner for approaching */}
        {isApproaching && (
          <div
            style={{
              background: "rgba(255,68,68,0.1)",
              border: "3px solid var(--pixel-red)",
              padding: "12px 20px",
              marginBottom: "30px",
              animation: "blink 1s step-end infinite",
            }}
          >
            <div
              className="pixel-text"
              style={{ fontSize: "10px", color: "var(--pixel-red)" }}
            >
              ⚠️ ALERT: Boss Event approaching!
            </div>
          </div>
        )}

        {isCompleted ? (
          /* Quest completed */
          <div
            style={{
              padding: "40px",
              background: "rgba(0,255,127,0.05)",
              border: "4px solid var(--pixel-green)",
              boxShadow:
                "6px 6px 0 #000, 0 0 40px rgba(0,255,127,0.3)",
            }}
          >
            <div
              style={{
                fontSize: "60px",
                marginBottom: "20px",
                animation: "sparkle 1s ease-in-out infinite",
              }}
            >
              🏆
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "clamp(14px, 3vw, 22px)",
                color: "var(--pixel-green)",
                textShadow: "0 0 20px rgba(0,255,127,0.6)",
                marginBottom: "15px",
              }}
            >
              ✅ QUEST COMPLETED!
            </div>
            <div
              className="pixel-text"
              style={{ fontSize: "10px", color: "var(--pixel-gold)" }}
            >
              Hai hero đã kết hôn thành công!
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "8px",
                color: "#aaa",
                marginTop: "10px",
              }}
            >
              ACHIEVEMENT: Eternal Bond Unlocked ✨
            </div>
          </div>
        ) : (
          /* Countdown display */
          <div>
            {/* Target date */}
            <div
              style={{
                marginBottom: "30px",
                padding: "15px",
                background: "rgba(255,215,0,0.05)",
                border: "2px solid #333",
              }}
            >
              <div
                className="pixel-text"
                style={{ fontSize: "9px", color: "#aaa", marginBottom: "6px" }}
              >
                BOSS SPAWN TIME:
              </div>
              <div
                className="pixel-text"
                style={{ fontSize: "13px", color: "var(--pixel-gold)" }}
              >
                15.06.2025 · 11:00 SA
              </div>
            </div>

            {/* Digit blocks */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "30px",
              }}
            >
              <DigitBlock value={timeLeft.days} label="NGÀY" />

              {/* Colon separator */}
              <div
                style={{
                  fontSize: "clamp(20px, 4vw, 36px)",
                  color: "var(--pixel-gold)",
                  fontFamily: "'Press Start 2P', monospace",
                  opacity: colonVisible ? 1 : 0,
                  transition: "opacity 0.1s",
                  paddingBottom: "28px",
                }}
                aria-hidden="true"
              >
                :
              </div>

              <DigitBlock value={timeLeft.hours} label="GIỜ" />

              <div
                style={{
                  fontSize: "clamp(20px, 4vw, 36px)",
                  color: "var(--pixel-gold)",
                  fontFamily: "'Press Start 2P', monospace",
                  opacity: colonVisible ? 1 : 0,
                  transition: "opacity 0.1s",
                  paddingBottom: "28px",
                }}
                aria-hidden="true"
              >
                :
              </div>

              <DigitBlock value={timeLeft.minutes} label="PHÚT" />

              <div
                style={{
                  fontSize: "clamp(20px, 4vw, 36px)",
                  color: "var(--pixel-gold)",
                  fontFamily: "'Press Start 2P', monospace",
                  opacity: colonVisible ? 1 : 0,
                  transition: "opacity 0.1s",
                  paddingBottom: "28px",
                }}
                aria-hidden="true"
              >
                :
              </div>

              <DigitBlock value={timeLeft.seconds} label="GIÂY" />
            </div>

            {/* Boss info */}
            <div
              style={{
                padding: "20px",
                background: "rgba(255,68,68,0.05)",
                border: "2px solid rgba(255,68,68,0.3)",
                display: "flex",
                alignItems: "center",
                gap: "15px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontSize: "40px",
                  animation: "float 2s ease-in-out infinite",
                }}
              >
                👰
              </div>
              <div style={{ textAlign: "left" }}>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "9px",
                    color: "var(--pixel-red)",
                    marginBottom: "6px",
                  }}
                >
                  FINAL EVENT: Đám Cưới
                </div>
                <div
                  className="pixel-text"
                  style={{ fontSize: "7px", color: "#aaa" }}
                >
                  HP: UNLIMITED · REWARD: ETERNAL HAPPINESS
                </div>
              </div>
              <div
                style={{
                  fontSize: "40px",
                  animation: "float 2s ease-in-out infinite 0.3s",
                }}
              >
                🤵
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginTop: "20px" }}>
              <div
                className="pixel-text"
                style={{
                  fontSize: "7px",
                  color: "#aaa",
                  marginBottom: "8px",
                  textAlign: "left",
                }}
              >
                EVENT PROGRESS:
              </div>
              <div className="hp-bar-container" style={{ height: "16px" }}>
                <div
                  style={{
                    height: "100%",
                    background:
                      "linear-gradient(90deg, var(--pixel-purple), var(--pixel-pink))",
                    width: `${Math.max(0, Math.min(100, (1 - timeLeft.total / (new Date(weddingData.weddingDate).getTime() - new Date("2019-09-01").getTime())) * 100))}%`,
                    transition: "width 1s ease",
                    position: "relative",
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
