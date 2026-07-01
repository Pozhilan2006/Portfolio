"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Custom mathematical sphere points generator to avoid external dependencies
function generateSpherePoints(numPoints: number, radius: number): Float32Array {
  const points = new Float32Array(numPoints * 3);
  for (let i = 0; i < numPoints; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = radius * Math.cbrt(Math.random()); // distribute throughout volume

    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

function ParticleSphere(props: any) {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState(() => generateSpherePoints(1500, 1.3));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 12;
      ref.current.rotation.y -= delta / 18;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.018}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function TechSphere() {
  return (
    <div className="w-full h-[320px] md:h-[400px] relative flex items-center justify-center">
      <div className="absolute inset-0 z-0 bg-radial-gradient opacity-60 pointer-events-none" />
      <div className="w-full h-full z-10">
        <Canvas camera={{ position: [0, 0, 1.8] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <ParticleSphere />
        </Canvas>
      </div>
      <div className="absolute z-20 pointer-events-none text-center">
        <span className="text-[10px] font-mono tracking-widest text-primary/80 uppercase">
          Interactive R3F Core
        </span>
      </div>
    </div>
  );
}
