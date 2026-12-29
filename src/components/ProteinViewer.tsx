import { useEffect, useMemo, useRef, useState } from 'react';
import type { GLViewer } from '3dmol';
import { Canvas, useFrame } from '@react-three/fiber';
import { Loader2, RotateCcw, ExternalLink, Maximize2, Minimize2 } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../hooks/useLanguage';

interface Props {
  pdbId: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export default function ProteinViewer({ pdbId, sourceLabel, sourceUrl }: Props) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<GLViewer | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;
    let onResize: (() => void) | undefined;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    const init = async () => {
      try {
        const mol3d = await import('3dmol');
        const container = containerRef.current;
        if (cancelled || !container) return;

        const viewer = mol3d.createViewer(container, { backgroundColor: '#07090d' });
        viewerRef.current = viewer;
        onResize = () => viewer.resize();
        window.addEventListener('resize', onResize);
        resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(container);

        const normalizedPdbId = encodeURIComponent(pdbId.toUpperCase());
        const sources = [
          { url: `https://files.rcsb.org/download/${normalizedPdbId}.cif`, format: 'cif' },
          { url: `https://files.rcsb.org/download/${normalizedPdbId}-assembly1.cif`, format: 'cif' },
          { url: `https://files.rcsb.org/download/${normalizedPdbId}.pdb`, format: 'pdb' },
        ] as const;
        let pdbData = '';
        let modelFormat: (typeof sources)[number]['format'] = 'cif';
        let lastStatus = 0;
        for (const source of sources) {
          const response = await fetch(source.url, { signal: controller.signal });
          lastStatus = response.status;
          if (response.ok) {
            pdbData = await response.text();
            modelFormat = source.format;
            break;
          }
        }
        if (!pdbData) {
          throw new Error(`RCSB returned HTTP ${lastStatus} for PDB ${pdbId}`);
        }
        if (cancelled) return;

        viewer.addModel(pdbData, modelFormat);
        const chains = Array.from(
          new Set(
            viewer
              .selectedAtoms({})
              .map((atom) => atom.chain)
              .filter((chain): chain is string => Boolean(chain)),
          ),
        );
        if (chains.length === 0) {
          throw new Error(`RCSB structure ${pdbId} contains no identifiable chains`);
        }
        const chainColors = ['#FF8C42', '#00D9C0', '#FF2E63', '#A78BFA', '#60A5FA', '#F8F4EC'];
        chains.forEach((chain, index) => {
          viewer.setStyle({ chain }, { cartoon: { color: chainColors[index % chainColors.length] } });
        });
        viewer.zoomTo();
        viewer.render();
        viewer.spin('y', 0.35);
        setStatus('ready');

        void Promise.resolve(
          viewer.addSurface(mol3d.SurfaceType.VDW, {
            opacity: 0.12,
            color: '#38bdf8',
          }),
        )
          .then(() => {
            if (!cancelled) viewer.render();
          })
          .catch((error: unknown) => {
            console.error('3Dmol surface rendering failed:', error);
          });
      } catch (error) {
        if (!cancelled) {
          console.error('3Dmol structure load failed:', error);
          setStatus('fallback');
        }
      } finally {
        window.clearTimeout(timeout);
      }
    };

    init();
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
      resizeObserver?.disconnect();
      const viewer = viewerRef.current;
      viewerRef.current = null;
      if (viewer) {
        viewer.spin(false);
        viewer.destroy();
      }
      if (onResize) window.removeEventListener('resize', onResize);
    };
  }, [pdbId]);

  const resetCamera = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.zoomTo();
    viewer.render();
  };

  return (
    <div className={expanded ? 'fixed inset-0 z-[120] bg-[#020408]/95 p-3 backdrop-blur-md md:p-8' : 'relative h-full w-full'}>
      {expanded && (
        <button
          type="button"
          className="absolute inset-0 h-full w-full cursor-default"
          onClick={() => setExpanded(false)}
          aria-label={t.slides.s02.viewer.collapse}
        />
      )}
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#070a10] shadow-[0_0_60px_rgba(0,0,0,0.5)]">
        <div className="dot-grid absolute inset-0 opacity-[0.07] pointer-events-none" />
        {status === 'loading' && (
          <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-accentCyan" />
            <span>{t.slides.s02.viewer.loading}</span>
          </div>
        )}
        {status === 'fallback' &&
          (pdbId.toUpperCase() === '3H47' ? (
            <FallbackCapsidHexamer pdbId={pdbId} />
          ) : (
            <StructureLinkFallback pdbId={pdbId} />
          ))}
        <div
          ref={containerRef}
          className="protein-viewer h-full w-full"
          style={{ display: status === 'ready' || status === 'loading' ? 'block' : 'none' }}
        />
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-navy-950/90 text-muted transition hover:border-accentCyan/50 hover:text-accentCyan"
          aria-label={expanded ? t.slides.s02.viewer.collapse : t.slides.s02.viewer.expand}
          title={expanded ? t.slides.s02.viewer.collapse : t.slides.s02.viewer.expand}
        >
          {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
        {status === 'ready' && (
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-end justify-between pointer-events-none">
            <a
              href={sourceUrl ?? `https://www.rcsb.org/structure/${pdbId}`}
              target="_blank"
              rel="noreferrer noopener"
              className="pointer-events-auto inline-flex items-center gap-1 rounded bg-navy-950/80 px-2 py-1 text-[10px] font-mono text-muted transition hover:text-accentCyan group"
            >
              <span className="opacity-70">{sourceLabel ?? t.slides.s02.viewer.source}</span>
              <ExternalLink className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
            </a>
            <button
              onClick={resetCamera}
              className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition hover:border-accentCyan/40 hover:text-ink"
              aria-label={t.slides.s02.viewer.reset}
              title={t.slides.s02.viewer.reset}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StructureLinkFallback({ pdbId }: { pdbId: string }) {
  return (
    <div className="absolute inset-0 z-[1] flex items-center justify-center p-6">
      <a
        href={`https://www.rcsb.org/structure/${encodeURIComponent(pdbId)}`}
        target="_blank"
        rel="noreferrer noopener"
        className="flex items-center gap-2 rounded-full border border-white/10 bg-navy-950/80 px-4 py-2 text-xs font-mono text-muted hover:text-accentCyan transition"
      >
        Open PDB {pdbId} on RCSB <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

function FallbackCapsidHexamer({ pdbId }: { pdbId: string }) {
  return (
    <div className="absolute inset-0 z-[1]">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.5, 5.5], fov: 40 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#FF8C42" />
        <pointLight position={[-5, -3, -5]} intensity={1.6} color="#00D9C0" />
        <HexamerGroup />
      </Canvas>
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
        <a
          href={`https://www.rcsb.org/structure/${pdbId}`}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded bg-navy-950/80 px-2 py-1 text-[10px] font-mono text-muted hover:text-accentCyan inline-flex items-center gap-1"
        >
          Schematic (3D structure unavailable) · PDB {pdbId} <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

function HexamerGroup() {
  const group = useRef<THREE.Group>(null);
  const monomers = useMemo(() => {
    const out: { pos: [number, number, number] }[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      out.push({ pos: [Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55] });
    }
    return out;
  }, []);

  useFrame((_, d) => {
    if (group.current) group.current.rotation.y += d * 0.25;
  });

  return (
    <group ref={group}>
      {monomers.map((m, i) => (
        <mesh key={i} position={m.pos}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#FF8C42' : '#00D9C0'}
            emissive={i % 2 === 0 ? '#FF8C42' : '#00D9C0'}
            emissiveIntensity={0.45}
            roughness={0.4}
            metalness={0.25}
          />
        </mesh>
      ))}
      <mesh>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial color="#FF2E63" emissive="#FF2E63" emissiveIntensity={0.7} flatShading roughness={0.4} />
      </mesh>
    </group>
  );
}
