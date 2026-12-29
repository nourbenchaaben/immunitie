import { motion } from 'framer-motion';
import { ALLELES } from '../data/alleles';

interface Props {
  selected: string;
  onChange: (id: string) => void;
}

export default function HLASelector({ selected, onChange }: Props) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1 w-fit">
      {ALLELES.map((a) => (
        <button
          key={a.id}
          onClick={() => onChange(a.id)}
          className={`relative px-3 md:px-4 py-1.5 rounded-full font-mono text-[11px] md:text-xs whitespace-nowrap transition-colors ${
            selected === a.id ? 'text-navy-900' : 'text-muted hover:text-ink'
          }`}
        >
          {selected === a.id && (
            <motion.span
              layoutId="allele-pill"
              className="absolute inset-0 rounded-full bg-accentCyan"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative">{a.name}</span>
        </button>
      ))}
    </div>
  );
}
