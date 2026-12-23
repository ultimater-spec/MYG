import { Suspense, useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, type RootState } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { MathUtils } from 'three';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';
import { attachWebGLContextHandlers, isWebGLAvailable } from '@/lib/webgl';
import { PerfumeBottle3D, type PerfumeBottle3DProps } from './PerfumeBottle3D';
import { PerfumeParticles } from './PerfumeParticles';
import { StaticPerfumeFallback } from './StaticPerfumeFallback';

interface CameraRigProps {
  baseZ: number;
  storyProgressRef?: MutableRefObject<number>;
  pointerRef?: MutableRefObject<{ x: number; y: number }>;
}

function PerfumeCameraRig({ baseZ, storyProgressRef, pointerRef }: CameraRigProps) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = storyProgressRef?.current ?? 0;
    const px = pointerRef?.current.x ?? 0;
    const py = pointerRef?.current.y ?? 0;

    // Scene 3 smoothly dollies camera closer to showcase glass bevels & MYG label, then glides back
    const closeWave = Math.sin(MathUtils.clamp((p - 0.25) / 0.34, 0, 1) * Math.PI);
    const targetZ = baseZ - closeWave * 1.45;
    const targetX = px * 0.28;
    const targetY = 0.22 - py * 0.14;

    const damp = 1 - Math.exp(-4.0 * dt);
    state.camera.position.z = MathUtils.lerp(state.camera.position.z, targetZ, damp);
    state.camera.position.x = MathUtils.lerp(state.camera.position.x, targetX, damp);
    state.camera.position.y = MathUtils.lerp(state.camera.position.y, targetY, damp);
    state.camera.lookAt(0, 0.08, 0);
  });

  return null;
}

interface PerfumeSceneProps extends PerfumeBottle3DProps {
  particleCount?: number;
  cameraZ?: number;
  showParticles?: boolean;
  isLightStage?: boolean;
}

export default function PerfumeScene({
  particleCount = 72,
  cameraZ = 5.8,
  showParticles = true,
  isLightStage = false,
  ...bottleProps
}: PerfumeSceneProps) {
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

  if (!webglReady || contextLost) {
    return <StaticPerfumeFallback productName={bottleProps.productName} />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticPerfumeFallback productName={bottleProps.productName} />}>
      <div className="relative h-full w-full">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.22, cameraZ], fov: 34, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
            preserveDrawingBuffer: false,
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={handleCreated}
        >
          {/* Warm champagne studio lighting designed for physical glass refraction */}
          <ambientLight intensity={isLightStage ? 0.6 : 0.42} color="#FFF6E5" />
          <directionalLight
            position={[4.5, 6, 5]}
            intensity={isLightStage ? 1.8 : 2.1}
            color="#FFF4DF"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-5, 2.5, -2]} intensity={1.3} color="#D9B26F" />
          <pointLight position={[0, -0.5, 2.6]} intensity={0.8} distance={7} color="#E69A32" />

          <Environment resolution={256} frames={1}>
            {/* Overhead warm ivory softbox */}
            <Lightformer
              form="rect"
              intensity={3.0}
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 4, 1]}
              color="#FFF8EB"
            />
            {/* Tall left specular strip for crisp vertical glass highlight */}
            <Lightformer
              form="rect"
              intensity={3.6}
              position={[-5.2, 0.5, 2.2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[1.4, 8, 1]}
              color="#FFFFFF"
            />
            {/* Champagne gold right rim strip */}
            <Lightformer
              form="rect"
              intensity={3.4}
              position={[5.4, 0.8, 1.4]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[1.6, 7.5, 1]}
              color="#E8D1A1"
            />
            {/* Rear warm amber backlight to illuminate perfume liquid */}
            <Lightformer
              form="rect"
              intensity={2.8}
              position={[0, 0, -5]}
              scale={[5.5, 5.5, 1]}
              color="#D9983A"
            />
            {/* Ground warm bounce */}
            <Lightformer
              form="rect"
              intensity={0.9}
              position={[0, -4.5, 1]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[9, 4, 1]}
              color="#3A3126"
            />
          </Environment>

          <PerfumeCameraRig
            baseZ={cameraZ}
            storyProgressRef={bottleProps.storyProgressRef}
            pointerRef={bottleProps.pointerRef}
          />

          <Suspense fallback={null}>
            <PerfumeBottle3D {...bottleProps} />
            {showParticles && <PerfumeParticles count={particleCount} />}
            <ContactShadows
              frames={1}
              resolution={256}
              position={[0, -1.65, 0]}
              opacity={isLightStage ? 0.34 : 0.56}
              scale={6.4}
              blur={2.8}
              far={4}
              color="#140F0A"
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
