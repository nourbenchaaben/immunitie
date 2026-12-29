import { motion } from 'framer-motion';

interface Props {
  onlyS: number;
  onlyI: number;
  shared: number;
  labels: { syfpeithi: string; iedb: string; overlap: string };
  onIntersectionClick?: () => void;
  intersectionActive?: boolean;
}

export default function VennDiagram({
  onlyS,
  onlyI,
  shared,
  labels,
  onIntersectionClick,
  intersectionActive,
}: Props) {
  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <radialGradient id="v-syf" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#FF8C42" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FF8C42" stopOpacity="0.12" />
          </radialGradient>
          <radialGradient id="v-iedb" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00D9C0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00D9C0" stopOpacity="0.12" />
          </radialGradient>
        </defs>

        {/* Left circle */}
        <motion.circle
          cx="78"
          cy="100"
          r="62"
          fill="url(#v-syf)"
          stroke="#FF8C42"
          strokeOpacity="0.55"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        {/* Right circle */}
        <motion.circle
          cx="122"
          cy="100"
          r="62"
          fill="url(#v-iedb)"
          stroke="#00D9C0"
          strokeOpacity="0.55"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        />

        {/* Labels */}
        <text x="42" y="52" fill="#FF8C42" fontSize="9" fontFamily="JetBrains Mono">
          {labels.syfpeithi}
        </text>
        <text x="122" y="52" fill="#00D9C0" fontSize="9" fontFamily="JetBrains Mono">
          {labels.iedb}
        </text>

        {/* Counts */}
        <text x="46" y="106" fill="#F1F5F9" fontSize="20" fontWeight="600" textAnchor="middle">
          {onlyS}
        </text>
        <text x="154" y="106" fill="#F1F5F9" fontSize="20" fontWeight="600" textAnchor="middle">
          {onlyI}
        </text>
        <text x="100" y="106" fill="#F1F5F9" fontSize="22" fontWeight="700" textAnchor="middle">
          {shared}
        </text>

        {/* Intersection hotspot */}
        <circle
          cx="100"
          cy="100"
          r="30"
          fill="transparent"
          className="cursor-pointer"
          onClick={onIntersectionClick}
        />
        {intersectionActive && (
          <circle
            cx="100"
            cy="100"
            r="34"
            fill="none"
            stroke="#F1F5F9"
            strokeOpacity="0.4"
            strokeDasharray="3 4"
          />
        )}
      </svg>
      <div className="text-center text-[10px] font-mono text-muted mt-2">
        {labels.overlap} = {shared}
      </div>
    </div>
  );
}
