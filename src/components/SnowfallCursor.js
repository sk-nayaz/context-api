import { useEffect } from "react";

const SYMBOLS = ["❄", "❅", "❆"];

function SnowfallCursor() {
  useEffect(() => {
    let lastTime = 0;

    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 30) return;
      lastTime = now;

      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

      // Scatter slightly around the cursor so it's not a straight line
      const offsetX = (Math.random() - 0.5) * 40;
      const offsetY = (Math.random() - 0.5) * 40;
      const size = Math.random() * 14 + 12; // 12px to 26px
      const spin = (Math.random() - 0.5) * 120; // -60deg to 60deg

      flake.style.left = `${e.clientX + offsetX}px`;
      flake.style.top = `${e.clientY + offsetY}px`;
      flake.style.fontSize = `${size}px`;
      flake.style.setProperty("--spin", `${spin}deg`);

      document.body.appendChild(flake);

      setTimeout(() => {
        flake.remove();
      }, 1400);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null;
}

export default SnowfallCursor;