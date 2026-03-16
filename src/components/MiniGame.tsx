"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type GameState = "idle" | "playing" | "gameover";

interface Flower {
  id: number;
  x: number;
  y: number;
  emoji: string;
  speed: number;
  caught?: boolean;
}

const GAME_WIDTH = 480;
const GAME_HEIGHT = 400;
const BASKET_WIDTH = 70;
const BASKET_HEIGHT = 30;
const BASKET_Y = GAME_HEIGHT - 50;
const FLOWER_SIZE = 30;
const GAME_DURATION = 30;
const FLOWERS_EMOJIS = ["🌸", "💐", "🌺", "🌹", "🌼", "💮", "🌷"];

export default function MiniGame() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [basketX, setBasketX] = useState(GAME_WIDTH / 2 - BASKET_WIDTH / 2);
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [highScore, setHighScore] = useState(0);
  const [missedFlowers, setMissedFlowers] = useState(0);
  const [caughtEffects, setCaughtEffects] = useState<{ id: number; x: number; y: number }[]>([]);

  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const flowerIdRef = useRef(0);
  const spawnTimerRef = useRef(0);
  const gameStateRef = useRef<GameState>("idle");
  const basketXRef = useRef(basketX);
  const flowersRef = useRef<Flower[]>([]);
  const scoreRef = useRef(0);
  const missedRef = useRef(0);
  const effectIdRef = useRef(0);

  // Keep refs in sync
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { basketXRef.current = basketX; }, [basketX]);

  const endGame = useCallback(() => {
    setGameState("gameover");
    gameStateRef.current = "gameover";
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setHighScore((prev) => Math.max(prev, scoreRef.current));
  }, []);

  // Game loop
  const gameLoop = useCallback(
    (timestamp: number) => {
      if (gameStateRef.current !== "playing") return;

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      // Spawn flowers
      spawnTimerRef.current += delta;
      const spawnInterval = Math.max(600, 1500 - scoreRef.current * 20);
      if (spawnTimerRef.current >= spawnInterval) {
        spawnTimerRef.current = 0;
        const newFlower: Flower = {
          id: flowerIdRef.current++,
          x: Math.random() * (GAME_WIDTH - FLOWER_SIZE),
          y: -FLOWER_SIZE,
          emoji: FLOWERS_EMOJIS[Math.floor(Math.random() * FLOWERS_EMOJIS.length)],
          speed: 1.5 + Math.random() * 1.5 + scoreRef.current * 0.05,
        };
        flowersRef.current = [...flowersRef.current, newFlower];
      }

      // Move flowers
      const updatedFlowers: Flower[] = [];
      let newMissed = missedRef.current;

      for (const flower of flowersRef.current) {
        if (flower.caught) continue;

        const newY = flower.y + flower.speed * (delta / 16);

        // Check catch
        const basketLeft = basketXRef.current;
        const basketRight = basketXRef.current + BASKET_WIDTH;
        const isCaught =
          newY + FLOWER_SIZE >= BASKET_Y &&
          newY <= BASKET_Y + BASKET_HEIGHT &&
          flower.x + FLOWER_SIZE / 2 >= basketLeft &&
          flower.x + FLOWER_SIZE / 2 <= basketRight;

        if (isCaught) {
          scoreRef.current += 10;
          setScore(scoreRef.current);
          // Add catch effect
          const effectId = effectIdRef.current++;
          setCaughtEffects((prev) => [
            ...prev,
            { id: effectId, x: flower.x, y: newY },
          ]);
          setTimeout(() => {
            setCaughtEffects((prev) => prev.filter((e) => e.id !== effectId));
          }, 600);
          continue; // Don't add to updated list (flower is caught)
        }

        // Check missed
        if (newY > GAME_HEIGHT) {
          newMissed++;
          missedRef.current = newMissed;
          setMissedFlowers(newMissed);
          continue;
        }

        updatedFlowers.push({ ...flower, y: newY });
      }

      flowersRef.current = updatedFlowers;
      setFlowers([...updatedFlowers]);

      animFrameRef.current = requestAnimationFrame(gameLoop);
    },
    [endGame]
  );

  // Timer countdown
  useEffect(() => {
    if (gameState !== "playing") return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, endGame]);

  const startGame = () => {
    scoreRef.current = 0;
    missedRef.current = 0;
    flowersRef.current = [];
    flowerIdRef.current = 0;
    spawnTimerRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setFlowers([]);
    setMissedFlowers(0);
    setBasketX(GAME_WIDTH / 2 - BASKET_WIDTH / 2);
    basketXRef.current = GAME_WIDTH / 2 - BASKET_WIDTH / 2;
    setCaughtEffects([]);
    setGameState("playing");
    gameStateRef.current = "playing";
    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(gameLoop);
  };

  // Keyboard controls
  useEffect(() => {
    if (gameState !== "playing") return;

    const SPEED = 18;
    const keysHeld = new Set<string>();
    let moveFrame: number;

    const moveLoop = () => {
      if (keysHeld.has("ArrowLeft") || keysHeld.has("a")) {
        setBasketX((prev) => {
          const next = Math.max(0, prev - SPEED);
          basketXRef.current = next;
          return next;
        });
      }
      if (keysHeld.has("ArrowRight") || keysHeld.has("d")) {
        setBasketX((prev) => {
          const next = Math.min(GAME_WIDTH - BASKET_WIDTH, prev + SPEED);
          basketXRef.current = next;
          return next;
        });
      }
      moveFrame = requestAnimationFrame(moveLoop);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowLeft", "ArrowRight", "a", "d"].includes(e.key)) {
        e.preventDefault();
        keysHeld.add(e.key);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysHeld.delete(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    moveFrame = requestAnimationFrame(moveLoop);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(moveFrame);
    };
  }, [gameState]);

  // Touch/mouse controls
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState !== "playing" || !gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const scaleX = GAME_WIDTH / rect.width;
    const relX = (e.clientX - rect.left) * scaleX - BASKET_WIDTH / 2;
    const clamped = Math.max(0, Math.min(GAME_WIDTH - BASKET_WIDTH, relX));
    setBasketX(clamped);
    basketXRef.current = clamped;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (gameState !== "playing" || !gameAreaRef.current) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = gameAreaRef.current.getBoundingClientRect();
    const scaleX = GAME_WIDTH / rect.width;
    const relX = (touch.clientX - rect.left) * scaleX - BASKET_WIDTH / 2;
    const clamped = Math.max(0, Math.min(GAME_WIDTH - BASKET_WIDTH, relX));
    setBasketX(clamped);
    basketXRef.current = clamped;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const timerColor =
    timeLeft <= 10
      ? "var(--pixel-red)"
      : timeLeft <= 20
      ? "#FF8C00"
      : "var(--pixel-green)";

  return (
    <section
      style={{
        padding: "80px 20px",
        background:
          "linear-gradient(180deg, #0D0D1A 0%, #0a1a10 50%, #0D0D1A 100%)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="section-title">🎮 MINI GAME: Hứng Hoa Cưới</div>

        {/* Instructions */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
            padding: "10px",
            background: "rgba(255,215,0,0.05)",
            border: "2px solid #333",
          }}
        >
          <div
            className="pixel-text"
            style={{ fontSize: "7px", color: "#aaa", lineHeight: "2" }}
          >
            ← → / A D để di chuyển · Di chuột / Chạm màn hình cũng được!
            <br />
            Hứng hoa để ghi điểm · 30 giây mỗi lượt
          </div>
        </div>

        {/* Game container */}
        <div
          style={{
            border: "4px solid var(--pixel-gold)",
            boxShadow: "6px 6px 0 #000, 0 0 30px rgba(255,215,0,0.2)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* HUD */}
          <div
            style={{
              background: "#050510",
              borderBottom: "3px solid var(--pixel-gold)",
              padding: "8px 15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div className="pixel-text" style={{ fontSize: "9px", color: "var(--pixel-gold)" }}>
              SCORE: {score}
            </div>
            <div
              className="pixel-text"
              style={{
                fontSize: "9px",
                color: timerColor,
                animation: timeLeft <= 10 ? "blink 0.5s step-end infinite" : "none",
              }}
            >
              TIME: {String(timeLeft).padStart(2, "0")}
            </div>
            <div className="pixel-text" style={{ fontSize: "9px", color: "var(--pixel-red)" }}>
              MISS: {missedFlowers}
            </div>
          </div>

          {/* Game area */}
          <div
            ref={gameAreaRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: `${(GAME_HEIGHT / GAME_WIDTH) * 100}%`,
              background:
                "radial-gradient(ellipse at top, #0a1a0a 0%, #050510 70%)",
              cursor: gameState === "playing" ? "none" : "default",
              touchAction: "none",
              userSelect: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
              }}
            >
              {/* Background stars */}
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: `${(i * 5.3) % 100}%`,
                    top: `${(i * 7.1) % 70}%`,
                    width: "2px",
                    height: "2px",
                    background: "#fff",
                    opacity: 0.3,
                    animation: `star-twinkle ${2 + (i % 3)}s ease-in-out infinite`,
                  }}
                  aria-hidden="true"
                />
              ))}

              {/* Flowers */}
              {flowers.map((flower) => (
                <div
                  key={flower.id}
                  style={{
                    position: "absolute",
                    left: `${(flower.x / GAME_WIDTH) * 100}%`,
                    top: `${(flower.y / GAME_HEIGHT) * 100}%`,
                    lineHeight: 1,
                    fontSize: "clamp(18px, 4vw, 28px)",
                    userSelect: "none",
                    filter: "drop-shadow(0 0 4px rgba(255,200,255,0.6))",
                  }}
                  aria-hidden="true"
                >
                  {flower.emoji}
                </div>
              ))}

              {/* Catch effects */}
              {caughtEffects.map((effect) => (
                <div
                  key={effect.id}
                  style={{
                    position: "absolute",
                    left: `${(effect.x / GAME_WIDTH) * 100}%`,
                    top: `${(effect.y / GAME_HEIGHT) * 100}%`,
                    fontSize: "12px",
                    color: "var(--pixel-gold)",
                    fontFamily: "'Press Start 2P', monospace",
                    animation: "pixel-float-up 0.6s ease-out forwards",
                    pointerEvents: "none",
                    zIndex: 10,
                    whiteSpace: "nowrap",
                  }}
                  aria-hidden="true"
                >
                  +10 ✨
                </div>
              ))}

              {/* Basket */}
              {gameState === "playing" && (
                <div
                  style={{
                    position: "absolute",
                    left: `${(basketX / GAME_WIDTH) * 100}%`,
                    top: `${(BASKET_Y / GAME_HEIGHT) * 100}%`,
                    width: `${(BASKET_WIDTH / GAME_WIDTH) * 100}%`,
                    height: `${(BASKET_HEIGHT / GAME_HEIGHT) * 100}%`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "clamp(20px, 5vw, 35px)",
                    filter: "drop-shadow(0 0 8px rgba(255,215,0,0.8))",
                    transition: "left 0.05s linear",
                  }}
                  aria-hidden="true"
                >
                  🧺
                </div>
              )}

              {/* Idle screen */}
              {gameState === "idle" && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "15px",
                    background: "rgba(0,0,0,0.6)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "50px",
                      animation: "float 2s ease-in-out infinite",
                    }}
                  >
                    💐
                  </div>
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "clamp(10px, 2.5vw, 14px)",
                      color: "var(--pixel-gold)",
                      textAlign: "center",
                    }}
                  >
                    HỨNG HOA CƯỚI
                  </div>
                  {highScore > 0 && (
                    <div
                      className="pixel-text"
                      style={{ fontSize: "9px", color: "var(--pixel-cyan)" }}
                    >
                      BEST: {highScore}
                    </div>
                  )}
                  <button
                    onClick={startGame}
                    className="pixel-btn pixel-btn-green"
                    style={{ fontSize: "10px" }}
                  >
                    ▶ START GAME
                  </button>
                </div>
              )}

              {/* Game over screen */}
              {gameState === "gameover" && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    background: "rgba(0,0,0,0.8)",
                  }}
                >
                  <div
                    className="pixel-text"
                    style={{
                      fontSize: "clamp(14px, 3vw, 20px)",
                      color: "var(--pixel-red)",
                      animation: "blink 1s step-end 5",
                    }}
                  >
                    GAME OVER
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      padding: "15px",
                      background: "rgba(10,5,30,0.9)",
                      border: "2px solid var(--pixel-gold)",
                      width: "80%",
                      maxWidth: "250px",
                    }}
                  >
                    {[
                      ["SCORE", score, "var(--pixel-gold)"],
                      ["BEST", Math.max(highScore, score), "var(--pixel-cyan)"],
                      ["CAUGHT", Math.floor(score / 10), "var(--pixel-green)"],
                      ["MISSED", missedFlowers, "var(--pixel-red)"],
                    ].map(([label, value, color]) => (
                      <div
                        key={String(label)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          className="pixel-text"
                          style={{ fontSize: "8px", color: "#aaa" }}
                        >
                          {label}:
                        </span>
                        <span
                          className="pixel-text"
                          style={{ fontSize: "8px", color: String(color) }}
                        >
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {score >= 100 && (
                    <div
                      className="pixel-text"
                      style={{
                        fontSize: "8px",
                        color: "var(--pixel-gold)",
                        textAlign: "center",
                      }}
                    >
                      ✨ ACHIEVEMENT UNLOCKED!
                      <br />
                      Flower Catcher
                    </div>
                  )}

                  <button
                    onClick={startGame}
                    className="pixel-btn"
                    style={{ fontSize: "9px" }}
                  >
                    🔄 PLAY AGAIN
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom info */}
        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
            padding: "10px",
            background: "rgba(255,215,0,0.05)",
            border: "1px solid #333",
          }}
        >
          <div
            className="pixel-text"
            style={{ fontSize: "7px", color: "#888" }}
          >
            HIGH SCORE:{" "}
            <span style={{ color: "var(--pixel-gold)" }}>{highScore}</span> ·
            Mỗi bông hoa = +10 EXP
          </div>
        </div>
      </div>
    </section>
  );
}
