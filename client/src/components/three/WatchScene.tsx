import type { MutableRefObject } from 'react';
import { SceneCanvas } from './SceneCanvas';
import { ChronoWatch3D } from './ChronoWatch3D';

interface WatchSceneProps {
  scrollProgressRef?: MutableRefObject<number>;
  pointerRef?: MutableRefObject<{ x: number; y: number }>;
}

export default function WatchScene({ scrollProgressRef, pointerRef }: WatchSceneProps) {
  return (
    <SceneCanvas
      tone="light"
      cameraPosition={[0, 0.06, 6.1]}
      fov={34}
      className="h-full w-full"
      fallback={
        <img
          src="/images/cat-watches.jpg"
          alt="MYG Chronograph Watch"
          className="h-full w-full object-contain p-6"
        />
      }
    >
      <ChronoWatch3D
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        scale={0.96}
      />
    </SceneCanvas>
  );
}
