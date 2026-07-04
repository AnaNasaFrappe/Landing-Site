import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  Stars,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import CanvasLoader from "../Loader";
import useMediaQuery from "../../hooks/useMediaQuery";

const MODEL_URL = `${import.meta.env.BASE_URL}desktop_pc/pineapple/scene.gltf`;
useGLTF.preload(MODEL_URL);

const PEDESTAL_Y = -1.28;

const Pedestal = () => {
  const outerRing = useRef();
  const innerRing = useRef();
  const pulseRef = useRef();

  useFrame((_, d) => {
    if (outerRing.current) outerRing.current.rotation.z += d * 0.55;
    if (innerRing.current) innerRing.current.rotation.z -= d * 0.85;
    if (pulseRef.current) {
      pulseRef.current.material.opacity = 0.22 + Math.sin(Date.now() * 0.002) * 0.08;
    }
  });

  const pillarAngles = [0, 60, 120, 180, 240, 300];

  return (
    <group position={[0, PEDESTAL_Y, 0]}>
      {/* Hex base */}
      <mesh position={[0, -0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.05, 1.22, 0.22, 6]} />
        <meshStandardMaterial
          color="#081820"
          metalness={0.92}
          roughness={0.18}
          emissive="#007e7a"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Inner glow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.72, 48]} />
        <meshStandardMaterial
          color="#00c4be"
          emissive="#00c4be"
          emissiveIntensity={0.55}
          metalness={0.4}
          roughness={0.35}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Pulsing energy field */}
      <mesh ref={pulseRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[0.74, 1.05, 64]} />
        <meshBasicMaterial color="#00c4be" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>

      {/* Rotating gold orbit */}
      <group ref={outerRing} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <mesh>
          <torusGeometry args={[1.08, 0.022, 12, 72]} />
          <meshBasicMaterial color="#ffc93c" transparent opacity={0.75} />
        </mesh>
      </group>

      {/* Counter-rotating teal ring */}
      <group ref={innerRing} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <mesh>
          <torusGeometry args={[0.82, 0.014, 10, 56]} />
          <meshBasicMaterial color="#00c4be" transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Corner energy posts */}
      {pillarAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh
            key={deg}
            position={[Math.cos(rad) * 0.88, 0.14, Math.sin(rad) * 0.88]}
          >
            <boxGeometry args={[0.035, 0.22, 0.035]} />
            <meshStandardMaterial
              color="#ffc93c"
              emissive="#ffc93c"
              emissiveIntensity={0.6}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        );
      })}

      <pointLight position={[0, 0.45, 0]} intensity={2.2} color="#ffc93c" distance={4.5} />
      <pointLight position={[0, 0.15, 0.6]} intensity={1.4} color="#00c4be" distance={3.5} />
    </group>
  );
};

const PineappleModel = ({ interacting, isMobile }) => {
  const { scene } = useGLTF(MODEL_URL);
  const ref = useRef();

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const clonedMats = mats.map((mat) => {
        if (!mat) return mat;
        const m = mat.clone();
        m.transparent = false;
        m.opacity = 1;
        m.depthWrite = true;
        m.envMapIntensity = 1.8;
        if (m.color) m.color.multiplyScalar(1.15);
        return m;
      });
      child.material = Array.isArray(child.material) ? clonedMats : clonedMats[0];
    });
    return clone;
  }, [scene]);

  useFrame((_, d) => {
    if (ref.current && !interacting) {
      ref.current.rotation.y += d * 0.4;
    }
  });

  return (
    <Float
      speed={interacting ? 0 : 1.6}
      rotationIntensity={0.12}
      floatIntensity={0.22}
      floatingRange={[-0.05, 0.05]}
    >
      <group ref={ref} position={[0, 0.05, 0]}>
        <Center>
          <primitive object={model} scale={isMobile ? 0.78 : 0.72} />
        </Center>
      </group>
    </Float>
  );
};

const Scene = ({ interacting, onInteractStart, onInteractEnd, isMobile }) => {
  const controlsRef = useRef();

  useEffect(() => {
    const c = controlsRef.current;
    if (!c) return;
    c.addEventListener("start", onInteractStart);
    c.addEventListener("end", onInteractEnd);
    return () => {
      c.removeEventListener("start", onInteractStart);
      c.removeEventListener("end", onInteractEnd);
    };
  }, [onInteractStart, onInteractEnd]);

  return (
    <>
      <fog attach="fog" args={["#061018", 6, 18]} />

      <Stars radius={50} depth={30} count={isMobile ? 600 : 1200} factor={2.2} saturation={0} fade speed={0.3} />

      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 5]} intensity={2.4} color="#ffffff" castShadow />
      <spotLight position={[-6, 10, 4]} intensity={3.2} angle={0.45} penumbra={1} color="#FFC93C" />
      <spotLight position={[8, 4, -2]} intensity={2.2} angle={0.5} color="#00C4BE" />
      <pointLight position={[0, -2, 4]} intensity={1.4} color="#5DBB63" />
      <hemisphereLight args={["#00C4BE", "#04080f", 0.35]} />

      <Environment preset="city" environmentIntensity={0.75} />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={isMobile ? 3 : 3.5}
        maxDistance={isMobile ? 7 : 9}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.65}
        rotateSpeed={isMobile ? 0.65 : 0.9}
        zoomSpeed={isMobile ? 0.55 : 0.7}
        enableDamping
        dampingFactor={0.05}
        target={[0, 0.15, 0]}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY,
        }}
      />

      <Suspense fallback={<CanvasLoader />}>
        <PineappleModel interacting={interacting} isMobile={isMobile} />
        <Pedestal />
        <ContactShadows
          position={[0, PEDESTAL_Y, 0]}
          opacity={0.5}
          scale={10}
          blur={2.8}
          far={4}
          color="#007E7A"
        />
      </Suspense>
    </>
  );
};

const ComputersCanvas = () => {
  const [interacting, setInteracting] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const onStart = useCallback(() => setInteracting(true), []);
  const onEnd = useCallback(() => setInteracting(false), []);

  return (
    <Canvas
      shadows
      camera={{
        position: isMobile ? [0, 0.45, 4.8] : [0, 0.8, 5.5],
        fov: isMobile ? 46 : 42,
        near: 0.1,
        far: 100,
      }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      style={{ width: "100%", height: "100%", touchAction: "none", background: "transparent" }}
    >
      <Scene
        interacting={interacting}
        onInteractStart={onStart}
        onInteractEnd={onEnd}
        isMobile={isMobile}
      />
    </Canvas>
  );
};

export default ComputersCanvas;

