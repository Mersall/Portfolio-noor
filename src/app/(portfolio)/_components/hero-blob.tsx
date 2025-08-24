'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Mesh, IcosahedronGeometry } from 'three';

function Knot() {
  const meshRef = useRef<Mesh<IcosahedronGeometry>>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#4B0082" roughness={0.3} metalness={0.5} wireframe />
    </mesh>
  );
}


export function HeroBlob() {
  return (
    <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Knot />
        </Canvas>
    </div>
  );
}
