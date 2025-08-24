'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import { Mesh, ShaderMaterial, IcosahedronGeometry, Vector3 } from 'three';
import { Icosahedron } from '@react-three/drei';

const vertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    gl_FragColor = vec4(vec3(1.0), 1.0) * intensity;
  }
`;

function Blob() {
  const meshRef = useRef<Mesh<IcosahedronGeometry, ShaderMaterial>>(null);
  const uniforms = useMemo(() => ({
    u_time: { value: 0 },
    u_intensity: { value: 0.3 },
  }), []);

  useFrame((state) => {
    const { clock } = state;
    if (meshRef.current) {
      meshRef.current.material.uniforms.u_time.value = 0.4 * clock.getElapsedTime();
      
      const time = clock.getElapsedTime();
      const positions = meshRef.current.geometry.attributes.position as any;
      const originalPositions = meshRef.current.geometry.userData.originalPositions;

      for (let i = 0; i < positions.count; i++) {
        const p = new Vector3().fromBufferAttribute(originalPositions, i);
        
        const noise = 0.4 * Math.sin(p.x * 2 + time * 1.5) + 0.5 * Math.sin(p.y * 3 + time * 1.2) + 0.2 * Math.sin(p.z * 4 + time * 1.1);

        p.addScaledVector(p.clone().normalize(), noise);

        positions.setXYZ(i, p.x, p.y, p.z);
      }
      positions.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();
    }
  });

  const geometry = useMemo(() => {
    const geo = new IcosahedronGeometry(2, 64);
    geo.userData.originalPositions = geo.attributes.position.clone();
    return geo;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        wireframe={false}
      />
    </mesh>
  );
}


export function HeroBlob() {
  return (
    <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
            <Blob />
        </Canvas>
    </div>
  );
}
