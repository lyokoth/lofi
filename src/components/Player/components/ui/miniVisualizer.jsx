import { use, useEffect, useState } from "react";
import { motion } from "framer-motion";

// A mini visualizer for the mini player.

export function MiniVisualizer ({ isPlaying, color = 'var(--background-primary)'}) {
const [bars, setBars] = useState(new Array(4).fill(8));

useEffect(() => {
  if (!isPlaying) {
    setBars(new Array(4).fill(4));
    return;
  }

    const interval = setInterval(() => {
        setBars((prev) => prev.map(() => Math.floor(Math.random() * 80) + 10));
    }, 100);

    return () => clearInterval(interval);
}, [isPlaying]);

return (
    <div className="flex items-end justify-center gap-1 h-12 w-full bg-black/40 p-1 border-2 border-white/10">
        {bars.map((height, i) => (
            <motion.div
                key={i}
                className="w-2 bg-current pixel-shadow"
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
export default MiniVisualizer;