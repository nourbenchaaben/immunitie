import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className="flex items-center text-xs font-mono tracking-widest uppercase rounded-full border border-white/10 bg-white/[0.02] p-1"
      role="group"
      aria-label="Language toggle"
    >
      {(['en', 'fr'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`relative px-3 py-1 rounded-full transition-colors ${
            lang === l ? 'text-navy-900' : 'text-muted hover:text-ink'
          }`}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-accentCyan"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative">{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
