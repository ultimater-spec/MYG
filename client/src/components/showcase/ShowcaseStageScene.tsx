import { memo, Suspense, useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, type RootState } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { MathUtils, PerspectiveCamera, type Group } from 'three';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';
import { FlagshipMonolith } from '@/components/three/FlagshipMonolith';
import { ChronoWatch3D } from '@/components/three/ChronoWatch3D';
import { PerfumeBottle3D } from '@/components/perfume/PerfumeBottle3D';
import { PerfumeParticles } from '@/components/perfume/PerfumeParticles';
import { AccessoriesCollection3D } from '@/components/three/AccessoriesCollection3D';
import { attachWebGLContextHandlers, isWebGLAvailable } from '@/lib/webgl';

interface StageDirectorProps {
  progressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
}

/** Smoothly calculates enter/hold/exit weight (0..1) inside [start, end] */
function chapterWeight(p: number, start: number, end: number, feather = 0.08): number {
  const fadeIn = MathUtils.smoothstep(p, start - feather, start + feather * 0.65);
  const fadeOut = 1 - MathUtils.smoothstep(p, end - feather * 0.65, end + feather);
  return MathUtils.clamp(fadeIn * fadeOut, 0, 1);
}

function StageDirector({ progressRef, pointerRef }: StageDirectorProps) {
  const phoneWrapRef = useRef<Group>(null);
  const watchWrapRef = useRef<Group>(null);
  const perfumeWrapRef = useRef<Group>(null);
  const accWrapRef = useRef<Group>(null);
  const dummyProgressRef = useRef<number>(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = progressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const damp = 1 - Math.exp(-5.5 * dt);

    // Responsive camera framing derived from actual canvas aspect ratio
    // so every 3D product stays fully visible and centered across phones, tablets, and desktops.
    const { width, height } = state.size;
    const aspect = height > 0 ? width / height : 1;
    const isNarrow = width < 480 || aspect < 0.92;
    const isPortraitTablet = !isNarrow && aspect < 1.15;

    const baseFov = isNarrow ? 39 : isPortraitTablet ? 37 : 35;
    const baseZ = isNarrow
      ? MathUtils.clamp(6.9 + (1 - Math.min(aspect, 1)) * 2.1, 6.9, 7.8)
      : isPortraitTablet
        ? 6.65
        : 6.35;
    const productFitScale = isNarrow ? 0.9 : isPortraitTablet ? 0.94 : 1;

    if (state.camera instanceof PerspectiveCamera && Math.abs(state.camera.fov - baseFov) > 0.1) {
      state.camera.fov = MathUtils.lerp(state.camera.fov, baseFov, damp);
      state.camera.updateProjectionMatrix();
    }

    // Subtle camera dolly breathing across chapter transitions
    const chapterWave = Math.sin(p * Math.PI * 3);
    const targetZ = baseZ + chapterWave * (isNarrow ? 0.25 : 0.35);
    const parallaxX = isNarrow ? 0.22 : 0.32;
    const parallaxY = isNarrow ? 0.12 : 0.16;
    state.camera.position.z = MathUtils.lerp(state.camera.position.z, targetZ, damp);
    state.camera.position.x = MathUtils.lerp(state.camera.position.x, px * parallaxX, damp);
    state.camera.position.y = MathUtils.lerp(state.camera.position.y, 0.12 - py * parallaxY, damp);
    state.camera.lookAt(0, 0, 0);

    // 1. MOBILES: 0.00 -> 0.24
    const wPhone = chapterWeight(p, -0.1, 0.22, 0.085);
    if (phoneWrapRef.current) {
      phoneWrapRef.current.visible = wPhone > 0.015;
      phoneWrapRef.current.scale.setScalar(MathUtils.lerp(0.62, 0.96, wPhone) * productFitScale);
      phoneWrapRef.current.position.y = MathUtils.lerp(-1.1, 0, wPhone) + (p > 0.18 ? (p - 0.18) * 6.5 : 0);
      phoneWrapRef.current.rotation.y = p * Math.PI * 3.0;
    }

    // 2. WATCHES: 0.24 -> 0.49
    const wWatch = chapterWeight(p, 0.24, 0.48, 0.085);
    if (watchWrapRef.current) {
      watchWrapRef.current.visible = wWatch > 0.015;
      watchWrapRef.current.scale.setScalar(MathUtils.lerp(0.56, 0.78, wWatch) * productFitScale);
      const localW = MathUtils.clamp((p - 0.2) / 0.32, 0, 1);
      watchWrapRef.current.position.y = (0.5 - localW) * -0.9;
      watchWrapRef.current.rotation.y = (localW - 0.5) * 0.95 + px * 0.25;
    }

    // 3. PERFUMES: 0.50 -> 0.74
    const wPerfume = chapterWeight(p, 0.51, 0.74, 0.085);
    if (perfumeWrapRef.current) {
      perfumeWrapRef.current.visible = wPerfume > 0.015;
      perfumeWrapRef.current.scale.setScalar(MathUtils.lerp(0.56, 0.84, wPerfume) * productFitScale);
      const localP = MathUtils.clamp((p - 0.46) / 0.32, 0, 1);
      perfumeWrapRef.current.position.y = (0.5 - localP) * -0.8;
      perfumeWrapRef.current.rotation.y = -0.18 + (localP - 0.5) * 0.9 + px * 0.25;
    }

    // 4. ACCESSORIES: 0.76 -> 1.00
    const wAcc = chapterWeight(p, 0.76, 1.15, 0.085);
    if (accWrapRef.current) {
      accWrapRef.current.visible = wAcc > 0.015;
      accWrapRef.current.scale.setScalar(MathUtils.lerp(0.62, 0.98, wAcc) * (isNarrow ? 0.86 : productFitScale));
      const localA = MathUtils.clamp((p - 0.72) / 0.28, 0, 1);
      accWrapRef.current.position.y = (1 - localA) * -1.0;
      accWrapRef.current.rotation.y = -0.4 + localA * 0.55 + px * 0.28;
    }
  });

  return (
    <>
      <group ref={phoneWrapRef}>
        <FlagshipMonolith pointerRef={pointerRef} scrollProgressRef={dummyProgressRef} scale={1} />
      </group>

      <group ref={watchWrapRef} visible={false}>
        <ChronoWatch3D pointerRef={pointerRef} scrollProgressRef={dummyProgressRef} scale={1} />
      </group>

      <group ref={perfumeWrapRef} visible={false}>
        <PerfumeBottle3D
          productName="Signature Reserve"
          brandName="ARABIAN KENZ"
          concentrationLabel="Eau de Parfum"
          liquidColor="#CF8A2A"
          liquidAttenuation="#8C4E0E"
          capStyle="obsidian"
          pointerRef={pointerRef}
          storyProgressRef={dummyProgressRef}
          scale={1}
          autoRotate={false}
        />
      </group>

      <group ref={accWrapRef} visible={false}>
        <AccessoriesCollection3D scale={1} />
      </group>
    </>
  );
}

const StageEnvironment = memo(function StageEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer
        form="rect"
        intensity={2.9}
        position={[0, 6, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[10, 4, 1]}
        color="#FFF9EE"
      />
      <Lightformer
        form="rect"
        intensity={3.4}
        position={[-5.5, 0.8, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[1.5, 8, 1]}
        color="#FFFFFF"
      />
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[5.5, 0.5, 1.5]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[1.8, 7.5, 1]}
        color="#E8D5B0"
      />
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[0, 0, -5]}
        scale={[5.5, 5.5, 1]}
        color="#C9A96E"
      />
      <Lightformer
        form="rect"
        intensity={0.9}
        position={[0, -4.5, 1]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[9, 4, 1]}
        color="#8B8275"
      />
    </Environment>
  );
});

interface ShowcaseStageSceneProps {
  progressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  fallbackImage: string;
  isLightBg: boolean;
  isMobile?: boolean;
}

const ShowcaseStageScene = memo(function ShowcaseStageScene({
  progressRef,
  pointerRef,
  fallbackImage,
  isLightBg,
  isMobile = false,
}: ShowcaseStageSceneProps) {
  const [webglReady] = useState<boolean>(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);
  const cleanupContextRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  const handleCreated = useCallback(({ gl }: RootState) => {
    cleanupContextRef.current?.();
    cleanupContextRef.current = attachWebGLContextHandlers(
      gl.domElement,
      () => {
        if (mountedRef.current) setContextLost(true);
      },
      () => {
        if (mountedRef.current) setContextLost(false);
      },
    );
  }, []);

  const fallback = (
    <img
      src={fallbackImage}
      alt="MYG Showcase Product"
      className="h-full w-full object-contain p-8"
    />
  );

  if (!webglReady || contextLost) {
    return <div className="relative h-full w-full">{fallback}</div>;
  }

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="relative h-full w-full" style={{ touchAction: 'pan-y' }}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.12, isMobile ? 7.2 : 6.35], fov: isMobile ? 39 : 35, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
            preserveDrawingBuffer: false,
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={handleCreated}
        >
          <ambientLight intensity={isLightBg ? 0.65 : 0.4} color="#FFF8EC" />
          <directionalLight
            position={[4.8, 6.2, 5.2]}
            intensity={isLightBg ? 1.85 : 2.1}
            color="#FFF4DF"
            castShadow
            shadow-mapSize={[512, 512]}
          />
          <directionalLight position={[-5.2, 2.2, -2]} intensity={1.35} color="#C9A96E" />
          <directionalLight position={[3, -3, -3.5]} intensity={0.95} color="#E8E8E4" />

          <StageEnvironment />

          <Suspense fallback={null}>
            <StageDirector progressRef={progressRef} pointerRef={pointerRef} />
            <PerfumeParticles count={isMobile ? 36 : 56} spread={isMobile ? 4.8 : 5.8} color="#C9A96E" />
            <ContactShadows
              frames={1}
              resolution={256}
              position={[0, -1.78, 0]}
              opacity={isLightBg ? 0.3 : 0.5}
              scale={6.8}
              blur={2.6}
              far={4.4}
              color="#14110E"
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
});

export default ShowcaseStageScene;
