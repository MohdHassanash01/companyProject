"use client";

import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { inSphere } from "maath/random";
import * as THREE from "three";

/**
 * StarBackground Component
 * ------------------------
 * Generates a rotating starfield effect using @react-three/fiber and drei.
 * The stars are positioned randomly within a 3D sphere using maath/random.
 */

const StarBackground = (props: any) => {
  // ✅ Explicitly type ref as THREE.Points so we can safely access rotation
  const ref = useRef<THREE.Points>(null!);

  // Create random points inside a sphere (only runs once)
  const [sphere] = useState(() =>
    inSphere(new Float32Array(3000 * 3), { radius: 1.2 })
  );

  // Animate the rotation of the starfield
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    // Group wrapper for positioning/rotation
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        positions={sphere}
        stride={3}
        frustumCulled
        {...props}
      >
        {/* White glowing points as stars */}
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

/**
 * StarsCanvas Component
 * ---------------------
 * Creates a full-screen 3D canvas and renders the StarBackground inside it.
 * Suspense ensures lazy loading until all 3D assets are ready.
 */

const StarsCanvas = () => (
  <div className="w-full h-auto fixed inset-0 z-[20]">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

export default StarsCanvas;
