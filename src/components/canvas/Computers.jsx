import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import useMediaQuery from "../../hooks/useMediaQuery";
import { buildSlice } from "./voxels";

const VOXEL = 0.13; // world size of one voxel
const GROUND_Y = -1.3;

// Three hard light steps give the voxels the flat, pixel-art shading of the logo.
const toonSteps = (() => {
  const tex = new THREE.DataTexture(new Uint8Array([90, 175, 255]), 3, 1, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
})();

const VoxelSlice = ({ interacting }) => {
  const voxels = useMemo(() => buildSlice(), []);
  const body = useRef();
  const hull = useRef();
  const spin = useRef();

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    voxels.forEach((v, i) => {
      m.makeTranslation(v.x, v.y, v.z);
      body.current.setMatrixAt(i, m);
      body.current.setColorAt(i, c.set(v.color));
      hull.current.setMatrixAt(i, m);
    });
    body.current.instanceMatrix.needsUpdate = true;
    body.current.instanceColor.needsUpdate = true;
    hull.current.instanceMatrix.needsUpdate = true;
  }, [voxels]);

  useFrame((_, d) => {
    if (spin.current && !interacting) spin.current.rotation.y += d * 0.45;
  });

  return (
    <Float speed={interacting ? 0 : 1.6} rotationIntensity={0.1} floatIntensity={0.25} floatingRange={[-0.05, 0.05]}>
      <group ref={spin} position={[0, 0.3, 0]}>
        {/* centre the slice (straw pokes up-right), then scale voxels to world size */}
        <group scale={VOXEL} position={[-2 * VOXEL, -4 * VOXEL, -3 * VOXEL]}>
          <instancedMesh ref={body} args={[null, null, voxels.length]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshToonMaterial gradientMap={toonSteps} />
          </instancedMesh>
          {/* inverted hull: slightly larger black back faces draw the ink outline */}
          <instancedMesh ref={hull} args={[null, null, voxels.length]} scale={1}>
            <boxGeometry args={[1.18, 1.18, 1.18]} />
            <meshBasicMaterial color="#000000" side={THREE.BackSide} />
          </instancedMesh>
        </group>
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
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 6, 6]} intensity={2.2} />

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
        touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY }}
      />

      <VoxelSlice interacting={interacting} />

      {/* octagon shadow keeps the ground pixel-flat instead of a soft blur */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 8]} position={[0, GROUND_Y, 0]}>
        <circleGeometry args={[1.05, 8]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.18} />
      </mesh>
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
      camera={{ position: isMobile ? [0, 0.45, 4.8] : [0, 0.8, 5.5], fov: isMobile ? 46 : 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      style={{ width: "100%", height: "100%", touchAction: "none", background: "transparent" }}
    >
      <Scene interacting={interacting} onInteractStart={onStart} onInteractEnd={onEnd} isMobile={isMobile} />
    </Canvas>
  );
};

export default ComputersCanvas;
