'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils, Mesh } from 'three';
import { Icosahedron } from '@react-three/drei';

function Blob() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
        meshRef.current.rotation.x += delta * 0.1;
        meshRef.current.rotation.y += delta * 0.1;

        const time = state.clock.getElapsedTime();
        const positions = meshRef.current.geometry.attributes.position;
        const tempPosition = new (positions.array.constructor as new (len: number) => any)(positions.count * 3);

        for (let i = 0; i < positions.count; i++) {
            const ix = i * 3;
            const iy = i * 3 + 1;
            const iz = i * 3 + 2;

            const x = positions.getX(i);
            const y = positions.getY(i);
            const z = positions.getZ(i);

            const noise = 0.2 * Math.sin(x * 2 + time) + 0.1 * Math.sin(y*2 + time);
            
            tempPosition[ix] = x * (1 + noise);
            tempPosition[iy] = y * (1 + noise);
            tempPosition[iz] = z * (1 + noise);
        }

        positions.array = tempPosition;
        positions.needsUpdate = true;
        meshRef.current.geometry.computeVertexNormals();
    }
  });

  return (
    <Icosahedron args={[2, 8]} ref={meshRef}>
      <meshStandardMaterial color="#222222" metalness={0.6} roughness={0.2} />
    </Icosahedron>
  );
}


export function HeroBlob() {
  return (
    <div className="absolute inset-0 z-0 opacity-50">
        <Canvas camera={{ position: [0, 0, 7] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <directionalLight position={[-10, -10, -5]} intensity={0.5} />
            <Blob />
        </Canvas>
    </div>
  );
}
