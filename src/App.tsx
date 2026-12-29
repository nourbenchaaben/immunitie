import { useEffect, useMemo, useRef, useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { useLanguage } from './hooks/useLanguage';
import { useSlideNavigation } from './hooks/useSlideNavigation';
import { useFullscreen } from './hooks/useFullscreen';
import SlideContainer from './components/SlideContainer';
import { TopNavigation, BottomNavigation, PresenterTimer } from './components/Navigation';
import SlideOverview from './components/SlideOverview';
import SpeakerNotes from './components/SpeakerNotes';
import ReferencesPanel from './components/ReferencesPanel';
import MolecularBackground from './components/MolecularBackground';

import Slide01 from './slides/Slide01Introduction';
import Slide02 from './slides/Slide02Protein';
import Slide03 from './slides/Slide03Sequence';
import Slide04 from './slides/Slide04Methods';
import Slide05 from './slides/Slide05SYFPEITHI';
import Slide06 from './slides/Slide06IEDB';
import Slide07 from './slides/Slide07Comparison';
import Slide08 from './slides/Slide08Candidates';
import Slide09 from './slides/Slide09Validation';
import Slide10 from './slides/Slide10Conclusion';

const TOTAL = 10;

function Presentation() {
  const { t } = useLanguage();
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [idle, setIdle] = useState(false);
  const lastMove = useRef<number>(Date.now());
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen();

  const { index, direction, next, prev, go } = useSlideNavigation({
    total: TOTAL,
    onOverviewToggle: () => setShowOverview((v) => !v),
    onNotesToggle: () => setShowNotes((v) => !v),
    onReferencesToggle: () => setShowReferences((v) => !v),
    onFullscreenToggle: toggleFullscreen,
  });

  // Hide controls on inactivity when fullscreen
  useEffect(() => {
    const bump = () => {
      lastMove.current = Date.now();
      setIdle(false);
    };
    window.addEventListener('mousemove', bump);
    window.addEventListener('keydown', bump);
    window.addEventListener('touchstart', bump);
    const int = window.setInterval(() => {
      if (isFullscreen && Date.now() - lastMove.current > 3500) setIdle(true);
      else setIdle(false);
    }, 500);
    return () => {
      window.removeEventListener('mousemove', bump);
      window.removeEventListener('keydown', bump);
      window.removeEventListener('touchstart', bump);
      window.clearInterval(int);
    };
  }, [isFullscreen]);

  const slide = useMemo(() => {
    switch (index) {
      case 0: return <Slide01 />;
      case 1: return <Slide02 />;
      case 2: return <Slide03 />;
      case 3: return <Slide04 />;
      case 4: return <Slide05 />;
      case 5: return <Slide06 />;
      case 6: return <Slide07 />;
      case 7: return <Slide08 />;
      case 8: return <Slide09 />;
      case 9: return <Slide10 onRestart={() => go(0)} />;
      default: return null;
    }
  }, [index, go]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-navy-950 text-ink">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <MolecularBackground />
      </div>
      <SlideContainer
        index={index}
        direction={direction}
        total={TOTAL}
        onPrev={prev}
        onNext={next}
      >
        {slide}
      </SlideContainer>

      <TopNavigation
        onOverview={() => setShowOverview((v) => !v)}
        onNotes={() => setShowNotes((v) => !v)}
        onReferences={() => setShowReferences((v) => !v)}
        onFullscreen={toggleFullscreen}
        onTimerToggle={() => setShowTimer((v) => !v)}
        isFullscreen={isFullscreen}
        hideForIdle={isFullscreen && idle}
      />

      <BottomNavigation
        index={index}
        total={TOTAL}
        onPrev={prev}
        onNext={next}
        onJump={go}
        hideForIdle={isFullscreen && idle}
      />

      <PresenterTimer
        visible={showTimer}
        onClose={() => setShowTimer(false)}
        onReset={() => setShowTimer(false)}
      />

      <SlideOverview
        visible={showOverview}
        currentIndex={index}
        onSelect={(i) => {
          go(i);
          setShowOverview(false);
        }}
        onClose={() => setShowOverview(false)}
      />

      <SpeakerNotes visible={showNotes} index={index} onClose={() => setShowNotes(false)} />
      <ReferencesPanel visible={showReferences} onClose={() => setShowReferences(false)} />

      {/* Keyboard hint (bottom-right, subtle) */}
      <div className="hidden md:block fixed bottom-1 right-4 z-30 text-[9px] font-mono text-muted/40">
        {t.footer.keyboardHint}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Presentation />
    </LanguageProvider>
  );
}
