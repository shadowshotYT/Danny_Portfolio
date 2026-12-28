
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Reactor() {
  const coreRef = useRef<THREE.Mesh | null>(null);
  const innerRingRef = useRef<THREE.Group | null>(null);
  const outerRingRef = useRef<THREE.Group | null>(null);
  const satelliteRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.3;
      coreRef.current.rotation.x += delta * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += delta * 0.4;
      innerRingRef.current.rotation.z += delta * 0.25;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.2;
      outerRingRef.current.rotation.x += delta * 0.12;
    }

    if (satelliteRef.current) {
      satelliteRef.current.rotation.y += delta * 0.5;
      satelliteRef.current.rotation.z += delta * 0.25;
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.4,
      0.025
    );

    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.3,
      0.025
    );

    state.camera.lookAt(0, 0, 0);
  });

  return (
    <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.25}>
      <group>
        {/* Central energy sphere */}
        <mesh scale={0.82}>
          <icosahedronGeometry args={[1, 5]} />
          <meshStandardMaterial
            color="#062b45"
            emissive="#00bfff"
            emissiveIntensity={2.5}
            metalness={0.7}
            roughness={0.15}
          />
        </mesh>

        {/* Rotating energy shell */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.12, 3]} />
          <meshBasicMaterial
            color="#00e5ff"
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Inner geometric structure */}
        <mesh scale={1.25}>
          <octahedronGeometry args={[0.85, 2]} />
          <meshBasicMaterial
            color="#a855f7"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Central glow */}
        <pointLight
          color="#00e5ff"
          intensity={5}
          distance={6}
        />

        <pointLight
          color="#a855f7"
          intensity={2}
          distance={5}
        />

        {/* Inner orbital rings */}
        <group ref={innerRingRef}>
          <mesh>
            <torusGeometry args={[1.5, 0.014, 16, 160]} />
            <meshBasicMaterial color="#00e5ff" />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.65, 0.01, 16, 160]} />
            <meshBasicMaterial
              color="#a855f7"
              transparent
              opacity={0.9}
            />
          </mesh>

          <mesh rotation={[0.5, 0.8, 0]}>
            <torusGeometry args={[1.38, 0.008, 16, 160]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.5}
            />
          </mesh>
        </group>

        {/* Outer orbital rings */}
        <group ref={outerRingRef}>
          <mesh rotation={[0.8, 0.5, 0.3]}>
            <torusGeometry args={[1.95, 0.009, 16, 160]} />
            <meshBasicMaterial
              color="#a855f7"
              transparent
              opacity={0.8}
            />
          </mesh>

          <mesh rotation={[1.4, 0.2, 0.8]}>
            <torusGeometry args={[2.15, 0.006, 16, 160]} />
            <meshBasicMaterial
              color="#00e5ff"
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>

        {/* Orbiting energy nodes */}
        <group ref={satelliteRef}>
          <mesh position={[1.85, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#00e5ff" />
          </mesh>

          <mesh position={[-1.85, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color="#a855f7" />
          </mesh>

          <mesh position={[0, 1.85, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Energy particles */}
        <Sparkles
          count={140}
          scale={5}
          size={2}
          speed={0.4}
          color="#00e5ff"
        />

        <Sparkles
          count={70}
          scale={4}
          size={3}
          speed={0.25}
          color="#a855f7"
        />

        {/* Distant background stars */}
        <Stars
          radius={8}
          depth={4}
          count={100}
          factor={2}
          saturation={0.5}
          fade
          speed={0.5}
        />
      </group>
    </Float>
  );
}

export default function EnergyCore() {
  return (
    <div className="h-[450px] w-full md:h-[550px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.5} />
        <Reactor />
      </Canvas>
    </div>
  );
}
