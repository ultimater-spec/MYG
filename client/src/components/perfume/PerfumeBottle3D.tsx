import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  CanvasTexture,
  CatmullRomCurve3,
  ExtrudeGeometry,
  LatheGeometry,
  MathUtils,
  Shape,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  type Group,
} from 'three';

export interface PerfumeBottle3DProps {
  productName: string;
  brandName?: string;
  concentrationLabel?: string;
  liquidColor?: string;
  liquidAttenuation?: string;
  capStyle?: 'obsidian' | 'champagne';
  pointerRef?: MutableRefObject<{ x: number; y: number }>;
  /** Scroll-driven progress in [0, 1] for the 7-scene storytelling choreography */
  storyProgressRef?: MutableRefObject<number>;
  /** Base scale multiplier (smaller on mobile viewports) */
  scale?: number;
  /** Gentle continuous rotation when idle */
  autoRotate?: boolean;
}

function createRoundedRectShape(width: number, height: number, radius: number): Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const shape = new Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

interface LabelTextures {
  map: CanvasTexture;
  bumpMap: CanvasTexture;
}

function drawCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, fill: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = fill;
  // Subtle luxury 8-point geometric star crest (two overlapping diamonds)
  for (const rot of [0, Math.PI / 4]) {
    ctx.save();
    ctx.rotate(rot);
    const s = rot === 0 ? size : size * 0.78;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.52, -s * 0.52);
    ctx.lineTo(s, 0);
    ctx.lineTo(s * 0.52, s * 0.52);
    ctx.lineTo(0, s);
    ctx.lineTo(-s * 0.52, s * 0.52);
    ctx.lineTo(-s, 0);
    ctx.lineTo(-s * 0.52, -s * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  spacing: number,
) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth = widths.reduce((sum, cw) => sum + cw, 0) + spacing * Math.max(0, chars.length - 1);
  let x = cx - totalWidth / 2;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + spacing;
  }
}

function createLabelTextures(
  productName: string,
  brandName: string,
  concentrationLabel: string,
): LabelTextures | null {
  try {
    const w = 1024;
    const h = 1160;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = w;
    bumpCanvas.height = h;
    const bCtx = bumpCanvas.getContext('2d');

    if (ctx && bCtx) {
      // Base cotton-ivory stock (matte warm paper)
      ctx.fillStyle = '#F7F1E5';
      ctx.fillRect(0, 0, w, h);

      // Subtle vignette along label edges so it reads physically adhered to the flacon
      const edgeGrad = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, h * 0.62);
      edgeGrad.addColorStop(0, 'rgba(255, 252, 244, 0.28)');
      edgeGrad.addColorStop(1, 'rgba(196, 178, 146, 0.22)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, w, h);

      // Neutral bump base height
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, w, h);

      // Fine deterministic cotton fiber grain on both albedo and bump map
      let seed = 1337;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 2400; i++) {
        const gx = rand() * w;
        const gy = rand() * h;
        const gw = 1.5 + rand() * 3.5;
        const gh = 1 + rand() * 2;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(184,154,104,0.045)' : 'rgba(28,23,18,0.025)';
        ctx.fillRect(gx, gy, gw, gh);
        bCtx.fillStyle = i % 2 === 0 ? 'rgba(148,148,148,0.35)' : 'rgba(108,108,108,0.35)';
        bCtx.fillRect(gx, gy, gw, gh);
      }

      // Outer and inner champagne-gold embossed border frame
      ctx.strokeStyle = '#B89452';
      ctx.lineWidth = 8;
      ctx.strokeRect(48, 48, w - 96, h - 96);
      ctx.strokeStyle = 'rgba(184, 148, 82, 0.65)';
      ctx.lineWidth = 3;
      ctx.strokeRect(72, 72, w - 144, h - 144);

      bCtx.strokeStyle = '#E8E8E8';
      bCtx.lineWidth = 9;
      bCtx.strokeRect(48, 48, w - 96, h - 96);
      bCtx.strokeStyle = '#D4D4D4';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(72, 72, w - 144, h - 144);

      // Subtle corner diamond accents inside border
      const cornerOff = 104;
      for (const [cx, cy] of [
        [cornerOff, cornerOff],
        [w - cornerOff, cornerOff],
        [cornerOff, h - cornerOff],
        [w - cornerOff, h - cornerOff],
      ]) {
        ctx.fillStyle = '#B89452';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10);
        ctx.lineTo(cx + 10, cy);
        ctx.lineTo(cx, cy + 10);
        ctx.lineTo(cx - 10, cy);
        ctx.closePath();
        ctx.fill();

        bCtx.fillStyle = '#EAEAEA';
        bCtx.beginPath();
        bCtx.moveTo(cx, cy - 10);
        bCtx.lineTo(cx + 10, cy);
        bCtx.lineTo(cx, cy + 10);
        bCtx.lineTo(cx - 10, cy);
        bCtx.closePath();
        bCtx.fill();
      }

      // Top Arabian 8-point geometric crest emblem (embossed gold)
      drawCrest(ctx, w / 2, 168, 28, '#B89452');
      drawCrest(ctx, w / 2, 168, 12, '#F7F1E5');
      drawCrest(bCtx, w / 2, 168, 28, '#F0F0F0');

      // Primary Hero Brand Name: ARABIAN KENZ (physically debossed / letterpress effect)
      const heroWords = brandName.trim().toUpperCase().split(/\s+/);
      const drawEngravedLine = (
        text: string,
        y: number,
        font: string,
        tracking: number,
        inkColor: string,
      ) => {
        ctx.font = font;
        bCtx.font = font;

        // Subtle warm paper highlight on lower-right edge (physical letterpress impression)
        ctx.fillStyle = 'rgba(255, 253, 248, 0.85)';
        drawSpacedText(ctx, text, w / 2 + 2, y + 2.5, tracking);

        // Subtle recessed ink shadow on upper-left edge
        ctx.fillStyle = 'rgba(110, 86, 46, 0.22)';
        drawSpacedText(ctx, text, w / 2 - 1.5, y - 1.5, tracking);

        // Primary rich printed/engraved pigment
        ctx.fillStyle = inkColor;
        drawSpacedText(ctx, text, w / 2, y, tracking);

        // Debossed groove in bump map (catches directional studio light during rotation)
        bCtx.fillStyle = '#2B2B2B';
        drawSpacedText(bCtx, text, w / 2, y, tracking);
      };

      if (heroWords.length >= 2) {
        drawEngravedLine(
          heroWords[0],
          392,
          '600 124px "Cormorant Garamond", Georgia, serif',
          14,
          '#110E0B',
        );
        drawEngravedLine(
          heroWords.slice(1).join(' '),
          548,
          '600 144px "Cormorant Garamond", Georgia, serif',
          22,
          '#110E0B',
        );
      } else {
        drawEngravedLine(
          heroWords[0] || 'ARABIAN KENZ',
          468,
          '600 120px "Cormorant Garamond", Georgia, serif',
          14,
          '#110E0B',
        );
      }

      // Elegant hairline gold rule with central diamond
      ctx.fillStyle = '#B89452';
      ctx.fillRect(w / 2 - 220, 624, 192, 3.5);
      ctx.fillRect(w / 2 + 28, 624, 192, 3.5);
      ctx.beginPath();
      ctx.moveTo(w / 2, 613);
      ctx.lineTo(w / 2 + 12, 625.5);
      ctx.lineTo(w / 2, 638);
      ctx.lineTo(w / 2 - 12, 625.5);
      ctx.closePath();
      ctx.fill();

      bCtx.fillStyle = '#DCDCDC';
      bCtx.fillRect(w / 2 - 220, 624, 192, 4);
      bCtx.fillRect(w / 2 + 28, 624, 192, 4);

      // Subtle fragrance subtitle / edition line
      ctx.font = '600 34px "JetBrains Mono", monospace';
      bCtx.font = '600 34px "JetBrains Mono", monospace';
      ctx.fillStyle = '#7D5E2A';
      drawSpacedText(ctx, 'FINE PERFUMERY', w / 2, 706, 9);
      bCtx.fillStyle = '#4A4A4A';
      drawSpacedText(bCtx, 'FINE PERFUMERY', w / 2, 706, 9);

      // Product name (cleanly wrapped)
      const cleanName = productName.replace(/Eau de Parfum|Eau de Toilette|Extrait/gi, '').trim();
      const words = cleanName.split(/\s+/);
      let line1 = '';
      let line2 = '';
      for (const word of words) {
        if ((line1 + ' ' + word).trim().length <= 18) {
          line1 = (line1 + ' ' + word).trim();
        } else {
          line2 = (line2 + ' ' + word).trim();
        }
      }
      drawEngravedLine(
        line1.toUpperCase(),
        816,
        '600 62px "Cormorant Garamond", Georgia, serif',
        8,
        '#1A1510',
      );
      if (line2) {
        drawEngravedLine(
          line2.toUpperCase(),
          886,
          '600 62px "Cormorant Garamond", Georgia, serif',
          8,
          '#1A1510',
        );
      }

      // Concentration footer
      ctx.font = '600 34px "JetBrains Mono", monospace';
      bCtx.font = '600 34px "JetBrains Mono", monospace';
      ctx.fillStyle = '#14110E';
      drawSpacedText(ctx, concentrationLabel.toUpperCase(), w / 2, line2 ? 992 : 956, 8);
      bCtx.fillStyle = '#404040';
      drawSpacedText(bCtx, concentrationLabel.toUpperCase(), w / 2, line2 ? 992 : 956, 8);
    }

    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 8;

    const bumpMap = new CanvasTexture(bumpCanvas);
    bumpMap.anisotropy = 8;

    return { map, bumpMap };
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[MYG Perfume 3D] Label texture fallback:', err);
    }
    return null;
  }
}

/**
 * Fully procedural luxury 3D perfume bottle built with Three.js geometry & PBR materials.
 */
export function PerfumeBottle3D({
  productName,
  brandName = 'ARABIAN KENZ',
  concentrationLabel = 'Eau de Parfum',
  liquidColor = '#CF8A2A',
  liquidAttenuation = '#8C4E0E',
  capStyle = 'obsidian',
  pointerRef,
  storyProgressRef,
  scale = 1,
  autoRotate = true,
}: PerfumeBottle3DProps) {
  const groupRef = useRef<Group>(null);
  const liquidRef = useRef<Group>(null);
  const [geometries, setGeometries] = useState<{
    glassBody: ExtrudeGeometry;
    glassBase: ExtrudeGeometry;
    liquidBody: ExtrudeGeometry;
    metallicNeck: LatheGeometry;
    capBody: ExtrudeGeometry;
    dipTube: TubeGeometry;
  } | null>(null);
  const [labelTextures, setLabelTextures] = useState<LabelTextures | null>(null);

  useEffect(() => {
    // Outer crystal glass flacon (rounded rectangle extruded with beveled edges)
    const bodyShape = createRoundedRectShape(1.56, 1.98, 0.24);
    const glassBody = new ExtrudeGeometry(bodyShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.11,
      bevelSegments: 8,
      curveSegments: 24,
    });
    glassBody.center();

    // Heavy glass bottom punt inside base
    const baseShape = createRoundedRectShape(1.48, 0.32, 0.12);
    const glassBase = new ExtrudeGeometry(baseShape, {
      depth: 0.68,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 5,
      curveSegments: 16,
    });
    glassBase.center();

    // Inner amber perfume liquid block
    const liquidShape = createRoundedRectShape(1.36, 1.38, 0.17);
    const liquidBody = new ExtrudeGeometry(liquidShape, {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.06,
      bevelSegments: 6,
      curveSegments: 18,
    });
    liquidBody.center();

    // Stepped luxury metallic collar & spray neck (LatheGeometry)
    const neckPoints = [
      new Vector2(0.01, 0),
      new Vector2(0.42, 0),
      new Vector2(0.42, 0.08),
      new Vector2(0.36, 0.11),
      new Vector2(0.36, 0.22),
      new Vector2(0.32, 0.24),
      new Vector2(0.32, 0.42),
      new Vector2(0.24, 0.44),
      new Vector2(0.24, 0.54),
      new Vector2(0.01, 0.54),
    ];
    const metallicNeck = new LatheGeometry(neckPoints, 48);

    // Sculpted chamfered magnetic cap
    const capShape = createRoundedRectShape(0.76, 0.72, 0.18);
    const capBody = new ExtrudeGeometry(capShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 6,
      curveSegments: 18,
    });
    capBody.center();

    // Curved atomizer dip tube inside liquid cavity
    const tubeCurve = new CatmullRomCurve3([
      new Vector3(0, 0.92, 0),
      new Vector3(0.02, 0.32, 0.01),
      new Vector3(0.08, -0.3, -0.02),
      new Vector3(0.18, -0.78, -0.04),
    ]);
    const dipTube = new TubeGeometry(tubeCurve, 24, 0.024, 12, false);

    const next = { glassBody, glassBase, liquidBody, metallicNeck, capBody, dipTube };
    setGeometries(next);

    return () => {
      next.glassBody.dispose();
      next.glassBase.dispose();
      next.liquidBody.dispose();
      next.metallicNeck.dispose();
      next.capBody.dispose();
      next.dipTube.dispose();
    };
  }, []);

  useEffect(() => {
    let active = true;
    let current = createLabelTextures(productName, brandName, concentrationLabel);
    setLabelTextures(current);

    // Re-render once web fonts finish loading so Cormorant Garamond renders crisp
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        const upgraded = createLabelTextures(productName, brandName, concentrationLabel);
        if (!upgraded) return;
        const prev = current;
        current = upgraded;
        setLabelTextures(upgraded);
        prev?.map.dispose();
        prev?.bumpMap.dispose();
      });
    }

    return () => {
      active = false;
      current?.map.dispose();
      current?.bumpMap.dispose();
    };
  }, [productName, brandName, concentrationLabel]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef?.current.x ?? 0;
    const py = pointerRef?.current.y ?? 0;
    const p = storyProgressRef?.current ?? 0;

    // Coordinated 7-scene scroll rotation:
    // 0.00-0.15: hero centered
    // 0.15-0.38: smooth ~180deg spin to inspect glass & liquid
    // 0.38-0.80: slow dignified showcase angle back around
    // 0.80-1.00: settles cleanly at heroic 3/4 front label presentation
    let scrollRotY = 0;
    let scrollRotX = 0.04;
    let scrollScale = scale;

    if (p > 0.001) {
      if (p < 0.36) {
        const local = MathUtils.smoothstep(p, 0.08, 0.36);
        scrollRotY = local * Math.PI;
        scrollRotX = 0.04 + Math.sin(local * Math.PI) * 0.14;
      } else if (p < 0.72) {
        const local = MathUtils.smoothstep(p, 0.36, 0.72);
        scrollRotY = Math.PI + local * Math.PI;
        scrollRotX = 0.04 - Math.sin(local * Math.PI) * 0.08;
      } else {
        // Settle cleanly at hero front-3/4 angle showcasing MYG label & amber bevels
        scrollRotY = Math.PI * 2;
        scrollRotX = 0.05;
      }

      // Subtle close-up scale pulse in Scene 3
      const zoomPulse = Math.sin(MathUtils.clamp((p - 0.26) / 0.32, 0, 1) * Math.PI);
      scrollScale = scale * (1 + zoomPulse * 0.09);
    }

    const idleDrift = autoRotate && p < 0.02 ? Math.sin(t * 0.36) * 0.24 : 0;
    const targetRotY = -0.18 + scrollRotY + idleDrift + px * 0.32;
    const targetRotX = scrollRotX + Math.cos(t * 0.42) * 0.03 - py * 0.18;
    const targetRotZ = -px * 0.045;

    const damp = 1 - Math.exp(-4.2 * dt);
    group.rotation.y = MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.x = MathUtils.lerp(group.rotation.x, targetRotX, damp);
    group.rotation.z = MathUtils.lerp(group.rotation.z, targetRotZ, damp);
    group.scale.setScalar(MathUtils.lerp(group.scale.x, scrollScale, damp));

    // Subtle luxury levitation
    group.position.y = Math.sin(t * 0.78) * 0.065 - 0.12;

    // Gentle liquid meniscus sway
    if (liquidRef.current) {
      liquidRef.current.rotation.z = Math.sin(t * 1.15) * 0.015 - px * 0.025;
      liquidRef.current.rotation.x = Math.cos(t * 0.9) * 0.01 + py * 0.02;
    }
  });

  const isGoldCap = capStyle === 'champagne';

  if (!geometries) return null;

  return (
    <group ref={groupRef} scale={scale} position={[0, -0.12, 0]}>
      {/* Internal atomizer dip tube */}
      <mesh geometry={geometries.dipTube}>
        <meshPhysicalMaterial
          color="#FBF6EC"
          transparent
          opacity={0.42}
          roughness={0.14}
          metalness={0.1}
          clearcoat={0.6}
          depthWrite={false}
        />
      </mesh>

      {/* Rich amber / golden perfume liquid (crisp depth across all GPUs) */}
      <group ref={liquidRef} position={[0, -0.1, 0]}>
        <mesh geometry={geometries.liquidBody}>
          <meshPhysicalMaterial
            color={liquidColor}
            emissive={liquidAttenuation}
            emissiveIntensity={0.28}
            transparent
            opacity={0.86}
            roughness={0.1}
            metalness={0.08}
            ior={1.36}
            clearcoat={0.85}
            clearcoatRoughness={0.06}
            envMapIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Heavy thick crystal glass bottom punt */}
      <mesh geometry={geometries.glassBase} position={[0, -0.88, 0]}>
        <meshPhysicalMaterial
          color="#F5E9D3"
          transparent
          opacity={0.42}
          roughness={0.08}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.04}
          depthWrite={false}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* Outer transparent beveled crystal glass flacon */}
      <mesh geometry={geometries.glassBody} castShadow receiveShadow renderOrder={2}>
        <meshPhysicalMaterial
          color="#FFFBF2"
          transparent
          opacity={0.22}
          roughness={0.04}
          metalness={0.12}
          ior={1.52}
          reflectivity={1}
          clearcoat={1}
          clearcoatRoughness={0.03}
          depthWrite={false}
          envMapIntensity={2.4}
        />
      </mesh>

      {/* Champagne gold stepped neck & atomizer collar */}
      <mesh geometry={geometries.metallicNeck} position={[0, 1.09, 0]} castShadow>
        <meshStandardMaterial color="#D4B374" metalness={0.94} roughness={0.2} envMapIntensity={1.4} />
      </mesh>

      {/* Subtle gold shoulder trim plate */}
      <mesh position={[0, 1.11, 0]}>
        <cylinderGeometry args={[0.48, 0.51, 0.04, 48]} />
        <meshStandardMaterial color="#C9A96E" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Spray nozzle micro-accent */}
      <mesh position={[0, 1.56, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.042, 0.02, 20]} />
        <meshStandardMaterial color="#1A1714" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Sculpted magnetic cap (Matte Obsidian or Brushed Champagne Gold) */}
      <group position={[0, 1.66, 0]}>
        <mesh geometry={geometries.capBody} castShadow>
          <meshStandardMaterial
            color={isGoldCap ? '#C9A96E' : '#181614'}
            metalness={isGoldCap ? 0.92 : 0.35}
            roughness={isGoldCap ? 0.2 : 0.38}
            envMapIntensity={isGoldCap ? 1.45 : 0.9}
          />
        </mesh>

        {/* Gold collar band around cap base */}
        <mesh position={[0, -0.35, 0]}>
          <boxGeometry args={[0.84, 0.055, 0.78]} />
          <meshStandardMaterial color="#D7B779" metalness={0.94} roughness={0.18} />
        </mesh>

        {/* Top crown gold medallion */}
        <mesh position={[0, 0.435, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.018, 36]} />
          <meshStandardMaterial color="#D9BC84" metalness={0.96} roughness={0.16} />
        </mesh>
      </group>

      {/* Front-facing physically embossed ARABIAN KENZ luxury label */}
      <mesh position={[0, -0.02, 0.512]} renderOrder={3}>
        <planeGeometry args={[1.04, 1.18]} />
        <meshStandardMaterial
          key={labelTextures ? `label-tex-${labelTextures.map.uuid}` : 'label-solid'}
          map={labelTextures?.map ?? undefined}
          bumpMap={labelTextures?.bumpMap ?? undefined}
          bumpScale={0.018}
          color={labelTextures ? '#FFFFFF' : '#F6F0E6'}
          roughness={0.68}
          metalness={0.08}
        />
      </mesh>

      {/* Crisp thin gold backing border slightly raised behind label */}
      <mesh position={[0, -0.02, 0.506]} renderOrder={3}>
        <planeGeometry args={[1.09, 1.23]} />
        <meshStandardMaterial color="#C9A96E" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  );
}
