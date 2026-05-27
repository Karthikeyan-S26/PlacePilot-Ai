import { motion } from 'framer-motion';

type ProgressDotsProps = {
  active: number; // 1‑4
};

export default function ProgressDots({ active }: ProgressDotsProps) {
  const dots = [1, 2, 3, 4];
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {dots.map((dot) => (
        <motion.div
          key={dot}
          className="w-2.5 h-2.5 rounded-full bg-white/30"
          animate={active === dot ? { backgroundColor: '#6C63FF', scale: 1.4 } : { backgroundColor: 'rgba(255,255,255,0.2)', scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />
      ))}
    </div>
  );
}
