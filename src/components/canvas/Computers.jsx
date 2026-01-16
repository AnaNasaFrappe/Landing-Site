import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

// 🍍 Pineapple model with auto-rotate
const PineappleModel = ({ isMobile, isInteracting }) => {
  const { scene } = useGLTF("./desktop_pc/pineapple/scene.gltf");
  const modelRef = useRef();

  // Auto-rotate only when not interacting
  useFrame((_, delta) => {
    if (modelRef.current && !isInteracting) {
      modelRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <primitive
      ref={modelRef}
      object={scene}
      // Use the scale/position that you confirmed works
      scale={1}
      position={[0, -2, 0]}
    />
  );
};

// 🎮 OrbitControls with interaction detection
const InteractiveOrbitControls = ({ onInteractStart, onInteractEnd }) => {
  const { camera, gl } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const handleStart = () => onInteractStart();
    const handleEnd = () => onInteractEnd();

    controls.addEventListener("start", handleStart);
    controls.addEventListener("end", handleEnd);

    return () => {
      controls.removeEventListener("start", handleStart);
      controls.removeEventListener("end", handleEnd);
    };
  }, [onInteractStart, onInteractEnd]);

  return (
    <OrbitControls
      ref={controlsRef}
      args={[camera, gl.domElement]}
      enableZoom={false}
      maxPolarAngle={Math.PI / 2}
      minPolarAngle={Math.PI / 2}
    />
  );
};

// 🖼️ Main Canvas
const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handler = (e) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <Canvas
      frameloop="always"
      shadows
      dpr={[1, 2]}
      camera={{ position: [10, 3, 5], fov: 35 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <hemisphereLight intensity={7} groundColor="black" />
      <spotLight
        position={[-10, 20, 10]}
        angle={0.3}
        penumbra={1}
        intensity={7}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[10, 10, 10]} intensity={2} />

      <Suspense fallback={<CanvasLoader />}>
        <InteractiveOrbitControls
          onInteractStart={() => setIsInteracting(true)}
          onInteractEnd={() => setIsInteracting(false)}
        />
        <PineappleModel isMobile={isMobile} isInteracting={isInteracting} />
      </Suspense>
    </Canvas>
  );
};

export default ComputersCanvas;