import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type StageProgressProps = {
  /** duration in milliseconds */
  duration: number;
};

export default function StageProgress({ duration }: StageProgressProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setWidth(progress * 100);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [duration]);

  return (
    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-4">
      <motion.div
        className="h-full bg-gradient-to-r from-primary to-secondary"
        style={{ width: `${width}%` }}
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ ease: 'easeOut', duration: duration / 1000 }}
      />
    </div>
  );
}
