"use client";

import { useState, useEffect, useRef } from "react";
import { weddingData } from "@/data/mockData";

function TypewriterText({
  text,
  isVisible,
  color,
}: {
  text: string;
  isVisible: boolean;
  color: string;
}) {
  const [displayedText, setDisplayedText] = useState("");
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || startedRef.current) return;
    startedRef.current = true;

    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [isVisible, text]);

  return (
    <span className="pixel-text" style={{ fontSize: "8px", color, lineHeight: "2.2" }}>
      {displayedText}
      {startedRef.current && displayedText.length < text.length && (
        <span style={{ animation: "blink 0.5s step-end infinite" }}>▌</span>
      )}
    </span>
  );
}

export default function BrideGroomMessage() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #120820 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div className="section-title">💌 CHARACTER MESSAGES</div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {/* Bride card */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-50px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <div
              style={{
                background: "rgba(10, 0, 20, 0.95)",
                border: "3px solid var(--pixel-pink)",
                boxShadow:
                  "6px 6px 0 #000, 0 0 30px rgba(255,105,180,0.2), inset 0 0 30px rgba(255,105,180,0.05)",
                overflow: "hidden",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,105,180,0.3), rgba(107,33,168,0.3))",
                  borderBottom: "2px solid var(--pixel-pink)",
                  padding: "15px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    fontSize: "40px",
                    animation: "npc-idle 2s ease-in-out infinite",
                  }}
                >
                  🧝‍♀️
                </div>
                <div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "10px",
                      color: "var(--pixel-pink)",
                      marginBottom: "4px",
                    }}
                  >
                    {weddingData.bride.name}
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "7px", color: "#aaa" }}
                  >
                    White Mage · LV.MAX
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "4px",
                      marginTop: "4px",
                    }}
                  >
                    {["🌸", "✨", "💕", "🌟"].map((star, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: "12px",
                          animation: `sparkle ${1.5 + i * 0.3}s ease-in-out infinite ${i * 0.2}s`,
                        }}
                      >
                        {star}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div
                style={{
                  padding: "20px",
                  background: "rgba(255,105,180,0.03)",
                  minHeight: "140px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "16px",
                    marginBottom: "12px",
                    color: "var(--pixel-pink)",
                  }}
                  className="pixel-text"
                >
                  &ldquo;
                </div>
                <TypewriterText
                  text={weddingData.message.bride}
                  isVisible={visible}
                  color="#FFD7E8"
                />
                <div
                  style={{
                    fontSize: "16px",
                    textAlign: "right",
                    color: "var(--pixel-pink)",
                    marginTop: "12px",
                  }}
                  className="pixel-text"
                >
                  &rdquo;
                </div>
              </div>

              {/* Footer */}
              <div
                style={{
                  background: "rgba(255,105,180,0.1)",
                  borderTop: "2px solid rgba(255,105,180,0.3)",
                  padding: "10px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  className="pixel-text"
                  style={{ fontSize: "6px", color: "#888" }}
                >
                  AFFECTION: MAX 💕
                </span>
                <div
                  style={{
                    display: "flex",
                    gap: "2px",
                  }}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        color: "var(--pixel-pink)",
                        fontSize: "10px",
                      }}
                    >
                      ♥
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Groom card */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(50px)",
              transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
            }}
          >
            <div
              style={{
                background: "rgba(0, 5, 20, 0.95)",
                border: "3px solid var(--pixel-blue)",
                boxShadow:
                  "6px 6px 0 #000, 0 0 30px rgba(65,105,225,0.2), inset 0 0 30px rgba(65,105,225,0.05)",
                overflow: "hidden",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, rgba(65,105,225,0.3), rgba(0,50,150,0.3))",
                  borderBottom: "2px solid var(--pixel-blue)",
                  padding: "15px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    fontSize: "40px",
                    animation: "npc-idle 2.2s ease-in-out infinite 0.3s",
                  }}
                >
                  🧙‍♂️
                </div>
                <div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "10px",
                      color: "var(--pixel-blue)",
                      marginBottom: "4px",
                    }}
                  >
                    {weddingData.groom.name}
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "7px", color: "#aaa" }}
                  >
                    Knight · LV.MAX
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "4px",
                      marginTop: "4px",
                    }}
                  >
                    {["⚔️", "🛡️", "⭐", "🔥"].map((star, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: "12px",
                          animation: `sparkle ${1.5 + i * 0.3}s ease-in-out infinite ${i * 0.25}s`,
                        }}
                      >
                        {star}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div
                style={{
                  padding: "20px",
                  background: "rgba(65,105,225,0.03)",
                  minHeight: "140px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "16px",
                    marginBottom: "12px",
                    color: "var(--pixel-blue)",
                  }}
                  className="pixel-text"
                >
                  &ldquo;
                </div>
                <TypewriterText
                  text={weddingData.message.groom}
                  isVisible={visible}
                  color="#D0DFFF"
                />
                <div
                  style={{
                    fontSize: "16px",
                    textAlign: "right",
                    color: "var(--pixel-blue)",
                    marginTop: "12px",
                  }}
                  className="pixel-text"
                >
                  &rdquo;
                </div>
              </div>

              {/* Footer */}
              <div
                style={{
                  background: "rgba(65,105,225,0.1)",
                  borderTop: "2px solid rgba(65,105,225,0.3)",
                  padding: "10px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  className="pixel-text"
                  style={{ fontSize: "6px", color: "#888" }}
                >
                  LOYALTY: MAX 💙
                </span>
                <div
                  style={{
                    display: "flex",
                    gap: "2px",
                  }}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      style={{ color: "var(--pixel-blue)", fontSize: "10px" }}
                    >
                      ♦
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Combined heart at bottom */}
        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s ease 0.5s",
          }}
        >
          <div
            style={{
              fontSize: "32px",
              animation: "float 2s ease-in-out infinite",
              display: "inline-block",
            }}
          >
            💑
          </div>
          <div
            className="pixel-text"
            style={{
              fontSize: "8px",
              color: "var(--pixel-gold)",
              marginTop: "12px",
            }}
          >
            PARTY STATUS: COMPLETE ✅
          </div>
        </div>
      </div>
    </section>
  );
}
