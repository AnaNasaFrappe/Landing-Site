import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const Particles = () => {
  const ref = useRef();
  const [pos] = useState(() => random.inSphere(new Float32Array(7000), { radius: 1.9 }));
  useFrame((_, d) => {
    ref.current.rotation.y -= d / 12;
    ref.current.rotation.x -= d / 28;
  });
  return (
    <Points ref={ref} positions={pos} stride={3} frustumCulled>
      <PointMaterial transparent color="#00C4BE" size={0.0024} sizeAttenuation depthWrite={false} opacity={0.65} />
    </Points>
  );
};

const StarsCanvas = () => (
  <div className="stars-canvas fixed inset-0 z-0 pointer-events-none">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <Particles />
      </Suspense>
      <Preload all />
    </Canvas>
  </div>
);

export default StarsCanvas;
