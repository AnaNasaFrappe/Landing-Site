import { useEffect, useMemo, useRef } from "react";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment, Center, shaderMaterial, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = `${import.meta.env.BASE_URL}desktop_pc/pineapple/scene.gltf`;
useGLTF.preload(MODEL_URL);

const SCALE = 0.58;
const PINEAPPLE_Y = 0.06;

/** Scroll progress 0→1: pineapple materializes */
const buildProgress = (scroll) => THREE.MathUtils.clamp(scroll, 0, 1);

/** Construction FX fade out as pineapple completes */
const fxIntensity = (scroll) => 1 - buildProgress(scroll);

const easeOut = (t) => 1 - (1 - t) ** 2.2;

const FresnelShellMaterial = shaderMaterial(
  {
    uColor: new THREE.Color("#00c4be"),
    uAccent: new THREE.Color("#ffc93c"),
    uBoost: 0.4,
    uTime: 0,
  },
  /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vView = normalize(-mv.xyz);
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * mv;
    }
  `,
  /* glsl */ `
    uniform vec3 uColor;
    uniform vec3 uAccent;
    uniform float uBoost;
    uniform float uTime;
    varying vec3 vNormal;
    varying vec3 vView;
    void main() {
      float fresnel = pow(1.0 - abs(dot(normalize(vView), vNormal)), 2.6);
      float pulse = 0.5 + 0.5 * sin(uTime * 2.4);
      vec3 col = mix(uColor, uAccent, fresnel * 0.6);
      float alpha = fresnel * uBoost * (0.8 + pulse * 0.12);
      gl_FragColor = vec4(col, alpha);
    }
  `
);

extend({ FresnelShellMaterial });

const OrbitRing = ({ radius, tube, color, speed, tilt, reverse = false, scrollRef }) => {
  const ring = useRef();
  const mat = useRef();

  useFrame((_, d) => {
    if (!ring.current || !mat.current) return;
    const fx = fxIntensity(scrollRef.current);
    const spin = speed * (0.4 + fx * 0.8);
    ring.current.rotation.z += d * spin * (reverse ? -1 : 1);
    mat.current.opacity = fx * 0.72;
    ring.current.visible = fx > 0.02;
  });

  return (
    <group rotation={tilt}>
      <mesh ref={ring}>
        <torusGeometry args={[radius, tube, 20, 96]} />
        <meshBasicMaterial
          ref={mat}
          color={color}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

const Shockwave = ({ scrollRef }) => {
  const mesh = useRef();

  useFrame((state) => {
    if (!mesh.current) return;
    const fx = fxIntensity(scrollRef.current);
    const t = state.clock.elapsedTime;
    const wave = (t * (0.4 + fx * 1.4)) % 1;
    mesh.current.scale.setScalar(0.22 + wave * 0.85);
    mesh.current.material.opacity = (1 - wave) * fx * 0.5;
    mesh.current.visible = fx > 0.02;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.38, 0.405, 48]} />
      <meshBasicMaterial color="#ffc93c" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

const AnanasaPineapple = ({ spinRef, scrollRef }) => {
  const group = useRef();
  const wireColor = useRef(new THREE.Color("#00c4be"));
  const wireEmissive = useRef(new THREE.Color("#007e7a"));
  const { scene } = useGLTF(MODEL_URL);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const clonedMats = mats.map((mat) => {
        if (!mat) return mat;
        const m = mat.clone();
        m.userData.origColor = m.color.clone();
        m.userData.finalColor = m.color.clone().multiplyScalar(1.28);
        m.userData.origEmissive = m.emissive ? m.emissive.clone() : new THREE.Color(0, 0, 0);
        m.userData.origEmissiveIntensity = m.emissiveIntensity ?? 0;
        m.transparent = true;
        m.opacity = 0;
        return m;
      });
      child.material = Array.isArray(child.material) ? clonedMats : clonedMats[0];
    });
    return clone;
  }, [scene]);

  useFrame((_, d) => {
    if (!group.current) return;
    const build = easeOut(buildProgress(scrollRef.current));

    group.current.position.y = PINEAPPLE_Y;
    const size = 0.64 * SCALE * (0.45 + build * 0.55);
    group.current.scale.setScalar(size);
    group.current.rotation.y += d * spinRef.current * (0.25 + build * 0.55);
    group.current.visible = build > 0.001;

    group.current.traverse((child) => {
      if (!child.isMesh) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((mat) => {
        if (!mat?.userData?.finalColor) return;

        if (build >= 0.995) {
          mat.color.copy(mat.userData.finalColor);
          if (mat.emissive) mat.emissive.copy(mat.userData.origEmissive);
          mat.emissiveIntensity = mat.userData.origEmissiveIntensity;
          mat.opacity = 1;
          mat.transparent = false;
          mat.depthWrite = true;
          mat.envMapIntensity = 2;
          return;
        }

        mat.transparent = true;
        mat.depthWrite = build > 0.15;
        mat.opacity = build;

        mat.color.copy(wireColor.current).lerp(mat.userData.finalColor, build);
        if (mat.emissive) {
          mat.emissive.copy(wireEmissive.current).lerp(mat.userData.origEmissive, build);
          mat.emissiveIntensity = THREE.MathUtils.lerp(
            0.3 * build,
            mat.userData.origEmissiveIntensity,
            build
          );
        }
        mat.envMapIntensity = THREE.MathUtils.lerp(0.55, 2.15, build);
      });
    });
  });

  return (
    <group ref={group} position={[0, PINEAPPLE_Y, 0]} visible={false}>
      <primitive object={model} />
    </group>
  );
};

const AnanasaCore = ({ spinRef, boostRef, scrollRef }) => {
  const root = useRef();
  const shell = useRef();
  const core = useRef();
  const sparkles = useRef();
  const fxGroup = useRef();
  const lightGold = useRef();
  const lightTeal = useRef();

  useFrame((state, d) => {
    const scroll = scrollRef.current;
    const build = easeOut(buildProgress(scroll));
    const fx = fxIntensity(scroll);
    const t = state.clock.elapsedTime;

    if (root.current) {
      root.current.rotation.y = scroll * Math.PI * 0.42 + t * 0.05;
      root.current.rotation.x = Math.sin(scroll * Math.PI) * 0.14;
      root.current.scale.setScalar(SCALE);
    }

    if (fxGroup.current) {
      fxGroup.current.visible = fx > 0.02;
    }

    if (shell.current?.material) {
      shell.current.visible = fx > 0.02;
      shell.current.rotation.y -= d * spinRef.current * (0.15 + fx * 0.3);
      shell.current.scale.setScalar(0.55 + fx * 0.28);
      shell.current.material.uBoost = fx;
      shell.current.material.uTime = t;
    }

    if (core.current) {
      core.current.visible = fx > 0.02;
      const pulse = 1 + Math.sin(t * 3.2) * 0.1 * fx;
      core.current.scale.setScalar(0.06 * pulse);
      core.current.material.opacity = fx * 0.55;
    }

    if (sparkles.current) {
      sparkles.current.visible = fx > 0.02;
      sparkles.current.scale.setScalar(0.6 + fx * 0.65);
    }

    if (lightGold.current) {
      lightGold.current.intensity = 0.55 + build * 2.6 + fx * 0.8;
    }
    if (lightTeal.current) {
      lightTeal.current.intensity = 0.45 + build * 2.2 + fx * 0.6;
    }
  });

  return (
    <group ref={root} scale={SCALE}>
      <group ref={fxGroup}>
        <Shockwave scrollRef={scrollRef} />
        <OrbitRing radius={0.58} tube={0.008} color="#00c4be" speed={0.42} tilt={[1.08, 0.18, 0]} scrollRef={scrollRef} />
        <OrbitRing radius={0.48} tube={0.006} color="#ffc93c" speed={0.58} tilt={[0.32, 0.95, 0.2]} reverse scrollRef={scrollRef} />
        <OrbitRing radius={0.38} tube={0.005} color="#5dbb63" speed={0.78} tilt={[1.35, 0.48, 0.35]} scrollRef={scrollRef} />

        <mesh ref={shell}>
          <icosahedronGeometry args={[0.5, 1]} />
          <fresnelShellMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <mesh ref={core}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshBasicMaterial
            color="#ffc93c"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <group ref={sparkles}>
          <Sparkles count={24} scale={1.35} size={1.5} speed={0.22} opacity={0.55} color="#ffc93c" />
          <Sparkles count={16} scale={1} size={1.1} speed={0.35} opacity={0.4} color="#00c4be" />
        </group>
      </group>

      <Float speed={1.15} rotationIntensity={0.04} floatIntensity={0.06} floatingRange={[-0.015, 0.015]}>
        <Center>
          <AnanasaPineapple spinRef={spinRef} scrollRef={scrollRef} />
        </Center>
      </Float>

      <pointLight ref={lightGold} position={[0, 0.1, 0.8]} intensity={0.85} color="#ffc93c" distance={4} />
      <pointLight ref={lightTeal} position={[0.3, -0.25, 0.4]} intensity={0.7} color="#00c4be" distance={3.5} />
      <pointLight position={[0, 0.35, 1.1]} intensity={0.9} color="#fff8ee" distance={4.5} />
    </group>
  );
};

const WarpEngineScene = ({ spinRef, boostRef, scrollRef }) => (
  <>
    <ambientLight intensity={0.38} color="#c8ebe8" />
    <hemisphereLight args={["#00c4be", "#081820", 0.32]} />
    <directionalLight position={[3, 4, 5]} intensity={1.15} color="#ffffff" />
    <directionalLight position={[-4, -2, 3]} intensity={0.72} color="#00c4be" />
    <directionalLight position={[0, 2, -3]} intensity={0.55} color="#ffc93c" />
    <Environment preset="city" environmentIntensity={0.55} />
    <AnanasaCore spinRef={spinRef} boostRef={boostRef} scrollRef={scrollRef} />
  </>
);

const WarpEngine = ({ spinSpeed = 1, glow = 0.5, scroll = 0 }) => {
  const spinRef = useRef(spinSpeed);
  const boostRef = useRef(glow);
  const scrollRef = useRef(scroll);

  useEffect(() => { spinRef.current = spinSpeed; }, [spinSpeed]);
  useEffect(() => { boostRef.current = glow; }, [glow]);
  useEffect(() => { scrollRef.current = scroll; }, [scroll]);

  return (
    <div className="warp-engine">
      <div className="warp-engine-vignette" aria-hidden />
      <div className="warp-engine-frame" aria-hidden>
        <span className="warp-frame-corner warp-frame-tl" />
        <span className="warp-frame-corner warp-frame-tr" />
        <span className="warp-frame-corner warp-frame-bl" />
        <span className="warp-frame-corner warp-frame-br" />
      </div>
      <div className="warp-engine-canvas-wrap">
        <Canvas
          frameloop="always"
          dpr={[1, 1.75]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.14,
          }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
          }}
          camera={{ position: [0, 0.1, 2.35], fov: 30, near: 0.1, far: 20 }}
          style={{ width: "100%", height: "100%", background: "transparent", pointerEvents: "none" }}
        >
          <WarpEngineScene spinRef={spinRef} boostRef={boostRef} scrollRef={scrollRef} />
        </Canvas>
      </div>
      <div className="warp-engine-glow" aria-hidden />
    </div>
  );
};

export default WarpEngine;
