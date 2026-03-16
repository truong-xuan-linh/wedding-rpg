"use client";

import { useState, useEffect, useRef } from "react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/sound/sound.mp3");
    audio.loop = true;
    audio.volume = volume;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Attempt autoplay after first user interaction anywhere on page
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        setHasInteracted(true);
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Autoplay blocked
          });
      }
    };

    document.addEventListener("click", handleFirstInteraction, { once: true });
    document.addEventListener("keydown", handleFirstInteraction, { once: true });
    document.addEventListener("touchstart", handleFirstInteraction, {
      once: true,
    });

    return () => {
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, [hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {});
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 500,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "8px",
      }}
    >
      {/* Volume slider popup */}
      {showVolume && (
        <div
          className="pixel-card"
          style={{
            padding: "10px 15px",
            fontSize: "8px",
            color: "var(--pixel-gold)",
          }}
        >
          <div style={{ marginBottom: "8px", textAlign: "center" }}>VOL</div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            style={{
              width: "80px",
              accentColor: "var(--pixel-gold)",
              cursor: "pointer",
            }}
          />
        </div>
      )}

      {/* Main player */}
      <div
        className="pixel-card"
        style={{
          padding: "10px 15px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          minWidth: "160px",
        }}
      >
        {/* Music note animation */}
        <div
          style={{
            fontSize: "16px",
            animation: isPlaying ? "float 1s ease-in-out infinite" : "none",
            color: isPlaying ? "var(--pixel-gold)" : "#555",
          }}
        >
          {isPlaying ? "🎵" : "🔇"}
        </div>

        <div style={{ flex: 1 }}>
          <div
            className="pixel-text"
            style={{
              fontSize: "6px",
              color: "var(--pixel-gold)",
              marginBottom: "4px",
            }}
          >
            ♪ BGM: Love Theme
          </div>
          <div
            className="pixel-text"
            style={{ fontSize: "5px", color: "#888" }}
          >
            {isPlaying ? "[ NOW PLAYING ]" : "[ PAUSED ]"}
          </div>

          {/* Mini equalizer bars */}
          {isPlaying && (
            <div
              style={{ display: "flex", gap: "2px", marginTop: "4px" }}
              aria-hidden="true"
            >
              {[1, 2, 3, 4, 5].map((bar) => (
                <div
                  key={bar}
                  style={{
                    width: "3px",
                    background: "var(--pixel-green)",
                    animation: `blink ${0.3 + bar * 0.1}s step-end infinite`,
                    height: `${6 + bar * 2}px`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <button
            onClick={togglePlay}
            className="pixel-btn"
            style={{
              padding: "6px 10px",
              fontSize: "10px",
              minWidth: "36px",
              textAlign: "center",
            }}
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button
            onClick={() => setShowVolume(!showVolume)}
            style={{
              background: "none",
              border: "1px solid #555",
              color: "#888",
              cursor: "pointer",
              fontSize: "10px",
              padding: "3px 6px",
            }}
            aria-label="Volume control"
          >
            🔊
          </button>
        </div>
      </div>
    </div>
  );
}
