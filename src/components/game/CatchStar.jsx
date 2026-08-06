import "./CatchStar.css";
import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 550;

const BASKET_WIDTH = 110;
const STAR_SIZE = 40;
const TOTAL_STARS = 20;

export default function CatchStar() {
  const gameRef = useRef(null);

  const createStars = () =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * (GAME_WIDTH - STAR_SIZE),
      y: -Math.random() * 700,
      speed: 2 + Math.random() * 3,
    }));

  const [basketX, setBasketX] = useState(GAME_WIDTH / 2);
  const [stars, setStars] = useState(createStars());

  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  const [won, setWon] = useState(false);

  const [collectedStars, setCollectedStars] = useState([]);

  /* ---------------- Mouse ---------------- */

  useEffect(() => {
    function move(e) {
      if (!gameRef.current) return;

      const rect =
        gameRef.current.getBoundingClientRect();

      let x = e.clientX - rect.left;

      x -= BASKET_WIDTH / 2;

      if (x < 0) x = 0;

      if (x > GAME_WIDTH - BASKET_WIDTH)
        x = GAME_WIDTH - BASKET_WIDTH;

      setBasketX(x);
    }

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  /* ---------------- Timer ---------------- */

  useEffect(() => {
    if (won) return;

    const timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [won]);

    /* ---------------- Game Loop ---------------- */

    useEffect(() => {
        if (won) return;
    
        const interval = setInterval(() => {
    
          setStars((prev) =>
            prev.map((star) => {
    
              const nextY = star.y + star.speed;
    
              // Catch Star
              if (
                nextY >= GAME_HEIGHT - 120 &&
                star.x + STAR_SIZE > basketX &&
                star.x < basketX + BASKET_WIDTH
              ) {
    
                setCollectedStars((old) => [...old, "⭐"]);
    
                setScore((current) => {
    
                  const next = current + 1;
    
                  if (next >= TOTAL_STARS) {
                    setWon(true);
                  }
    
                  return next;
                });
    
                return {
                  ...star,
                  x: Math.random() * (GAME_WIDTH - STAR_SIZE),
                  y: -Math.random() * 600,
                  speed: 2 + Math.random() * 3,
                };
              }
    
              // Missed Star
              if (nextY > GAME_HEIGHT) {
    
                return {
                  ...star,
                  x: Math.random() * (GAME_WIDTH - STAR_SIZE),
                  y: -Math.random() * 600,
                  speed: 2 + Math.random() * 3,
                };
    
              }
    
              return {
                ...star,
                y: nextY,
              };
    
            })
          );
    
        }, 16);
    
        return () => clearInterval(interval);
    
      }, [basketX, won]);
    
      /* ---------------- Restart ---------------- */
    
      function restart() {
    
        setScore(0);
    
        setTime(0);
    
        setWon(false);
    
        setCollectedStars([]);
    
        setStars(createStars());
    
      }

      return (
        <section className="catch-section">
    
          <h2>🌙 Midnight Catch 🌙</h2>
    
          <p>
            Collect all 20 magical stars before they disappear!
          </p>
    
          <div className="score">
            ⭐ {score} / {TOTAL_STARS}
          </div>
    
          <div className="timer">
            ⏱ {time}s
          </div>
    
          <div
            className="game"
            ref={gameRef}
          >
    
            {/* Moon */}
            <div className="moon">🌕</div>
    
            
           
    
            {/* Clouds */}
            <div className="cloud cloud1"></div>
            <div className="cloud cloud2"></div>
    
            {/* Falling Stars */}
            {stars.map((star) => (
              <div
                key={star.id}
                className="falling-star"
                style={{
                  left: star.x,
                  top: star.y,
                }}
              >
                ⭐
              </div>
            ))}
    
            {/* Basket */}
            <div
  className="basket"
  style={{
    left: basketX,
  }}
>
  🧺
</div>
    
            {/* Winner */}
            {won && (
              <>
                <Confetti
                  recycle={false}
                  numberOfPieces={600}
                  gravity={0.18}
                  width={window.innerWidth}
                  height={window.innerHeight}
                />
    
                <div className="winner">
    
                  <h1>🎉 You Win!</h1>
    
                  <p>
                    Your basket is full of stars.
                  </p>
    
                  <p>
                    Thanks for exploring my portfolio 💙
                  </p>
    
                  <div className="winner-buttons">
    
                    <button onClick={restart}>
                      Play Again
                    </button>
    
                    <button
                      onClick={() =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({
                            behavior: "smooth",
                          })
                      }
                    >
                      Let's Connect
                    </button>
    
                  </div>
    
                </div>
              </>
            )}
    
          </div>
    
          <p className="hint">
            Move your mouse to catch the stars ⭐
          </p>
    
        </section>
      );
    }