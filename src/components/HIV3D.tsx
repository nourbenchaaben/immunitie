import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

function Spike({ pos, normal }: { pos: THREE.Vector3; normal: THREE.Vector3 }) {
  const quat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    return q;
  }, [normal]);

  return (
    <group position={pos} quaternion={quat}>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.008, 0.018, 0.22, 6]} />
        <meshStandardMaterial color="#FF8C42" emissive="#FF8C42" emissiveIntensity={0.9} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.27, 0]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#FF2E63" emissive="#FF2E63" emissiveIntensity={1.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Genome() {
  const geoms = useMemo(() => {
    const make = (offset: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 90; i++) {
        const t = i / 90;
        const a = t * Math.PI * 5 + offset;
        const y = (t - 0.5) * 0.85;
        const r = 0.22 + Math.sin(t * Math.PI) * 0.08;
        pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.013, 6, false);
    };
    return [make(0), make(Math.PI)];
  }, []);

  return (
    <>
      {geoms.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#00D9C0" emissive="#00D9C0" emissiveIntensity={2.2} roughness={0.2} />
        </mesh>
      ))}
    </>
  );
}

function HIVRig() {
  const group = useRef<THREE.Group>(null);
  const envelope = useRef<THREE.Mesh>(null);
  const capsid = useRef<THREE.Mesh>(null);

  const spikes = useMemo(() => {
    const out: { pos: THREE.Vector3; normal: THREE.Vector3 }[] = [];
    const N = 60;
    const radius = 1;
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const v = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r);
      out.push({ pos: v.clone().multiplyScalar(radius), normal: v.clone().normalize() });
    }
    return out;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += delta * 0.14;
      group.current.rotation.x = Math.sin(t * 0.35) * 0.09;
    }
    if (envelope.current) {
      const m = envelope.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.5 + Math.sin(t * 1.4) * 0.15;
    }
    if (capsid.current) {
      capsid.current.rotation.y += delta * 0.3;
      capsid.current.rotation.z = Math.sin(t * 0.6) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={envelope}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color="#FF8C42" emissive="#FF8C42" emissiveIntensity={0.5} transparent opacity={0.22} roughness={0.15} metalness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh scale={0.94}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#FF2E63" emissive="#FF2E63" emissiveIntensity={0.4} transparent opacity={0.14} side={THREE.BackSide} />
      </mesh>
      <mesh ref={capsid} scale={[0.42, 0.56, 0.42]} rotation={[0.35, 0, 0.25]}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial color="#00D9C0" emissive="#00D9C0" emissiveIntensity={0.75} flatShading roughness={0.45} metalness={0.25} />
      </mesh>
      <Genome />
      {spikes.map((s, i) => <Spike key={i} pos={s.pos} normal={s.normal} />)}
    </group>
  );
}

function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function HIV3D() {
  const [webgl] = useState(isWebGLAvailable);
  if (!webgl) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-64 h-64 rounded-full border border-accentCyan/40 bg-accentCyan/5 flex items-center justify-center text-muted text-xs font-mono">WebGL unavailable</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.2, 3.2], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.28} color="#F8F4EC" />
        <pointLight position={[5, 5, 5]} intensity={3} color="#FF8C42" />
        <pointLight position={[-5, -3, -5]} intensity={2.2} color="#00D9C0" />
        <pointLight position={[0, 0, 6]} intensity={1.5} color="#FF2E63" />
        <HIVRig />
      </Canvas>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full blur-[110px] bg-[#FF8C42]/15" />
      </div>
    </div>
  );
}
