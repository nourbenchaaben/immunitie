import { motion } from 'framer-motion';

interface Props {
  index: number;
  total: number;
  onJump?: (i: number) => void;
}

export default function ProgressBar({ index, total, onJump }: Props) {
  return (
    <div className="relative flex-1 mx-6 h-[2px] bg-white/10 rounded-full">
      <motion.div
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF8C42] via-[#FF2E63] to-[#00D9C0] rounded-full"
        initial={false}
        animate={{ width: `${((index + 1) / total) * 100}%` }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      {onJump &&
        Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => onJump(i)}
            className="absolute -top-2 -translate-x-1/2 w-[8px] h-[18px] group"
            style={{ left: `${((i + 1) / total) * 100}%` }}
          >
            <span
              className={`block w-[2px] h-full mx-auto transition-colors ${
                i <= index ? 'bg-accentCyan' : 'bg-white/20 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
    </div>
  );
}
