"use client";

import { weddingData } from "@/data/mockData";

export default function WeddingInfo() {
  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #0a0a1e 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div className="section-title">🗺️ QUEST LOCATION & INFO</div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >
          {/* Venue card */}
          <div
            style={{
              background: "rgba(10,5,30,0.95)",
              border: "3px solid var(--pixel-gold)",
              boxShadow: "6px 6px 0 #000, 0 0 20px rgba(255,215,0,0.15)",
              overflow: "hidden",
              gridColumn: "1 / -1",
            }}
          >
            {/* Header */}
            <div
              style={{
                background:
                  "linear-gradient(90deg, rgba(107,33,168,0.5), rgba(65,105,225,0.3))",
                borderBottom: "3px solid var(--pixel-gold)",
                padding: "15px 20px",
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <div style={{ fontSize: "36px", animation: "float 3s ease-in-out infinite" }}>
                🏰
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
                  DIAMOND PALACE DUNGEON
                </div>
                <div
                  className="pixel-text"
                  style={{ fontSize: "7px", color: "#aaa" }}
                >
                  LOCATION TYPE: Wedding Venue · RANK: S
                </div>
              </div>
            </div>

            {/* Venue details */}
            <div
              style={{
                padding: "20px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "20px",
              }}
            >
              {/* Location info */}
              <div>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "8px",
                    color: "var(--pixel-cyan)",
                    marginBottom: "12px",
                    borderBottom: "1px solid #333",
                    paddingBottom: "8px",
                  }}
                >
                  📍 LOCATION DATA:
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {[
                    { label: "Tên địa điểm:", value: weddingData.venue.fullName },
                    { label: "Địa chỉ:", value: weddingData.venue.address },
                    { label: "Ngày tổ chức:", value: weddingData.venue.date },
                    { label: "Giờ bắt đầu:", value: weddingData.venue.time },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div
                        className="pixel-text"
                        style={{ fontSize: "7px", color: "#888", marginBottom: "3px" }}
                      >
                        {label}
                      </div>
                      <div
                        className="pixel-text"
                        style={{ fontSize: "8px", color: "var(--pixel-cream)" }}
                      >
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map button */}
                <a
                  href={weddingData.venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn"
                  style={{
                    display: "inline-block",
                    marginTop: "15px",
                    fontSize: "8px",
                    padding: "10px 15px",
                  }}
                >
                  🗺️ OPEN MAP
                </a>
              </div>

              {/* Guild rules / dress code */}
              <div>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "8px",
                    color: "var(--pixel-gold)",
                    marginBottom: "12px",
                    borderBottom: "1px solid #333",
                    paddingBottom: "8px",
                  }}
                >
                  📋 GUILD RULES:
                </div>

                <div
                  style={{
                    background: "rgba(255,215,0,0.05)",
                    border: "2px solid #333",
                    padding: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "7px",
                      color: "#aaa",
                      marginBottom: "6px",
                    }}
                  >
                    DRESS CODE:
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "9px", color: "var(--pixel-green)" }}
                  >
                    ✅ {weddingData.dressCode}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {[
                    "🚫 Trang phục không lịch sự",
                    "🚫 Mặc đồ trắng (dành cho cô dâu)",
                    "✅ Vest / Áo dài / Đầm dạ hội",
                    "✅ Trang phục màu sắc lịch sự",
                    "✅ Phụ kiện trang trọng",
                  ].map((rule) => (
                    <div
                      key={rule}
                      className="pixel-text"
                      style={{
                        fontSize: "7px",
                        color: rule.startsWith("🚫")
                          ? "var(--pixel-red)"
                          : "var(--pixel-green)",
                        lineHeight: "1.8",
                      }}
                    >
                      {rule}
                    </div>
                  ))}
                </div>
              </div>

              {/* RSVP */}
              <div>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "8px",
                    color: "var(--pixel-pink)",
                    marginBottom: "12px",
                    borderBottom: "1px solid #333",
                    paddingBottom: "8px",
                  }}
                >
                  📞 RSVP INFO:
                </div>
                <div
                  style={{
                    background: "rgba(255,105,180,0.05)",
                    border: "2px solid rgba(255,105,180,0.3)",
                    padding: "15px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{ fontSize: "28px", marginBottom: "10px" }}
                  >
                    📱
                  </div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "7px",
                      color: "#aaa",
                      marginBottom: "8px",
                    }}
                  >
                    Xác nhận tham dự trước:
                  </div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "10px",
                      color: "var(--pixel-gold)",
                      marginBottom: "8px",
                    }}
                  >
                    {weddingData.rsvp.deadline}
                  </div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "7px",
                      color: "#aaa",
                      marginBottom: "8px",
                    }}
                  >
                    Liên hệ:
                  </div>
                  <div
                    className="pixel-text"
                    style={{ fontSize: "11px", color: "var(--pixel-cyan)" }}
                  >
                    {weddingData.rsvp.phone}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pixel map illustration */}
          <div
            style={{
              gridColumn: "1 / -1",
              background: "rgba(0,20,0,0.5)",
              border: "3px solid var(--pixel-green)",
              boxShadow: "4px 4px 0 #000",
              padding: "20px",
              fontFamily: "monospace",
              fontSize: "11px",
              lineHeight: "1.6",
              color: "var(--pixel-green)",
              textAlign: "center",
              overflowX: "auto",
            }}
          >
            <div
              className="pixel-text"
              style={{
                fontSize: "8px",
                color: "var(--pixel-gold)",
                marginBottom: "12px",
              }}
            >
              🗺️ PIXEL MAP - KHU VỰC DIAMOND PALACE
            </div>
            <pre
              style={{
                fontFamily: "monospace",
                fontSize: "10px",
                color: "var(--pixel-green)",
                display: "inline-block",
                textAlign: "left",
              }}
            >
              {`╔═══════════════════════════════╗
║   🌳  Đường Nguyễn Huệ  🌳   ║
╠═══════════════════════════════╣
║         ┌─────────────┐       ║
║  🏪 ◄──│  💎 DIAMOND │──► 🏪 ║
║         │   PALACE    │       ║
║         │  🎊 HERE 🎊 │       ║
║         └─────────────┘       ║
║   🚗 Bãi đỗ xe 🚗 🚗 🚗      ║
╚═══════════════════════════════╝`}
            </pre>
            <div
              style={{ marginTop: "12px", display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}
            >
              {[
                { icon: "🏰", label: "Diamond Palace" },
                { icon: "🚗", label: "Bãi đỗ xe" },
                { icon: "🌳", label: "Cây xanh" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="pixel-text"
                  style={{ fontSize: "7px", color: "#aaa", display: "flex", gap: "5px", alignItems: "center" }}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
