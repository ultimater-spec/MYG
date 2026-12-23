import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  type Points,
} from 'three';

interface PerfumeParticlesProps {
  count?: number;
  spread?: number;
  color?: string;
}

function createGlowDotTexture(): CanvasTexture | null {
  try {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
      grad.addColorStop(0.35, 'rgba(222, 184, 112, 0.72)');
      grad.addColorStop(1, 'rgba(201, 169, 110, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    return new CanvasTexture(canvas);
  } catch {
    return null;
  }
}

export function PerfumeParticles({
  count = 80,
  spread = 5.4,
  color = '#E8D5B0',
}: PerfumeParticlesProps) {
  const pointsRef = useRef<Points>(null);
  const [data, setData] = useState<{
    geometry: BufferGeometry;
    speeds: Float32Array;
    phases: Float32Array;
    texture: CanvasTexture | null;
  } | null>(null);

  useEffect(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribute in an airy halo surrounding the bottle without blocking the front label
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.25 + Math.random() * (spread * 0.45);
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.4;
      speeds[i] = 0.08 + Math.random() * 0.14;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(positions, 3));
    const texture = createGlowDotTexture();

    setData({ geometry, speeds, phases, texture });

    return () => {
      geometry.dispose();
      texture?.dispose();
    };
  }, [count, spread]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts || !data) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pos = pts.geometry.attributes.position as BufferAttribute;
    if (!pos) return;

    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + data.speeds[i] * dt;
      if (y > 2.4) y = -2.4;
      const x = pos.getX(i) + Math.sin(t * 0.45 + data.phases[i]) * 0.0014;
      pos.setY(i, y);
      pos.setX(i, x);
    }

    pos.needsUpdate = true;
    pts.rotation.y = t * 0.025;
  });

  if (!data) return null;

  return (
    <points ref={pointsRef} geometry={data.geometry} frustumCulled={false}>
      <pointsMaterial
        size={0.11}
        map={data.texture ?? undefined}
        color={color}
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

