import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DeveloperModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Simple geometric shapes representing a space theme */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#4f46e5" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.8, 32]} />
        <meshStandardMaterial color="#818cf8" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>
      
      {/* Orbiting small spheres */}
      <mesh position={[2 * Math.cos(Date.now() * 0.001), 0, 2 * Math.sin(Date.now() * 0.001)]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#c7d2fe" emissive="#4f46e5" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}