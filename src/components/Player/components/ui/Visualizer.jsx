import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Visualizer({ isPlaying, color = 'var(--background-primary)' }) {
  const [bars, setBars] = useState(new Array(8).fill(10));

  useEffect(() => {
    if (!isPlaying) {
      setBars(new Array(8).fill(5));
      return;
    }

    const interval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(Math.random() * 80) + 10));
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex items-end justify-center gap-1 h-24 w-full bg-black/40 p-2 border-2 border-white/10">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-3 bg-current pixel-shadow"
          style={{
            height: `${height}%`,
            backgroundColor: color,
          }}
          animate={{ height: `${height}%` }}
          transition={{ type: "tween", duration: 0.1 }}
        />
      ))}
    </div>
  );
}

export default Visualizer; 