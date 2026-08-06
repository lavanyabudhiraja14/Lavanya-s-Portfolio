import { useEffect, useState } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen({ finishLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            finishLoading();
          }, 500);

          return 100;
        }

        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [finishLoading]);

  return (
    <div className="loading-screen">
      <div className="loader-container">
        <p className="percentage">{progress}%</p>

        <p className="loading-text">Loading...</p>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}