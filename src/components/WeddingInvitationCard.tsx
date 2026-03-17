"use client";

import { useState } from "react";
import { weddingData } from "@/data/mockData";

type Phase = "sealed" | "opening" | "open" | "exiting";

export default function WeddingInvitationCard({
  guestName,
}: {
  guestName: string;
}) {
  const [phase, setPhase] = useState<Phase>("sealed");
  const [mounted, setMounted] = useState(true);

  function handleOpen() {
    if (phase !== "sealed") return;
    setPhase("opening");
    setTimeout(() => setPhase("open"), 1400);
  }

  function handleEnter() {
    setPhase("exiting");
    setTimeout(() => setMounted(false), 900);
  }

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "radial-gradient(ellipse at center, #0F0520 0%, #050210 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Press Start 2P', 'VT323Scaled', monospace",
        overflow: "hidden",
        padding: "20px",
        opacity: phase === "exiting" ? 0 : 1,
        transition: phase === "exiting" ? "opacity 0.9s ease" : "none",
      }}
    >
      {/* Ambient particles */}
      {["✦", "✧", "·", "✦", "✧", "·", "✦", "✧"].map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            color: "#FFD700",
            fontSize: `${6 + (i % 3) * 4}px`,
            left: `${8 + i * 11}%`,
            top: `${10 + (i % 5) * 18}%`,
            opacity: 0.15 + (i % 3) * 0.08,
            animation: `float ${2 + i * 0.5}s ease-in-out infinite ${i * 0.4}s`,
            pointerEvents: "none",
          }}
        >
          {p}
        </div>
      ))}

      {/* === SEALED / OPENING: Envelope === */}
      {(phase === "sealed" || phase === "opening") && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            animation: phase === "opening" ? "shake 0.35s ease" : undefined,
          }}
        >
          {/* To: label */}
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div
              style={{
                fontSize: "7px",
                color: "rgba(255,215,0,0.6)",
                marginBottom: "10px",
                letterSpacing: "2px",
              }}
            >
              ✉ KÍNH MỜI
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "#fff",
                letterSpacing: "1px",
                textShadow: "0 0 20px rgba(255,215,0,0.4)",
              }}
            >
              {guestName}
            </div>
          </div>

          {/* Envelope */}
          <div
            onClick={handleOpen}
            style={{
              position: "relative",
              width: "min(340px, 88vw)",
              cursor: phase === "sealed" ? "pointer" : "default",
              userSelect: "none",
            }}
          >
            {/* Envelope body */}
            <div
              style={{
                width: "100%",
                height: "210px",
                background: "linear-gradient(160deg, #1C0E38, #100720)",
                border: "3px solid #FFD700",
                boxShadow:
                  "6px 6px 0 #000, 0 0 50px rgba(255,215,0,0.1), inset 0 0 40px rgba(107,33,168,0.15)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Bottom fold shadow */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "105px",
                  background: "rgba(0,0,0,0.25)",
                  clipPath: "polygon(0% 100%, 50% 0%, 100% 100%)",
                }}
              />
              {/* Bottom fold border line */}
              <div
                style={{
                  position: "absolute",
                  bottom: "105px",
                  left: 0,
                  right: 0,
                  height: "1px",
                  background: "rgba(255,215,0,0.2)",
                }}
              />

              {/* Wax seal */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 38% 38%, #C0392B, #7B0000)",
                  border: "3px solid #FFD700",
                  boxShadow: "0 0 24px rgba(192,57,43,0.5), 3px 3px 0 #000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  zIndex: 3,
                }}
              >
                💍
              </div>
            </div>

            {/* Flap (top triangle — folds back on open) */}
            <div
              style={{
                position: "absolute",
                top: "-3px",
                left: "-3px",
                width: "calc(100% + 6px)",
                height: "130px",
                background: "linear-gradient(170deg, #24104A, #160B32)",
                border: "3px solid #FFD700",
                borderBottom: "none",
                clipPath: "polygon(0% 0%, 100% 0%, 50% 86%)",
                zIndex: 4,
                transformOrigin: "top center",
                transform:
                  phase === "opening"
                    ? "perspective(700px) rotateX(-110deg)"
                    : "perspective(700px) rotateX(0deg)",
                transition: "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.3s",
                backfaceVisibility: "hidden",
              }}
            />
          </div>

          {/* Prompt */}
          <div
            style={{
              marginTop: "22px",
              fontSize: "8px",
              color: phase === "sealed" ? "#FFD700" : "#666",
              textAlign: "center",
              animation: phase === "sealed" ? "blink 1.2s step-end infinite" : undefined,
            }}
          >
            {phase === "sealed" ? "▼  Nhấn để mở thiệp  ▼" : "✨  Đang mở thiệp..."}
          </div>
        </div>
      )}

      {/* === OPEN: Invitation card === */}
      {phase === "open" && (
        <div
          style={{
            animation: "fadeInUp 0.7s ease forwards",
            width: "min(460px, 92vw)",
            maxHeight: "88vh",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(180deg, #100425 0%, #180A35 50%, #100425 100%)",
              border: "3px solid #FFD700",
              boxShadow:
                "8px 8px 0 #000, 0 0 60px rgba(255,215,0,0.2), inset 0 0 40px rgba(107,33,168,0.12)",
              padding: "32px 24px",
              textAlign: "center",
              position: "relative",
            }}
          >
            {/* Corner decorations */}
            {[
              { top: "10px", left: "10px" },
              { top: "10px", right: "10px" },
              { bottom: "10px", left: "10px" },
              { bottom: "10px", right: "10px" },
            ].map((pos, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  ...pos,
                  color: "#FFD700",
                  fontSize: "12px",
                  lineHeight: 1,
                }}
              >
                ✦
              </div>
            ))}

            <div
              style={{
                fontSize: "6px",
                color: "rgba(255,215,0,0.55)",
                letterSpacing: "2px",
                marginBottom: "20px",
              }}
            >
              ══ WEDDING INVITATION ══
            </div>

            <div
              style={{
                fontSize: "7px",
                color: "#FFF8DC",
                marginBottom: "20px",
                lineHeight: "2.2",
              }}
            >
              Kính mời:{" "}
              <span style={{ color: "#FFD700" }}>{guestName}</span>
            </div>

            <div
              style={{
                fontSize: "30px",
                animation: "float 2s ease-in-out infinite",
                display: "inline-block",
                marginBottom: "18px",
              }}
            >
              💍
            </div>

            <div style={{ fontSize: "10px", color: "#FF85C2", marginBottom: "6px" }}>
              {weddingData.bride.name}
            </div>
            <div style={{ fontSize: "9px", color: "#FFD700", marginBottom: "6px" }}>
              &amp;
            </div>
            <div style={{ fontSize: "10px", color: "#7EB3FF", marginBottom: "24px" }}>
              {weddingData.groom.name}
            </div>

            <div
              style={{
                color: "rgba(255,215,0,0.3)",
                fontSize: "7px",
                marginBottom: "20px",
              }}
            >
              ──────────────────────
            </div>

            <div
              style={{
                fontSize: "7px",
                color: "#FFF8DC",
                lineHeight: "2.6",
                marginBottom: "24px",
              }}
            >
              Trân trọng kính mời
              <br />
              <span style={{ color: "#FFD700" }}>{guestName}</span>
              <br />
              tham dự Lễ Thành Hôn của chúng tôi
            </div>

            <div
              style={{
                background: "rgba(255,215,0,0.06)",
                border: "2px solid rgba(255,215,0,0.3)",
                padding: "16px 14px",
                marginBottom: "26px",
                lineHeight: "2.4",
              }}
            >
              <div style={{ fontSize: "8px", color: "#FFD700" }}>
                📅 {weddingData.venue.date}
              </div>
              <div style={{ fontSize: "7px", color: "#FFF8DC", marginTop: "6px" }}>
                ⏰ {weddingData.venue.time}
              </div>
              <div style={{ fontSize: "7px", color: "#FFF8DC", marginTop: "6px" }}>
                📍 {weddingData.venue.fullName}
              </div>
              <div style={{ fontSize: "6px", color: "#888", marginTop: "6px" }}>
                {weddingData.venue.address}
              </div>
            </div>

            <button
              onClick={handleEnter}
              className="pixel-btn"
              style={{
                width: "100%",
                fontSize: "8px",
                padding: "14px 20px",
                cursor: "pointer",
                letterSpacing: "1px",
              }}
            >
              ✨ Bước vào Lễ Cưới ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
