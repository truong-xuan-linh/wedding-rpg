"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "40px 20px",
        background: "#050510",
        borderTop: "3px solid var(--pixel-gold)",
        position: "relative",
        zIndex: 2,
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        {/* Game credits header */}
        <div
          className="pixel-text pixel-glow"
          style={{
            fontSize: "clamp(12px, 2.5vw, 18px)",
            color: "var(--pixel-gold)",
            marginBottom: "20px",
            letterSpacing: "3px",
          }}
        >
          ═══ GAME CREDITS ═══
        </div>

        {/* Pixel divider */}
        <div
          style={{
            height: "3px",
            background:
              "repeating-linear-gradient(90deg, var(--pixel-gold) 0px, var(--pixel-gold) 8px, transparent 8px, transparent 16px)",
            marginBottom: "25px",
          }}
          aria-hidden="true"
        />

        {/* Credits list */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginBottom: "25px",
          }}
        >
          {[
            { role: "BRIDE (White Mage)", name: "Lê Thị Hạnh" },
            { role: "GROOM (Knight)", name: "Nguyễn Văn Minh" },
            { role: "STORY DESIGN", name: "Tình Yêu & Số Phận" },
            { role: "GAME ENGINE", name: "Next.js 15 + React 19" },
            { role: "PIXEL ART", name: "CSS Wizardry" },
            { role: "MUSIC", name: "BGM: Love Theme" },
            { role: "PUBLISHED BY", name: "l'amour Wedding Cards" },
          ].map(({ role, name }) => (
            <div
              key={role}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "4px 0",
                borderBottom: "1px dotted #333",
              }}
            >
              <span
                className="pixel-text"
                style={{ fontSize: "7px", color: "#888" }}
              >
                {role}
              </span>
              <span
                className="pixel-text"
                style={{ fontSize: "7px", color: "var(--pixel-gold)" }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Pixel divider */}
        <div
          style={{
            height: "3px",
            background:
              "repeating-linear-gradient(90deg, var(--pixel-gold) 0px, var(--pixel-gold) 8px, transparent 8px, transparent 16px)",
            marginBottom: "20px",
          }}
          aria-hidden="true"
        />

        {/* Hearts row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "15px",
          }}
          aria-hidden="true"
        >
          {["❤️", "💛", "💚", "💙", "💜", "🖤", "🤍"].map((heart, i) => (
            <span
              key={i}
              style={{
                fontSize: "16px",
                animation: `float ${1.5 + i * 0.2}s ease-in-out infinite ${i * 0.15}s`,
              }}
            >
              {heart}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div
          className="pixel-text"
          style={{
            fontSize: "7px",
            color: "#555",
            marginBottom: "10px",
          }}
        >
          © {year} Hạnh & Minh · All Rights Reserved
        </div>

        <div
          className="pixel-text"
          style={{ fontSize: "6px", color: "#444" }}
        >
          LEVEL UP: ETERNAL QUEST · v1.0.0
          <br />
          <span style={{ color: "#333" }}>
            Built with ❤️ by l&apos;amour
          </span>
        </div>

        {/* Blinking cursor at end */}
        <div
          style={{
            marginTop: "15px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <span
            className="pixel-text"
            style={{ fontSize: "8px", color: "#333" }}
          >
            THE END
          </span>
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "14px",
              background: "var(--pixel-gold)",
              animation: "blink 1s step-end infinite",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  );
}
