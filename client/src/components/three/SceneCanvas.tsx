import { Canvas, type RootState } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { SceneErrorBoundary } from './SceneErrorBoundary';
import { attachWebGLContextHandlers, isWebGLAvailable } from '@/lib/webgl';
import { cn } from '@/lib/cn';

interface SceneCanvasProps {
  children: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  tone?: 'light' | 'dark';
  fallback?: ReactNode;
}

export function SceneCanvas({
  children,
  className,
  cameraPosition = [0, 0.12, 5.15],
  fov = 34,
  tone = 'light',
  fallback,
}: SceneCanvasProps) {
  const isDark = tone === 'dark';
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

  const renderFallback = () =>
    fallback ?? (
      <div className="flex h-full w-full items-center justify-center border border-myg-border bg-myg-surface text-xs font-mono uppercase tracking-widest text-myg-muted">
        MYG Studio View
      </div>
    );

  if (!webglReady || contextLost) {
    return <div className={cn('relative h-full w-full', className)}>{renderFallback()}</div>;
  }

  return (
    <SceneErrorBoundary fallback={renderFallback()}>
      <div className={cn('relative h-full w-full', className)}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
            preserveDrawingBuffer: false,
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={handleCreated}
        >
          {/* Key + restrained studio orange rim light (no muddy haze) */}
          <ambientLight intensity={isDark ? 0.35 : 0.48} />
          <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.85 : 1.35} color="#FFFFFF" />
          <directionalLight position={[-5, 2, -2]} intensity={isDark ? 1.2 : 0.6} color="#FF6A00" />
          <directionalLight position={[2, -3, -4]} intensity={isDark ? 0.9 : 0.35} color="#FF6A00" />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={isDark ? 2.8 : 2.2}
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 4, 1]}
              color="#FFFFFF"
            />
            <Lightformer
              form="rect"
              intensity={isDark ? 2.1 : 1.4}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[4, 8, 1]}
              color="#F5F5F5"
            />
            <Lightformer
              form="rect"
              intensity={isDark ? 4.2 : 2.0}
              color="#FF6A00"
              position={[5.5, 0.5, 1.2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[1.4, 6.5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={0.7}
              position={[0, -5, 1]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[8, 4, 1]}
              color={isDark ? '#262626' : '#FFFFFF'}
            />
          </Environment>

          <Suspense fallback={null}>
            {children}
            <ContactShadows
              frames={1}
              resolution={256}
              position={[0, -1.95, 0]}
              opacity={isDark ? 0.55 : 0.28}
              scale={6.5}
              blur={2.6}
              far={4.5}
              color={isDark ? '#000000' : '#111111'}
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
