"use client";

import { useState, useEffect } from "react";

interface QuestTaskBannerProps {
  guestName?: string;
}

export default function QuestTaskBanner({ guestName }: QuestTaskBannerProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  return (
    <section
      style={{
        padding: "40px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #1a0a2e 50%, #0D0D1A 100%)",
        zIndex: 2,
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.6s ease",
        }}
      >
        {guestName ? (
          /* === QUEST POPUP for specific guest === */
          <div
            style={{
              background: "#0a0a1a",
              border: "4px solid var(--pixel-gold)",
              boxShadow:
                "6px 6px 0 #000, 0 0 30px rgba(255,215,0,0.3), inset 0 0 20px rgba(255,215,0,0.05)",
              padding: "0",
              position: "relative",
            }}
          >
            {/* Quest header */}
            <div
              style={{
                background:
                  "linear-gradient(90deg, var(--pixel-purple), #3d0a6e)",
                borderBottom: "3px solid var(--pixel-gold)",
                padding: "10px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                className="pixel-text"
                style={{
                  color: "var(--pixel-gold)",
                  fontSize: "10px",
                  animation: "blink 1.5s step-end infinite",
                }}
              >
                ⚡ [ NEW QUEST RECEIVED! ]
              </div>
              <button
                onClick={() => setDismissed(true)}
                style={{
                  background: "none",
                  border: "2px solid #555",
                  color: "#888",
                  cursor: "pointer",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "8px",
                  padding: "3px 8px",
                }}
              >
                ✕
              </button>
            </div>

            {/* Quest body */}
            <div style={{ padding: "20px" }}>
              {/* Quest icon + title */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "15px",
                }}
              >
                <div
                  style={{
                    fontSize: "40px",
                    animation: "sparkle 2s ease-in-out infinite",
                  }}
                >
                  📜
                </div>
                <div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "11px",
                      color: "var(--pixel-gold)",
                      marginBottom: "5px",
                    }}
                  >
                    QUEST: Tham Dự Lễ Cưới
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "7px", color: "#aaa" }}
                  >
                    DIFFICULTY: ★★★★★ LEGENDARY
                  </div>
                </div>
              </div>

              {/* Quest description */}
              <div
                style={{
                  background: "rgba(255,215,0,0.05)",
                  border: "2px solid #333",
                  padding: "15px",
                  marginBottom: "15px",
                }}
              >
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "9px",
                    color: "var(--pixel-cyan)",
                    marginBottom: "10px",
                  }}
                >
                  Nhiệm vụ:
                </div>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "8px",
                    color: "var(--pixel-cream)",
                    lineHeight: "2",
                  }}
                >
                  <span
                    style={{
                      color: "var(--pixel-gold)",
                      textShadow: "0 0 10px rgba(255,215,0,0.5)",
                    }}
                  >
                    [{guestName}]
                  </span>{" "}
                  hãy đến tham dự lễ cưới của{" "}
                  <span style={{ color: "var(--pixel-pink)" }}>Hạnh</span> &{" "}
                  <span style={{ color: "var(--pixel-blue)" }}>Minh</span>
                  <br />
                  vào ngày{" "}
                  <span style={{ color: "var(--pixel-gold)" }}>
                    15/06/2025
                  </span>{" "}
                  lúc{" "}
                  <span style={{ color: "var(--pixel-gold)" }}>11:00 SA</span>
                </div>
              </div>

              {/* Rewards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "10px",
                  marginBottom: "15px",
                }}
              >
                <div
                  style={{
                    background: "rgba(0,255,127,0.05)",
                    border: "2px solid var(--pixel-green)",
                    padding: "10px",
                  }}
                >
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "7px",
                      color: "var(--pixel-green)",
                      marginBottom: "5px",
                    }}
                  >
                    🏆 PHẦN THƯỞNG:
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "6px", color: "#ccc" }}
                  >
                    • Kỷ niệm đáng nhớ
                    <br />• Buffet thịnh soạn
                    <br />• Tình cảm thắt chặt
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,215,0,0.05)",
                    border: "2px solid var(--pixel-gold)",
                    padding: "10px",
                  }}
                >
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "7px",
                      color: "var(--pixel-gold)",
                      marginBottom: "5px",
                    }}
                  >
                    ⭐ BONUS:
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "6px", color: "#ccc" }}
                  >
                    EXP: +9999
                    <br />
                    Gold: Vô giá
                    <br />
                    Happiness: MAX
                  </div>
                </div>
              </div>

              {/* Accept button */}
              <div style={{ textAlign: "center" }}>
                <button
                  onClick={() => setDismissed(true)}
                  className="pixel-btn pixel-btn-green"
                  style={{ fontSize: "9px" }}
                >
                  ✅ ACCEPT QUEST
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* === Default welcome message === */
          <div
            className="dialog-box"
            style={{ textAlign: "center", padding: "25px" }}
          >
            <div
              style={{
                fontSize: "30px",
                marginBottom: "15px",
                animation: "float 3s ease-in-out infinite",
              }}
            >
              📜
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "10px",
                color: "var(--pixel-gold)",
                marginBottom: "12px",
              }}
            >
              [ WELCOME, TRAVELER! ]
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "8px",
                color: "var(--pixel-cream)",
                lineHeight: "2.2",
                marginBottom: "15px",
              }}
            >
              Bạn đã nhận được lời mời đặc biệt
              <br />
              tham dự Đại Lễ Kết Hôn của
              <br />
              <span style={{ color: "var(--pixel-pink)" }}>
                Lê Thị Hạnh
              </span>{" "}
              &{" "}
              <span style={{ color: "var(--pixel-blue)" }}>
                Nguyễn Văn Minh
              </span>
            </div>
            <div
              className="pixel-text"
              style={{ fontSize: "7px", color: "#aaa" }}
            >
              💡 TIP: Thêm ?guest=TênBạn vào URL để nhận quest cá nhân!
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
