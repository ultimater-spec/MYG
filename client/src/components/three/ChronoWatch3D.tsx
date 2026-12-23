import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group, type Mesh } from 'three';

interface ChronoWatch3DProps {
  scrollProgressRef?: MutableRefObject<number>;
  pointerRef?: MutableRefObject<{ x: number; y: number }>;
  scale?: number;
}

function createDialTexture(): CanvasTexture | null {
  try {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const c = size / 2;

    if (ctx) {
      // Matte obsidian dial base
      ctx.fillStyle = '#101010';
      ctx.fillRect(0, 0, size, size);

      // Subtle concentric sunburst hairline rings
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let r = 30; r < c; r += 16) {
        ctx.beginPath();
        ctx.arc(c, c, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Minute ticks
      for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2;
        const isHour = i % 5 === 0;
        const inner = isHour ? 196 : 212;
        const outer = 226;
        ctx.strokeStyle = isHour ? '#FFFFFF' : 'rgba(255,255,255,0.42)';
        ctx.lineWidth = isHour ? 5 : 2;
        ctx.beginPath();
        ctx.moveTo(c + Math.cos(angle) * inner, c + Math.sin(angle) * inner);
        ctx.lineTo(c + Math.cos(angle) * outer, c + Math.sin(angle) * outer);
        ctx.stroke();
      }

      // Single orange 12 o'clock accent bar
      ctx.fillStyle = '#FF6A00';
      ctx.fillRect(c - 4, 24, 8, 28);

      // Chronograph subdials (left, right, bottom)
      const subdials: [number, number][] = [
        [c - 86, c],
        [c + 86, c],
        [c, c + 88],
      ];
      for (const [sx, sy] of subdials) {
        ctx.beginPath();
        ctx.arc(sx, sy, 48, 0, Math.PI * 2);
        ctx.fillStyle = '#0A0A0A';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 2;
        ctx.stroke();

        for (let t = 0; t < 12; t++) {
          const a = (t / 12) * Math.PI * 2;
          ctx.strokeStyle = 'rgba(255,255,255,0.35)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(sx + Math.cos(a) * 36, sy + Math.sin(a) * 36);
          ctx.lineTo(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44);
          ctx.stroke();
        }
        // Orange mini indicator dot on each subdial
        ctx.fillStyle = '#FF6A00';
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp brand signature
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 32px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MYG', c, 152);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '500 13px monospace';
      ctx.fillText('CHRONOGRAPH · 10 ATM', c, 174);
    }

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[MYG 3D Watch] Dial texture fallback:', err);
    }
    return null;
  }
}

/**
 * Procedural 3D minimalist chronograph wristwatch for Chapter 04.
 * Scroll progress drives smooth showcase rotation; orange seconds hand ticks continuously.
 */
export function ChronoWatch3D({
  scrollProgressRef,
  pointerRef,
  scale = 1.0,
}: ChronoWatch3DProps) {
  const groupRef = useRef<Group>(null);
  const secondsHandRef = useRef<Mesh>(null);
  const [dialTexture, setDialTexture] = useState<CanvasTexture | null>(null);

  useEffect(() => {
    const tex = createDialTexture();
    setDialTexture(tex);
    return () => {
      tex?.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const progress = scrollProgressRef?.current ?? 0;
    const px = pointerRef?.current.x ?? state.pointer.x;
    const py = pointerRef?.current.y ?? state.pointer.y;

    // Scroll controls showcase rotation around Y + slight dramatic tilt
    const targetRotY = -0.35 + progress * Math.PI * 1.15 + Math.sin(t * 0.45) * 0.1 + px * 0.35;
    const targetRotX = 0.22 - progress * 0.3 + Math.cos(t * 0.38) * 0.04 - py * 0.2;
    const targetRotZ = -0.12 + progress * 0.16;

    const damp = 1 - Math.exp(-5 * dt);
    group.rotation.y = MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.x = MathUtils.lerp(group.rotation.x, targetRotX, damp);
    group.rotation.z = MathUtils.lerp(group.rotation.z, targetRotZ, damp);
    group.position.y = Math.sin(t * 0.8) * 0.065;

    // Continuous smooth sweeping orange seconds hand
    if (secondsHandRef.current) {
      secondsHandRef.current.rotation.z = -(t * (Math.PI * 2) / 18);
    }
  });

  return (
    <group ref={groupRef} scale={scale} rotation={[0.22, -0.35, -0.12]}>
      {/* Main brushed 316L steel case */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.28, 1.32, 0.38, 64]} />
        <meshStandardMaterial color="#3A3A3A" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Stepped chamfered bezel ring */}
      <mesh position={[0, 0, 0.18]} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.19, 0.085, 24, 64]} />
        <meshStandardMaterial color="#585858" metalness={0.95} roughness={0.14} />
      </mesh>

      {/* Matte obsidian dial face (sits cleanly in front of the +0.19 steel case face) */}
      <mesh position={[0, 0, 0.193]}>
        <circleGeometry args={[1.14, 64]} />
        <meshStandardMaterial
          key={dialTexture ? 'dial-tex' : 'dial-solid'}
          map={dialTexture ?? undefined}
          color={dialTexture ? '#FFFFFF' : '#111111'}
          roughness={0.45}
          metalness={0.15}
        />
      </mesh>

      {/* Hour hand */}
      <group rotation={[0, 0, 0.92]} position={[0, 0, 0.206]}>
        <RoundedBox args={[0.065, 0.56, 0.014]} radius={0.01} position={[0, 0.24, 0]}>
          <meshStandardMaterial color="#E5E5E5" metalness={0.9} roughness={0.18} />
        </RoundedBox>
      </group>

      {/* Minute hand */}
      <group rotation={[0, 0, -0.82]} position={[0, 0, 0.221]}>
        <RoundedBox args={[0.048, 0.84, 0.014]} radius={0.01} position={[0, 0.38, 0]}>
          <meshStandardMaterial color="#FFFFFF" metalness={0.85} roughness={0.2} />
        </RoundedBox>
      </group>

      {/* Signature orange sweeping chronograph seconds hand */}
      <mesh ref={secondsHandRef} position={[0, 0, 0.235]}>
        <boxGeometry args={[0.022, 1.02, 0.008]} />
        <meshStandardMaterial color="#FF6A00" metalness={0.35} roughness={0.32} />
      </mesh>

      {/* Center pinion cap */}
      <mesh position={[0, 0, 0.244]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.02, 24]} />
        <meshStandardMaterial color="#FF6A00" metalness={0.5} roughness={0.28} />
      </mesh>

      {/* Sapphire AR crystal sheen */}
      <mesh position={[0, 0, 0.258]}>
        <circleGeometry args={[1.15, 64]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.08}
          roughness={0.04}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>

      {/* Solid brushed caseback */}
      <mesh position={[0, 0, -0.195]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.18, 1.12, 0.06, 48]} />
        <meshStandardMaterial color="#252525" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Knurled crown + orange crown ring */}
      <group position={[1.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.145, 0.145, 0.2, 24]} />
          <meshStandardMaterial color="#4A4A4A" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.035, 24]} />
          <meshStandardMaterial color="#FF6A00" metalness={0.45} roughness={0.32} />
        </mesh>
      </group>

      {/* Chronograph pushers (2 o'clock and 4 o'clock) */}
      {[0.58, -0.58].map((y, idx) => (
        <mesh
          key={idx}
          position={[1.24, y, 0]}
          rotation={[0, 0, idx === 0 ? Math.PI / 2 - 0.45 : Math.PI / 2 + 0.45]}
        >
          <cylinderGeometry args={[0.085, 0.085, 0.22, 20]} />
          <meshStandardMaterial color="#4A4A4A" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}

      {/* Sculpted lugs (top & bottom pairs) */}
      {[
        [-0.64, 1.24],
        [0.64, 1.24],
        [-0.64, -1.24],
        [0.64, -1.24],
      ].map(([x, y], idx) => (
        <RoundedBox
          key={idx}
          args={[0.24, 0.56, 0.22]}
          radius={0.04}
          position={[x, y, -0.03]}
        >
          <meshStandardMaterial color="#363636" metalness={0.92} roughness={0.22} />
        </RoundedBox>
      ))}

      {/* Brushed steel articulated strap links (top & bottom) */}
      {[1.65, 1.98, 2.3].map((y) => (
        <group key={`t-${y}`}>
          <RoundedBox args={[0.96, 0.28, 0.14]} radius={0.03} position={[0, y, -0.14 - (y - 1.65) * 0.25]}>
            <meshStandardMaterial color="#1B1B1B" metalness={0.55} roughness={0.38} />
          </RoundedBox>
          <RoundedBox args={[0.96, 0.28, 0.14]} radius={0.03} position={[0, -y, -0.14 - (y - 1.65) * 0.25]}>
            <meshStandardMaterial color="#1B1B1B" metalness={0.55} roughness={0.38} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}
