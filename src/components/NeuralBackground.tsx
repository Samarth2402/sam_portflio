"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function AINeuralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 130;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so hydration/re-renders are stable
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 37.719) * 43758.5453;
      const u = seed1 - Math.floor(seed1);
      const v = seed2 - Math.floor(seed2);
      const w = seed3 - Math.floor(seed3);

      const r = 2.2 + u * 1.4;
      const theta = v * Math.PI * 2;
      const phi = Math.acos(2 * w - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.x = state.clock.elapsedTime * 0.04;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.07;

    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const maxScroll =
      typeof document !== "undefined"
        ? document.body.scrollHeight - window.innerHeight
        : 1;
    const scrollProgress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      scrollProgress * 1.4,
      0.08
    );

    const scale = THREE.MathUtils.lerp(1, 1.35, scrollProgress);
    groupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshStandardMaterial
          color="#111"
          wireframe
          emissive="#2ED9A0"
          emissiveIntensity={0.65}
          transparent
          opacity={0.18}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.3, 2]} />
        <meshStandardMaterial color="#07090C" roughness={0.25} metalness={0.8} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#8B5CF6"
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function NeuralBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-65"
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[10, 10, 5]} intensity={1.8} />
        <pointLight position={[-10, -10, -5]} intensity={0.9} color="#8B5CF6" />

        <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.4}>
          <AINeuralCore />
        </Float>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
