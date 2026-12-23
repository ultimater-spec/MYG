import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group } from 'three';

interface FlagshipMonolithProps {
  /** Optional normalized pointer coords in [-1, 1] for mouse-responsive tilt */
  pointerRef?: MutableRefObject<{ x: number; y: number }>;
  /** Optional normalized scroll progress in [0, 1] for scroll-controlled cinematic rotation */
  scrollProgressRef?: MutableRefObject<number>;
  scale?: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function createDisplayTexture(): CanvasTexture | null {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1088;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Deep matte OLED canvas
      ctx.fillStyle = '#070707';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle hairline architectural grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let x = 64; x < canvas.width; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 64; y < canvas.height; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Minimal dynamic island
      ctx.fillStyle = '#000000';
      drawRoundedRect(ctx, 186, 36, 140, 34, 17);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Small status indicators
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '600 22px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('MYG', 48, 60);

      ctx.fillStyle = '#FF6A00';
      ctx.fillRect(422, 46, 36, 15);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(460, 50, 4, 7);

      // Center minimalist geometric clock & mark
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 116px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('09:41', canvas.width / 2, 310);

      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.font = '500 20px monospace';
      ctx.fillText('FLAGSHIP SERIES 01', canvas.width / 2, 355);

      // Precision orange accent bar
      ctx.fillStyle = '#FF6A00';
      ctx.fillRect(canvas.width / 2 - 44, 520, 88, 6);

      // Minimal centered MYG monogram
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 62px system-ui, -apple-system, sans-serif';
      ctx.fillText('MYG', canvas.width / 2, 605);
      ctx.fillStyle = '#FF6A00';
      ctx.fillRect(canvas.width / 2 + 80, 592, 13, 13);

      // Subtle bottom dock outline
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 76, 916, 360, 88, 22);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      for (let i = 0; i < 4; i++) {
        drawRoundedRect(ctx, 104 + i * 82, 938, 44, 44, 12);
        ctx.fill();
      }
      ctx.fillStyle = '#FF6A00';
      drawRoundedRect(ctx, 104 + 3 * 82, 938, 44, 44, 12);
      ctx.fill();

      // Home indicator
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      drawRoundedRect(ctx, 182, 1044, 148, 6, 3);
      ctx.fill();
    }

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[MYG 3D] Could not generate display texture, falling back to solid OLED:', err);
    }
    return null;
  }
}

/**
 * Studio-grade procedural flagship smartphone for MYG's cinematic hero.
 * Styled in brushed dark titanium, deep matte obsidian glass, and restrained #FF6A00 precision accents.
 * Supports smooth damped mouse-responsive rotation.
 */
export function FlagshipMonolith({
  pointerRef,
  scrollProgressRef,
  scale = 1.06,
}: FlagshipMonolithProps) {
  const groupRef = useRef<Group>(null);
  const [displayTexture, setDisplayTexture] = useState<CanvasTexture | null>(null);

  useEffect(() => {
    const tex = createDisplayTexture();
    setDisplayTexture(tex);
    return () => {
      tex?.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef?.current.x ?? state.pointer.x;
    const py = pointerRef?.current.y ?? state.pointer.y;
    const progress = scrollProgressRef?.current ?? 0;

    // Scroll progress sweeps the device smoothly from front OLED through titanium edge to rear triple cameras
    const scrollRotY = progress * Math.PI * 1.45;
    const scrollRotX = Math.sin(progress * Math.PI) * 0.22;
    const scrollScale = scale * (1 - progress * 0.08);

    const targetRotY = -0.3 + scrollRotY + Math.sin(t * 0.42) * 0.14 + px * 0.45;
    const targetRotX = 0.06 + scrollRotX + Math.cos(t * 0.36) * 0.04 - py * 0.28;
    const targetRotZ = -0.04 - progress * 0.08 - px * 0.05;

    const damp = 1 - Math.exp(-5.0 * dt);
    group.rotation.y = MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.x = MathUtils.lerp(group.rotation.x, targetRotX, damp);
    group.rotation.z = MathUtils.lerp(group.rotation.z, targetRotZ, damp);
    group.scale.setScalar(MathUtils.lerp(group.scale.x, scrollScale, damp));

    // Subtle floating motion
    group.position.y = Math.sin(t * 0.9) * 0.075;
  });

  return (
    <group ref={groupRef} scale={scale} rotation={[0.06, -0.34, -0.04]}>
      {/* Main brushed titanium frame */}
      <RoundedBox args={[1.52, 3.12, 0.165]} radius={0.16} smoothness={8}>
        <meshStandardMaterial color="#272727" metalness={0.88} roughness={0.22} />
      </RoundedBox>

      {/* Recessed inner obsidian perimeter bevel */}
      <RoundedBox args={[1.45, 3.05, 0.172]} radius={0.145} smoothness={6}>
        <meshStandardMaterial color="#101010" metalness={0.55} roughness={0.28} />
      </RoundedBox>

      {/* Front OLED glass screen with crisp MYG UI texture */}
      <mesh position={[0, 0, 0.089]}>
        <planeGeometry args={[1.38, 2.94]} />
        <meshPhysicalMaterial
          key={displayTexture ? 'oled-tex' : 'oled-solid'}
          map={displayTexture ?? undefined}
          color={displayTexture ? '#FFFFFF' : '#0A0A0A'}
          roughness={0.08}
          metalness={0.12}
          clearcoat={0.9}
          clearcoatRoughness={0.06}
        />
      </mesh>

      {/* Rear matte ceramic obsidian plate */}
      <RoundedBox args={[1.41, 3.01, 0.022]} radius={0.135} smoothness={6} position={[0, 0, -0.082]}>
        <meshPhysicalMaterial
          color="#131313"
          roughness={0.48}
          metalness={0.18}
          clearcoat={0.15}
          clearcoatRoughness={0.6}
        />
      </RoundedBox>

      {/* Precision signal orange action button (right edge) */}
      <RoundedBox args={[0.042, 0.28, 0.048]} radius={0.012} smoothness={3} position={[0.77, 0.56, 0]}>
        <meshStandardMaterial color="#FF6A00" metalness={0.45} roughness={0.3} />
      </RoundedBox>

      {/* Side volume rockers & mute button (left edge) */}
      <RoundedBox args={[0.032, 0.14, 0.04]} radius={0.01} smoothness={2} position={[-0.768, 0.88, 0]}>
        <meshStandardMaterial color="#FF6A00" metalness={0.4} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.032, 0.32, 0.04]} radius={0.01} smoothness={2} position={[-0.768, 0.46, 0]}>
        <meshStandardMaterial color="#404040" metalness={0.9} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.032, 0.32, 0.04]} radius={0.01} smoothness={2} position={[-0.768, 0.05, 0]}>
        <meshStandardMaterial color="#404040" metalness={0.9} roughness={0.2} />
      </RoundedBox>

      {/* Bottom USB-C port & speaker slits */}
      <RoundedBox args={[0.18, 0.012, 0.046]} radius={0.006} smoothness={2} position={[0, -1.56, 0]}>
        <meshStandardMaterial color="#050505" metalness={0.8} roughness={0.4} />
      </RoundedBox>
      {[-0.36, -0.28, -0.2, 0.2, 0.28, 0.36].map((x) => (
        <mesh key={x} position={[x, -1.561, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.01, 12]} />
          <meshStandardMaterial color="#070707" roughness={0.6} />
        </mesh>
      ))}

      {/* Sculpted rear camera plateau */}
      <RoundedBox
        args={[0.72, 0.82, 0.055]}
        radius={0.11}
        smoothness={6}
        position={[-0.25, 0.94, -0.106]}
      >
        <meshPhysicalMaterial
          color="#1B1B1B"
          metalness={0.62}
          roughness={0.22}
          clearcoat={0.5}
          clearcoatRoughness={0.18}
        />
      </RoundedBox>

      {/* Triple sapphire camera lenses with stepped titanium bezels */}
      {[
        [-0.4, 1.12, true],
        [-0.4, 0.76, false],
        [-0.08, 0.94, false],
      ].map(([x, y, accent], idx) => (
        <group key={idx} position={[x as number, y as number, -0.145]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Outer machined titanium ring */}
          <mesh>
            <cylinderGeometry args={[0.14, 0.145, 0.052, 36]} />
            <meshStandardMaterial color="#3A3A3A" metalness={0.94} roughness={0.16} />
          </mesh>
          {/* Inner dark lens barrel */}
          <mesh position={[0, -0.022, 0]}>
            <cylinderGeometry args={[0.112, 0.112, 0.02, 36]} />
            <meshStandardMaterial color="#0C0C0C" metalness={0.7} roughness={0.25} />
          </mesh>
          {/* Sapphire optical glass */}
          <mesh position={[0, -0.032, 0]}>
            <cylinderGeometry args={[0.088, 0.088, 0.008, 36]} />
            <meshPhysicalMaterial
              color="#04080F"
              metalness={0.9}
              roughness={0.04}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>
          {/* Subtle orange anodized ring on primary lens */}
          {accent && (
            <mesh position={[0, -0.026, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.118, 0.007, 16, 48]} />
              <meshStandardMaterial color="#FF6A00" metalness={0.55} roughness={0.28} />
            </mesh>
          )}
        </group>
      ))}

      {/* True-tone flash + LiDAR sensor on rear plateau */}
      <mesh position={[-0.08, 1.18, -0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.012, 24]} />
        <meshStandardMaterial color="#E6DFD3" roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh position={[-0.08, 0.7, -0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.012, 24]} />
        <meshStandardMaterial color="#090909" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Subtle rear MYG accent mark */}
      <mesh position={[0, -0.25, -0.095]}>
        <boxGeometry args={[0.18, 0.024, 0.004]} />
        <meshStandardMaterial color="#FF6A00" metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}
