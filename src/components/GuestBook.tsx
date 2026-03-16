"use client";

import { useState } from "react";
import { wishes as initialWishes } from "@/data/mockData";

interface Wish {
  id: number;
  name: string;
  message: string;
  timestamp: string;
  avatar: string;
  class: string;
}

const avatarOptions = [
  { emoji: "⚔️", label: "Warrior" },
  { emoji: "🧙", label: "Mage" },
  { emoji: "🛡️", label: "Paladin" },
  { emoji: "🌸", label: "Healer" },
  { emoji: "🏹", label: "Archer" },
  { emoji: "🔮", label: "Sorcerer" },
  { emoji: "🗡️", label: "Rogue" },
  { emoji: "👑", label: "King" },
  { emoji: "🦋", label: "Fairy" },
  { emoji: "🐉", label: "Dragon" },
];

export default function GuestBook() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("⚔️");
  const [selectedClass, setSelectedClass] = useState("Warrior");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Vui lòng nhập tên nhân vật!");
      return;
    }
    if (!message.trim()) {
      setError("Vui lòng nhập lời chúc!");
      return;
    }
    if (message.trim().length < 5) {
      setError("Lời chúc phải có ít nhất 5 ký tự!");
      return;
    }

    setIsSubmitting(true);

    // Simulate async submission
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newWish: Wish = {
      id: wishes.length + 1,
      name: name.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString().split("T")[0],
      avatar: selectedAvatar,
      class: selectedClass,
    };

    setWishes([newWish, ...wishes]);
    setName("");
    setMessage("");
    setSelectedAvatar("⚔️");
    setSelectedClass("Warrior");
    setIsSubmitting(false);
    setSubmitSuccess(true);

    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #0a1020 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div className="section-title">📜 GUEST BOOK: Sổ Lưu Bút</div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}
        >
          {/* Form */}
          <div>
            <div
              style={{
                background: "#0a0a1a",
                border: "3px solid var(--pixel-gold)",
                boxShadow: "4px 4px 0 #000",
                overflow: "hidden",
              }}
            >
              {/* Form header */}
              <div
                style={{
                  background: "linear-gradient(90deg, #1a0a2e, #2a0a4e)",
                  borderBottom: "3px solid var(--pixel-gold)",
                  padding: "12px 20px",
                }}
              >
                <div
                  className="pixel-text"
                  style={{ fontSize: "10px", color: "var(--pixel-gold)" }}
                >
                  ✍️ WRITE YOUR WISH
                </div>
                <div
                  className="pixel-text"
                  style={{
                    fontSize: "7px",
                    color: "#aaa",
                    marginTop: "4px",
                  }}
                >
                  Để lại lời chúc cho cô dâu & chú rể
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
                {/* Avatar selector */}
                <div style={{ marginBottom: "15px" }}>
                  <label
                    className="pixel-text"
                    style={{
                      fontSize: "8px",
                      color: "var(--pixel-gold)",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  >
                    CHỌN CLASS:
                  </label>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {avatarOptions.map((opt) => (
                      <button
                        key={opt.emoji}
                        type="button"
                        onClick={() => {
                          setSelectedAvatar(opt.emoji);
                          setSelectedClass(opt.label);
                        }}
                        title={opt.label}
                        style={{
                          fontSize: "20px",
                          padding: "5px",
                          background:
                            selectedAvatar === opt.emoji
                              ? "rgba(255,215,0,0.2)"
                              : "rgba(255,255,255,0.05)",
                          border:
                            selectedAvatar === opt.emoji
                              ? "2px solid var(--pixel-gold)"
                              : "2px solid #333",
                          cursor: "pointer",
                          transition: "border-color 0.15s",
                        }}
                        aria-label={opt.label}
                        aria-pressed={selectedAvatar === opt.emoji}
                      >
                        {opt.emoji}
                      </button>
                    ))}
                  </div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "6px",
                      color: "var(--pixel-gold)",
                      marginTop: "5px",
                    }}
                  >
                    CLASS: {selectedClass}
                  </div>
                </div>

                {/* Name input */}
                <div style={{ marginBottom: "12px" }}>
                  <label
                    className="pixel-text"
                    style={{
                      fontSize: "8px",
                      color: "var(--pixel-gold)",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    TÊN NHÂN VẬT:
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nhập tên của bạn..."
                    className="pixel-input"
                    maxLength={50}
                    required
                  />
                </div>

                {/* Message textarea */}
                <div style={{ marginBottom: "15px" }}>
                  <label
                    className="pixel-text"
                    style={{
                      fontSize: "8px",
                      color: "var(--pixel-gold)",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    LỜI CHÚC:
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Viết lời chúc mừng cho cô dâu & chú rể..."
                    className="pixel-textarea"
                    maxLength={300}
                    required
                  />
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "6px",
                      color: "#555",
                      textAlign: "right",
                      marginTop: "4px",
                    }}
                  >
                    {message.length}/300
                  </div>
                </div>

                {/* Error message */}
                {error && (
                  <div
                    style={{
                      background: "rgba(255,68,68,0.1)",
                      border: "2px solid var(--pixel-red)",
                      padding: "8px 12px",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      className="pixel-text"
                      style={{ fontSize: "7px", color: "var(--pixel-red)" }}
                    >
                      ⚠️ {error}
                    </div>
                  </div>
                )}

                {/* Success message */}
                {submitSuccess && (
                  <div
                    style={{
                      background: "rgba(0,255,127,0.1)",
                      border: "2px solid var(--pixel-green)",
                      padding: "8px 12px",
                      marginBottom: "12px",
                      animation: "blink 0.5s step-end 3",
                    }}
                  >
                    <div
                      className="pixel-text"
                      style={{ fontSize: "7px", color: "var(--pixel-green)" }}
                    >
                      ✅ Lời chúc đã được lưu! +100 EXP
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className="pixel-btn pixel-btn-green"
                  style={{
                    width: "100%",
                    fontSize: "9px",
                    padding: "12px",
                    opacity: isSubmitting ? 0.7 : 1,
                    cursor: isSubmitting ? "wait" : "pointer",
                  }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "⏳ SAVING..." : "💾 SAVE WISH"}
                </button>
              </form>
            </div>
          </div>

          {/* Wishes list */}
          <div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                maxHeight: "600px",
                overflowY: "auto",
                paddingRight: "5px",
              }}
            >
              {wishes.map((wish, index) => (
                <div
                  key={wish.id}
                  style={{
                    background: "rgba(10,5,30,0.95)",
                    border: "2px solid #333",
                    borderLeft: "4px solid var(--pixel-gold)",
                    padding: "15px",
                    boxShadow: "3px 3px 0 #000",
                    opacity: index === 0 && submitSuccess ? 1 : 0.95,
                    transform:
                      index === 0 && submitSuccess
                        ? "translateX(0)"
                        : undefined,
                    transition:
                      index === 0
                        ? "opacity 0.4s ease, transform 0.4s ease"
                        : undefined,
                  }}
                >
                  {/* Wish header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "24px",
                          animation: "npc-idle 3s ease-in-out infinite",
                        }}
                      >
                        {wish.avatar}
                      </div>
                      <div>
                        <div
                          className="pixel-text"
                          style={{
                            fontSize: "9px",
                            color: "var(--pixel-gold)",
                          }}
                        >
                          {wish.name}
                        </div>
                        <div
                          className="pixel-text"
                          style={{ fontSize: "6px", color: "#888" }}
                        >
                          CLASS: {wish.class}
                        </div>
                      </div>
                    </div>
                    <div
                      className="pixel-text"
                      style={{ fontSize: "6px", color: "#666" }}
                    >
                      {wish.timestamp}
                    </div>
                  </div>

                  {/* Message */}
                  <div
                    style={{
                      background: "rgba(255,215,0,0.03)",
                      border: "1px solid #222",
                      padding: "10px",
                    }}
                  >
                    <div
                      className="pixel-text"
                      style={{
                        fontSize: "7px",
                        color: "var(--pixel-cream)",
                        lineHeight: "2.2",
                      }}
                    >
                      {wish.message}
                    </div>
                  </div>

                  {/* XP reward */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: "8px",
                    }}
                  >
                    <span
                      className="pixel-text"
                      style={{ fontSize: "6px", color: "var(--pixel-green)" }}
                    >
                      +{100 * (wish.id % 5 + 1)} EXP
                    </span>
                  </div>
                </div>
              ))}

              {wishes.length === 0 && (
                <div
                  className="pixel-text"
                  style={{
                    textAlign: "center",
                    color: "#555",
                    fontSize: "8px",
                    padding: "40px",
                  }}
                >
                  Chưa có lời chúc nào...
                  <br />
                  Hãy là người đầu tiên! 🎉
                </div>
              )}
            </div>

            {/* Total count */}
            <div
              className="pixel-text"
              style={{
                textAlign: "center",
                fontSize: "8px",
                color: "var(--pixel-gold)",
                marginTop: "15px",
                padding: "10px",
                border: "1px solid #333",
              }}
            >
              📜 {wishes.length} WISHES RECEIVED
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
