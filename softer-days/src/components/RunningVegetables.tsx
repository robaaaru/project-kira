'use client';

import { Canvas } from '@react-three/fiber';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';

function CuteVegetable({ position, type }: { position: number; type: 'tomato' | 'carrot' | 'pepper' | 'cucumber' }) {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!groupRef.current) return;

    const animate = () => {
      if (groupRef.current) {
        groupRef.current.rotation.y += 0.01;
        groupRef.current.position.y = Math.sin(Date.now() * 0.002) * 0.3;
      }
      requestAnimationFrame(animate);
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  const getVegetable = () => {
    switch (type) {
      case 'tomato':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.35, 32, 32]} />
              <meshStandardMaterial color="#FF5757" metalness={0.2} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.15, 0.1, 0.3, 8]} />
              <meshStandardMaterial color="#2D6A4F" />
            </mesh>
            <mesh position={[0.1, 0.55, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#40916C" />
            </mesh>
          </group>
        );

      case 'carrot':
        return (
          <group>
            <mesh position={[0, 0, 0]} rotation={[0.5, 0, 0]}>
              <coneGeometry args={[0.2, 0.6, 16]} />
              <meshStandardMaterial color="#FFA500" metalness={0.1} roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.15, 8]} />
              <meshStandardMaterial color="#2D6A4F" />
            </mesh>
            <mesh position={[0.05, 0.45, 0]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial color="#40916C" />
            </mesh>
          </group>
        );

      case 'pepper':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.25, 32, 32]} scale={[1, 1.3, 1]} />
              <meshStandardMaterial color="#EF476F" metalness={0.2} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.1, 0.08, 0.2, 6]} />
              <meshStandardMaterial color="#2D6A4F" />
            </mesh>
          </group>
        );

      case 'cucumber':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <capsuleGeometry args={[0.15, 0.5, 8, 16]} />
              <meshStandardMaterial color="#7AC84F" metalness={0.15} roughness={0.8} />
            </mesh>
            <mesh position={[-0.12, -0.1, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#5A9D3F" />
            </mesh>
            <mesh position={[0.12, 0.1, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#5A9D3F" />
            </mesh>
            <mesh position={[-0.08, 0.15, 0]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#5A9D3F" />
            </mesh>
          </group>
        );

      default:
        return null;
    }
  };

  return (
    <group ref={groupRef} position={[position, 0, 0]}>
      {getVegetable()}
    </group>
  );
}

function VegetableScene() {
  const positions = [-3, -1.5, 0, 1.5, 3];
  const types: Array<'tomato' | 'carrot' | 'pepper' | 'cucumber'> = ['tomato', 'carrot', 'pepper', 'cucumber'];

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      style={{ width: '100%', height: '120px', background: 'transparent' }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 5]} intensity={0.6} />
      <pointLight position={[-10, -10, 5]} intensity={0.4} />

      {positions.map((pos, idx) => (
        <CuteVegetable
          key={idx}
          position={pos}
          type={types[idx % types.length]}
        />
      ))}
    </Canvas>
  );
}

export default function RunningVegetables() {
  return (
    <div className="w-full h-[120px] flex items-center justify-center bg-gradient-to-t from-[#FDFAF6]/80 to-transparent pointer-events-none">
      <VegetableScene />
    </div>
  );
}
