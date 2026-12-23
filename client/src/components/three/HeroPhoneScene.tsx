import type { MutableRefObject } from 'react';
import { SceneCanvas } from './SceneCanvas';
import { FlagshipMonolith } from './FlagshipMonolith';

interface HeroPhoneSceneProps {
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef?: MutableRefObject<number>;
}

export default function HeroPhoneScene({
  pointerRef,
  scrollProgressRef,
}: HeroPhoneSceneProps) {
  return (
    <SceneCanvas
      tone="dark"
      cameraPosition={[0, 0.04, 6.35]}
      fov={34}
      className="h-full w-full"
      fallback={
        <img
          src="/images/showcase-new-phone-dark.jpg"
          alt="MYG Flagship Smartphone"
          className="h-full w-full object-contain p-6"
        />
      }
    >
      <FlagshipMonolith
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        scale={0.92}
      />
    </SceneCanvas>
  );
}
