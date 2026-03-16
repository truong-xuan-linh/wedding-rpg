"use client";

export default function LamourAd() {
  const socialLinks = [
    {
      icon: "🌐",
      label: "Website",
      href: "https://www.lamour.com.vn",
      color: "var(--pixel-gold)",
    },
    {
      icon: "📱",
      label: "TikTok",
      href: "https://www.tiktok.com/@lamourlink",
      color: "#69C9D0",
    },
    {
      icon: "📸",
      label: "Instagram",
      href: "https://www.instagram.com/lamourlink/",
      color: "#E1306C",
    },
    {
      icon: "👥",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=",
      color: "#1877F2",
    },
  ];

  return (
    <section
      style={{
        padding: "60px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #1a0a2e 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        {/* Pixel divider */}
        <div className="pixel-divider" style={{ marginBottom: "40px" }} />

        <div
          style={{
            background: "rgba(10, 0, 25, 0.95)",
            border: "3px solid var(--pixel-purple)",
            boxShadow:
              "6px 6px 0 #000, 0 0 30px rgba(107,33,168,0.3), inset 0 0 30px rgba(107,33,168,0.05)",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(107,33,168,0.5), rgba(65,105,225,0.3))",
              borderBottom: "3px solid var(--pixel-purple)",
              padding: "15px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div
              className="pixel-text"
              style={{ fontSize: "7px", color: "#888" }}
            >
              ▶ POWERED BY
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "7px",
                color: "#555",
                animation: "blink 3s step-end infinite",
              }}
            >
              [ ADVERTISEMENT ]
            </div>
          </div>

          {/* Main content */}
          <div style={{ padding: "30px", textAlign: "center" }}>
            {/* Logo */}
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "15px 30px",
                  border: "3px solid var(--pixel-purple)",
                  boxShadow: "4px 4px 0 #000, 0 0 20px rgba(107,33,168,0.4)",
                  background: "rgba(107,33,168,0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Shine effect */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "50%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                    animation: "shine 3s ease-in-out infinite",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "clamp(18px, 4vw, 28px)",
                    color: "var(--pixel-purple)",
                    textShadow:
                      "0 0 20px rgba(107,33,168,0.8), 0 0 40px rgba(107,33,168,0.4), 3px 3px 0 #000",
                    letterSpacing: "4px",
                  }}
                >
                  l&apos;amour
                </div>
              </div>
            </div>

            {/* Tagline */}
            <div
              className="pixel-text"
              style={{
                fontSize: "clamp(9px, 2vw, 12px)",
                color: "var(--pixel-cream)",
                marginBottom: "8px",
                textShadow: "2px 2px 0 #000",
              }}
            >
              Thiệp cưới độc đáo, sáng tạo & hiện đại
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "8px",
                color: "#888",
                marginBottom: "25px",
              }}
            >
              Biến đám cưới của bạn thành câu chuyện không thể quên
            </div>

            {/* Feature badges */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "25px",
              }}
            >
              {[
                { icon: "🎨", text: "Thiết kế độc đáo" },
                { icon: "💻", text: "Thiệp điện tử" },
                { icon: "🎮", text: "Chủ đề đa dạng" },
                { icon: "📱", text: "Mobile friendly" },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  style={{
                    background: "rgba(107,33,168,0.15)",
                    border: "1px solid rgba(107,33,168,0.5)",
                    padding: "8px 12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span style={{ fontSize: "14px" }}>{icon}</span>
                  <span
                    className="pixel-text"
                    style={{ fontSize: "6px", color: "#ccc" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "20px",
              }}
            >
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "5px",
                    padding: "10px 15px",
                    background: "rgba(255,255,255,0.03)",
                    border: `2px solid ${link.color}44`,
                    textDecoration: "none",
                    transition: "all 0.15s",
                    minWidth: "70px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${link.color}22`;
                    e.currentTarget.style.borderColor = link.color;
                    e.currentTarget.style.transform = "translate(-2px, -2px)";
                    e.currentTarget.style.boxShadow = `3px 3px 0 #000`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      "rgba(255,255,255,0.03)";
                    e.currentTarget.style.borderColor = `${link.color}44`;
                    e.currentTarget.style.transform = "translate(0, 0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <span style={{ fontSize: "20px" }}>{link.icon}</span>
                  <span
                    className="pixel-text"
                    style={{ fontSize: "6px", color: link.color }}
                  >
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://www.lamour.com.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn"
              style={{
                fontSize: "9px",
                padding: "12px 25px",
                background: "var(--pixel-purple)",
                borderColor: "var(--pixel-purple)",
                color: "#fff",
              }}
            >
              🌐 KHÁM PHÁ NGAY
            </a>
          </div>

          {/* Footer */}
          <div
            style={{
              borderTop: "2px solid rgba(107,33,168,0.3)",
              padding: "10px 20px",
              background: "rgba(0,0,0,0.3)",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="pixel-text"
              style={{ fontSize: "6px", color: "#555" }}
            >
              Made with ♥ by l&apos;amour · Thiệp cưới sáng tạo
            </div>
          </div>
        </div>

        {/* Pixel divider */}
        <div className="pixel-divider" style={{ marginTop: "40px" }} />
      </div>
    </section>
  );
}
