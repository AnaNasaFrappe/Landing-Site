import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Preload, Stars, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import CanvasLoader from "../Loader";

const PLANET_URL = `${import.meta.env.BASE_URL}planet/scene.gltf`;
useGLTF.preload(PLANET_URL);

const Atmosphere = ({ scale = 2.62 }) => (
  <mesh scale={scale}>
    <sphereGeometry args={[1, 64, 64]} />
    <meshBasicMaterial
      color="#00C4BE"
      transparent
      opacity={0.14}
      side={THREE.BackSide}
      blending={THREE.AdditiveBlending}
      depthWrite={false}
    />
  </mesh>
);

const OrbitRing = () => (
  <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
    <ringGeometry args={[3.1, 3.14, 128]} />
    <meshBasicMaterial color="#FFC93C" transparent opacity={0.35} side={THREE.DoubleSide} />
  </mesh>
);

const EarthModel = () => {
  const earth = useGLTF(PLANET_URL);
  const ref = useRef();

  useEffect(() => {
    earth.scene.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((mat) => {
        if (!mat) return;
        mat.envMapIntensity = 1.4;
        if (mat.emissive) {
          mat.emissive = new THREE.Color("#007E7A");
          mat.emissiveIntensity = 0.08;
        }
      });
    });
  }, [earth.scene]);

  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.12;
  });

  return (
    <group ref={ref}>
      <primitive object={earth.scene} scale={2.5} position-y={0} />
      <Atmosphere />
      <OrbitRing />
    </group>
  );
};

const EarthCanvas = () => (
  <Canvas
    shadows
    frameloop="always"
    dpr={[1, 1.75]}
    gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
    camera={{ fov: 42, near: 0.1, far: 200, position: [-3.5, 2.5, 7] }}
    style={{ width: "100%", height: "100%" }}
  >
    <color attach="background" args={["#050c14"]} />
    <fog attach="fog" args={["#050c14", 10, 28]} />

    <ambientLight intensity={0.45} />
    <directionalLight position={[8, 6, 4]} intensity={1.6} color="#ffffff" castShadow />
    <pointLight position={[10, 8, 6]} intensity={2.2} color="#FFC93C" />
    <pointLight position={[-8, -2, 4]} intensity={1.4} color="#00C4BE" />
    <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.6} penumbra={1} color="#5DBB63" />

    <Stars radius={80} depth={40} count={2500} factor={3.5} saturation={0} fade speed={0.4} />

    <Suspense fallback={<CanvasLoader />}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
        <EarthModel />
      </Float>
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.45}
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.85}
        minPolarAngle={Math.PI / 3.2}
      />
      <Preload all />
    </Suspense>
  </Canvas>
);

export default EarthCanvas;
