import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import type { Group } from 'three';

interface AccessoriesCollection3DProps {
  scale?: number;
}

/**
 * Procedural 3D collection of luxury MYG mobile accessories:
 * wireless ANC earbuds case + twin earbuds + magnetic power bank + coiled braided cable ring.
 * Styled in deep charcoal, soft brushed silver, and champagne gold accents.
 */
export function AccessoriesCollection3D({ scale = 1 }: AccessoriesCollection3DProps) {
  const clusterRef = useRef<Group>(null);
  const budsRef = useRef<Group>(null);
  const bankRef = useRef<Group>(null);
  const cableRef = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (budsRef.current) {
      budsRef.current.position.y = 0.88 + Math.sin(t * 1.1) * 0.08;
      budsRef.current.rotation.y = Math.sin(t * 0.45) * 0.18;
    }
    if (bankRef.current) {
      bankRef.current.position.y = -0.1 + Math.sin(t * 0.9 + 1.2) * 0.06;
    }
    if (cableRef.current) {
      cableRef.current.rotation.z = t * 0.08;
      cableRef.current.position.y = -0.92 + Math.cos(t * 0.85) * 0.05;
    }
  });

  return (
    <group ref={clusterRef} scale={scale}>
      {/* Wireless ANC Earbuds Charging Case (upper left) */}
      <group position={[-0.78, 0.25, 0.22]} rotation={[0.16, 0.34, -0.06]}>
        <RoundedBox args={[1.08, 0.72, 0.48]} radius={0.18} smoothness={6} castShadow>
          <meshStandardMaterial color="#191817" metalness={0.42} roughness={0.38} />
        </RoundedBox>
        {/* Champagne gold hinge line */}
        <RoundedBox args={[1.095, 0.028, 0.495]} radius={0.01} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#C9A96E" metalness={0.92} roughness={0.22} />
        </RoundedBox>
        {/* Status LED dot */}
        <mesh position={[0, -0.04, 0.246]}>
          <sphereGeometry args={[0.022, 16, 16]} />
          <meshStandardMaterial color="#E8D5B0" emissive="#C9A96E" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Floating Twin Wireless Earbuds */}
      <group ref={budsRef} position={[-0.78, 0.88, 0.26]}>
        {[-0.28, 0.28].map((x, idx) => (
          <group
            key={idx}
            position={[x, 0, 0]}
            rotation={[0.25, idx === 0 ? 0.35 : -0.35, idx === 0 ? 0.18 : -0.18]}
          >
            {/* Earbud acoustic head */}
            <mesh castShadow>
              <sphereGeometry args={[0.155, 24, 24]} />
              <meshStandardMaterial color="#181715" metalness={0.55} roughness={0.26} />
            </mesh>
            {/* Soft silicone tip */}
            <mesh position={[idx === 0 ? 0.08 : -0.08, 0.02, -0.12]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.085, 0.065, 0.11, 18]} />
              <meshStandardMaterial color="#2C2A27" roughness={0.85} />
            </mesh>
            {/* Stem with champagne gold band */}
            <mesh position={[0, -0.22, 0.02]}>
              <cylinderGeometry args={[0.048, 0.036, 0.36, 18]} />
              <meshStandardMaterial color="#181715" metalness={0.62} roughness={0.24} />
            </mesh>
            <mesh position={[0, -0.36, 0.02]}>
              <cylinderGeometry args={[0.039, 0.039, 0.045, 18]} />
              <meshStandardMaterial color="#C9A96E" metalness={0.94} roughness={0.18} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Slim Anodized Magnetic Power Bank (right hero element) */}
      <group ref={bankRef} position={[0.74, -0.1, -0.06]} rotation={[-0.08, -0.36, 0.08]}>
        <RoundedBox args={[1.38, 2.02, 0.24]} radius={0.16} smoothness={6} castShadow>
          <meshStandardMaterial color="#C9C8C3" metalness={0.82} roughness={0.26} />
        </RoundedBox>
        {/* Front matte charcoal magnetic pad */}
        <RoundedBox args={[1.22, 1.84, 0.025]} radius={0.12} position={[0, 0, 0.118]}>
          <meshStandardMaterial color="#161513" metalness={0.25} roughness={0.58} />
        </RoundedBox>
        {/* Qi2 magnetic champagne gold induction ring */}
        <mesh position={[0, 0.12, 0.136]}>
          <torusGeometry args={[0.42, 0.024, 16, 48]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Alignment magnet bar */}
        <mesh position={[0, -0.52, 0.136]}>
          <boxGeometry args={[0.045, 0.26, 0.014]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Subtle bottom brushed USB-C port detail */}
        <mesh position={[0, -1.015, 0]}>
          <boxGeometry args={[0.2, 0.016, 0.06]} />
          <meshStandardMaterial color="#0A0A09" roughness={0.6} />
        </mesh>
      </group>

      {/* Coiled Braided Cable Ring (lower left balance) */}
      <group ref={cableRef} position={[-0.56, -0.92, -0.18]} rotation={[0.45, 0.15, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.56, 0.042, 18, 56]} />
          <meshStandardMaterial color="#1D1C1A" metalness={0.2} roughness={0.78} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.47, 0.036, 18, 56]} />
          <meshStandardMaterial color="#272522" metalness={0.2} roughness={0.78} />
        </mesh>
        {/* Champagne gold USB-C connector plugs */}
        <RoundedBox args={[0.14, 0.28, 0.09]} radius={0.025} position={[0.56, -0.14, 0.05]}>
          <meshStandardMaterial color="#C9A96E" metalness={0.92} roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.28, 0.09]} radius={0.025} position={[-0.47, -0.14, 0.05]}>
          <meshStandardMaterial color="#BDBCB6" metalness={0.88} roughness={0.24} />
        </RoundedBox>
      </group>
    </group>
  );
}

