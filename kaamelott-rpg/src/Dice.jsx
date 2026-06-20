import { useState, useEffect } from "react";

// Faces de dé (points) en SVG
const DOTS = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
};

export default function Dice({ rolling, value, size = 64, crit, fail }) {
  const [display, setDisplay] = useState(value || 1);

  useEffect(() => {
    if (rolling) {
      const interval = setInterval(() => {
        setDisplay(Math.floor(Math.random() * 6) + 1);
      }, 80);
      return () => clearInterval(interval);
    } else if (value) {
      setDisplay(value);
    }
  }, [rolling, value]);

  const borderColor = crit ? "#FFD700" : fail ? "#C0392B" : "#D4A843";
  const bgColor = crit ? "#3a2e0a" : fail ? "#2a0a0a" : "#1a1208";
  const dotColor = crit ? "#FFD700" : fail ? "#C0392B" : "#e8d4a8";

  return (
    <div style={{
      display: "inline-block",
      animation: rolling ? "diceRoll 0.4s linear infinite" : crit ? "diceCrit 0.6s ease" : fail ? "diceFail 0.5s ease" : "diceStop 0.3s ease",
      filter: crit && !rolling ? "drop-shadow(0 0 12px #FFD700)" : "none",
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <rect x="6" y="6" width="88" height="88" rx="16" fill={bgColor} stroke={borderColor} strokeWidth="3" />
        {DOTS[display].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="9" fill={dotColor} />
        ))}
      </svg>
      <style>{`
        @keyframes diceRoll { 0%{transform:rotate(0) scale(1)} 25%{transform:rotate(90deg) scale(1.1)} 50%{transform:rotate(180deg) scale(1)} 75%{transform:rotate(270deg) scale(1.1)} 100%{transform:rotate(360deg) scale(1)} }
        @keyframes diceStop { 0%{transform:scale(1.3)} 60%{transform:scale(0.9)} 100%{transform:scale(1)} }
        @keyframes diceCrit { 0%{transform:scale(1)} 30%{transform:scale(1.4) rotate(10deg)} 60%{transform:scale(1.2) rotate(-10deg)} 100%{transform:scale(1)} }
        @keyframes diceFail { 0%{transform:scale(1)} 50%{transform:scale(0.8) rotate(-5deg)} 100%{transform:scale(1)} }
      `}</style>
    </div>
  );
}
