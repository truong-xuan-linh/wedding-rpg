"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { weddingData } from "@/data/mockData";

export default function PhotoAlbum() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsClosing(true);
    setTimeout(() => {
      setLightboxIndex(null);
      setIsClosing(false);
      document.body.style.overflow = "";
    }, 200);
  };

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % weddingData.photos.length);
  }, [lightboxIndex]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + weddingData.photos.length) %
        weddingData.photos.length
    );
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  const rpgCaptions = [
    "Chapter 1: The Beginning",
    "Side Quest: Found Together",
    "Hidden Area: Peaceful Moment",
    "Bonus Stage: Joy Overflowing",
    "Secret Level: Just Us Two",
    "Epic Moment: Forever",
    "Rare Scene: Laughter & Love",
    "Golden Memory: Golden Hour",
    "Crystal Memory: Clear Skies",
    "Diamond Scene: Precious",
    "Legendary Shot: Unforgettable",
    "Mythic Frame: Timeless",
    "Rainbow Bridge: Hope Ahead",
    "Sacred Grove: Nature's Witness",
    "Sky Castle: Dreams Come True",
    "Deep Dungeon: Braved Together",
    "Final Map: Almost There",
    "Boss Room: Facing All Together",
    "Victory Hall: We Won",
    "Credits Roll: The Story Begins",
  ];

  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #0a0a20 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="section-title">📸 GALLERY: Ký Ức Chụp Lại</div>

        {/* Stats bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "PHOTOS", value: weddingData.photos.length },
            { label: "MEMORIES", value: "∞" },
            { label: "LOVE", value: "MAX" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="pixel-text"
              style={{
                fontSize: "8px",
                color: "var(--pixel-gold)",
                textAlign: "center",
              }}
            >
              <div style={{ color: "#aaa", marginBottom: "4px" }}>{label}</div>
              <div style={{ fontSize: "14px" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Photo grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "12px",
          }}
        >
          {weddingData.photos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              style={{
                cursor: "pointer",
                position: "relative",
                aspectRatio: "4/3",
                border: "3px solid var(--pixel-gold)",
                boxShadow: "4px 4px 0 #000",
                overflow: "hidden",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translate(-3px, -3px) scale(1.02)";
                e.currentTarget.style.boxShadow = "7px 7px 0 #000, 0 0 15px rgba(255,215,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translate(0, 0) scale(1)";
                e.currentTarget.style.boxShadow = "4px 4px 0 #000";
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Overlay on hover */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "8px",
                  opacity: 0,
                  transition: "opacity 0.2s",
                }}
                className="photo-overlay"
              >
                <div
                  className="pixel-text"
                  style={{ fontSize: "6px", color: "var(--pixel-gold)" }}
                >
                  {rpgCaptions[index]}
                </div>
                <div
                  className="pixel-text"
                  style={{ fontSize: "5px", color: "#aaa" }}
                >
                  PHOTO #{String(index + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Photo number badge */}
              <div
                style={{
                  position: "absolute",
                  top: "5px",
                  left: "5px",
                  background: "rgba(0,0,0,0.7)",
                  border: "1px solid var(--pixel-gold)",
                  padding: "2px 5px",
                }}
              >
                <span
                  className="pixel-text"
                  style={{ fontSize: "6px", color: "var(--pixel-gold)" }}
                >
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* View icon */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "24px",
                  opacity: 0,
                  transition: "opacity 0.2s",
                }}
                className="photo-zoom-icon"
                aria-hidden="true"
              >
                🔍
              </div>
            </div>
          ))}
        </div>

        <style>{`
          div:hover > .photo-overlay { opacity: 1 !important; }
          div:hover > .photo-zoom-icon { opacity: 1 !important; }
        `}</style>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="modal-overlay"
          onClick={closeLightbox}
          style={{
            opacity: isClosing ? 0 : 1,
            transition: "opacity 0.2s",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "90vw",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "15px",
            }}
          >
            {/* Top bar */}
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 5px",
              }}
            >
              <div
                className="pixel-text"
                style={{ fontSize: "9px", color: "var(--pixel-gold)" }}
              >
                {rpgCaptions[lightboxIndex]}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <span
                  className="pixel-text"
                  style={{ fontSize: "8px", color: "#aaa" }}
                >
                  {lightboxIndex + 1} / {weddingData.photos.length}
                </span>
                <button
                  onClick={closeLightbox}
                  className="pixel-btn pixel-btn-red"
                  style={{ padding: "5px 10px", fontSize: "10px" }}
                  aria-label="Close lightbox"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Image */}
            <div
              style={{
                position: "relative",
                border: "4px solid var(--pixel-gold)",
                boxShadow: "6px 6px 0 #000, 0 0 30px rgba(255,215,0,0.3)",
                maxWidth: "80vw",
                maxHeight: "70vh",
                overflow: "hidden",
              }}
            >
              <Image
                src={weddingData.photos[lightboxIndex].src}
                alt={weddingData.photos[lightboxIndex].alt}
                width={800}
                height={600}
                style={{
                  objectFit: "contain",
                  maxWidth: "80vw",
                  maxHeight: "70vh",
                  display: "block",
                }}
              />
            </div>

            {/* Navigation */}
            <div
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
              }}
            >
              <button
                onClick={goPrev}
                className="pixel-btn"
                style={{ padding: "10px 20px", fontSize: "12px" }}
                aria-label="Previous photo"
              >
                ◀ PREV
              </button>

              <div className="pixel-text" style={{ fontSize: "7px", color: "#888" }}>
                PHOTO #{String(lightboxIndex + 1).padStart(2, "0")}
              </div>

              <button
                onClick={goNext}
                className="pixel-btn"
                style={{ padding: "10px 20px", fontSize: "12px" }}
                aria-label="Next photo"
              >
                NEXT ▶
              </button>
            </div>

            {/* Thumbnail strip */}
            <div
              style={{
                display: "flex",
                gap: "6px",
                overflowX: "auto",
                padding: "5px",
                maxWidth: "80vw",
              }}
            >
              {weddingData.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => setLightboxIndex(idx)}
                  style={{
                    width: "50px",
                    height: "40px",
                    position: "relative",
                    flexShrink: 0,
                    border: idx === lightboxIndex
                      ? "2px solid var(--pixel-gold)"
                      : "2px solid #333",
                    cursor: "pointer",
                    opacity: idx === lightboxIndex ? 1 : 0.5,
                    transition: "opacity 0.15s, border-color 0.15s",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="50px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
