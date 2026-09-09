import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* -------------------------------------------------------------------------- *
 * A drifting point cloud rendered behind all content. It is decorative only
 * (aria-hidden, pointer-events: none): it reacts to the pointer and to scroll,
 * dispersing and fading as the visitor leaves the hero. Everything about it is
 * skipped under reduced motion or when WebGL is unavailable.
 * -------------------------------------------------------------------------- */

const DPR = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 1.75) : 1;
const COUNT = typeof window !== "undefined" && window.innerWidth < 768 ? 1500 : 2800;

// Deterministic PRNG so the field is stable across renders (and lint-pure).
function mulberry32(seed) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uSize;
  uniform float uDpr;
  attribute float aScale;
  attribute float aSeed;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vec3 p = position;

    float t = uTime * 0.2;
    p.x += sin(t + aSeed * 6.283) * 0.18;
    p.y += cos(t * 1.1 + aSeed * 5.123) * 0.18;
    p.z += sin(t * 0.9 + aSeed * 4.77) * 0.18;

    float s = uScroll;
    p *= 1.0 + s * 1.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    vec2 dir = mv.xy - uPointer * 2.2;
    float d = length(dir) + 0.001;
    mv.xy += normalize(dir) * (0.35 / (d * d + 0.35)) * (1.0 - s);

    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uDpr * (300.0 / -mv.z);

    vAlpha = (1.0 - s * 0.85) * (0.35 + aScale * 0.65);
    vSeed = aSeed;
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.0, r) * vAlpha * uOpacity;
    vec3 col = mix(uColorA, uColorB, vSeed);
    gl_FragColor = vec4(col, a);
  }
`;

function readAccent(fallback) {
  if (typeof window === "undefined") return new THREE.Color(fallback);
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  try {
    return new THREE.Color(raw || fallback);
  } catch {
    return new THREE.Color(fallback);
  }
}

function ParticleField({ theme }) {
  const materialRef = useRef(null);
  const groupRef = useRef(null);
  const pointer = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const { positions, scales, seeds } = useMemo(() => {
    const rand = mulberry32(0x51ed);
    const pos = new Float32Array(COUNT * 3);
    const sc = new Float32Array(COUNT);
    const sd = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) {
      const shell = rand() > 0.22;
      const radius = shell ? 2.35 + rand() * 0.5 : rand() * 2.3;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
      sc[i] = 0.4 + rand() * rand() * 1.3;
      sd[i] = rand();
    }
    return { positions: pos, scales: sc, seeds: sd };
  }, []);

  // Created once, then only ever mutated through materialRef.current.uniforms
  // (in the theme effect and in useFrame), never through this binding.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uSize: { value: 0.09 },
      uDpr: { value: DPR },
      uColorA: { value: new THREE.Color("#6f8bff") },
      uColorB: { value: new THREE.Color("#c9d4ff") },
      uOpacity: { value: 0.9 },
    }),
    []
  );

  // Keep colours and blend mode in step with the active theme.
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    const isLight = theme === "light";
    mat.uniforms.uColorA.value = readAccent(isLight ? "#2b45ff" : "#6f8bff");
    mat.uniforms.uColorB.value = new THREE.Color(isLight ? "#7d8dff" : "#c9d4ff");
    mat.uniforms.uOpacity.value = isLight ? 0.5 : 0.9;
    mat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    mat.needsUpdate = true;
  }, [theme]);

  useEffect(() => {
    const onMove = (event) => {
      target.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -((event.clientY / window.innerHeight) * 2 - 1)
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 0.05);

    mat.uniforms.uTime.value += dt;
    pointer.current.lerp(target.current, 0.045);
    mat.uniforms.uPointer.value.copy(pointer.current);

    const scroll = THREE.MathUtils.clamp(
      window.scrollY / Math.max(window.innerHeight, 1),
      0,
      1
    );
    mat.uniforms.uScroll.value += (scroll - mat.uniforms.uScroll.value) * 0.08;

    const group = groupRef.current;
    if (group) {
      group.rotation.y += dt * 0.03;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.current.y * 0.18, 0.04);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, target.current.x * -0.06, 0.04);
    }
  });

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={VERT}
          fragmentShader={FRAG}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

class WebGLBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <div className="backdrop-fallback" aria-hidden="true" />;
    return this.props.children;
  }
}

export default function Backdrop({ theme, reduced }) {
  const [failed, setFailed] = useState(false);

  if (reduced || failed) {
    return <div className="backdrop-fallback" aria-hidden="true" />;
  }

  return (
    <div className="backdrop" aria-hidden="true">
      <WebGLBoundary>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 1.75]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              (event) => {
                event.preventDefault();
                setFailed(true);
              },
              { once: true }
            );
          }}
        >
          <ParticleField theme={theme} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
