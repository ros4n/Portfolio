import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { nav } from "../data/site";

/* -------------------------------------------------------------------------- *
 * A drifting point cloud rendered behind all content. It is decorative only
 * (aria-hidden, pointer-events: none): it reacts to the pointer and, via a
 * GSAP ScrollTrigger per section, settles into a quieter camera/bloom/motion
 * state as the visitor moves from the hero toward contact. Everything about
 * it is skipped under reduced motion or when WebGL is unavailable.
 * -------------------------------------------------------------------------- */

const DPR = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 1.75) : 1;
const IS_SMALL = typeof window !== "undefined" && window.innerWidth < 768;
const COUNT = IS_SMALL ? 1500 : 2800;
const BLOOM_ENABLED = !IS_SMALL;

const SECTION_IDS = ["top", ...nav.map((item) => item.id)];

// Subtle, per-section targets: the scene quietly pulls back and calms down
// as the visitor scrolls from the hero toward contact.
const SECTION_TARGETS = {
  top: { camZ: 6.0, fov: 45, bloomStrength: 0.5, rotSpeed: 0.03, focus: 1.0 },
  work: { camZ: 6.6, fov: 45, bloomStrength: 0.4, rotSpeed: 0.025, focus: 0.85 },
  about: { camZ: 7.1, fov: 46, bloomStrength: 0.35, rotSpeed: 0.02, focus: 0.75 },
  skills: { camZ: 7.5, fov: 47, bloomStrength: 0.32, rotSpeed: 0.018, focus: 0.68 },
  contact: { camZ: 7.9, fov: 48, bloomStrength: 0.28, rotSpeed: 0.015, focus: 0.6 },
};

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
  uniform float uFogNear;
  uniform float uFogFar;
  attribute float aScale;
  attribute float aSeed;
  varying float vAlpha;
  varying float vSeed;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float vnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  void main() {
    vec3 p = position;

    float t = uTime * 0.2;
    vec3 np = position * 0.55 + aSeed * 4.0;
    vec3 n = vec3(
      vnoise(np + vec3(0.0, 0.0, t)),
      vnoise(np + vec3(31.7, 0.0, t)),
      vnoise(np + vec3(0.0, 57.1, t))
    ) - 0.5;
    p += n * 0.34;

    float s = uScroll;
    p *= 1.0 + s * 1.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    vec2 dir = mv.xy - uPointer * 2.2;
    float d = length(dir) + 0.001;
    mv.xy += normalize(dir) * (0.35 / (d * d + 0.35)) * (1.0 - s);

    gl_Position = projectionMatrix * mv;

    float depthFade = smoothstep(uFogFar, uFogNear, -mv.z);
    gl_PointSize = uSize * aScale * uDpr * (300.0 / -mv.z) * mix(0.7, 1.2, depthFade);

    vAlpha = (1.0 - s * 0.85) * (0.35 + aScale * 0.65) * mix(0.25, 1.0, depthFade);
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

function readCssColor(varName, fallback) {
  if (typeof window === "undefined") return new THREE.Color(fallback);
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  try {
    return new THREE.Color(raw || fallback);
  } catch {
    return new THREE.Color(fallback);
  }
}

function ParticleField({ theme, targetRef }) {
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
      uFogNear: { value: 3.5 },
      uFogFar: { value: 9.0 },
      uColorA: { value: new THREE.Color("#ff5b1f") },
      uColorB: { value: new THREE.Color("#ffd9b8") },
      uOpacity: { value: 0.9 },
    }),
    []
  );

  // Keep colours and blend mode in step with the active theme.
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    const isLight = theme === "light";
    mat.uniforms.uColorA.value = readCssColor("--accent", isLight ? "#c43d12" : "#ff5b1f");
    mat.uniforms.uColorB.value = new THREE.Color(isLight ? "#e8935b" : "#ffd9b8");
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

    const targetScroll = targetRef.current.uScroll;
    mat.uniforms.uScroll.value += (targetScroll - mat.uniforms.uScroll.value) * 0.08;

    const group = groupRef.current;
    if (group) {
      const rotSpeed = targetRef.current.rotSpeed;
      group.rotation.y += dt * rotSpeed;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.current.y * 0.18, 0.04);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, target.current.x * -0.06, 0.04);
      const focusScale = THREE.MathUtils.lerp(group.scale.x || 1, targetRef.current.focus, 0.04);
      group.scale.setScalar(focusScale);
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

// Manual EffectComposer bloom pass. Takes over rendering for this Canvas root
// via a nonzero useFrame priority, so R3F skips its own default gl.render().
function BloomComposer({ theme, targetRef, onFail }) {
  const { gl, scene, camera, size } = useThree();
  const failedRef = useRef(false);

  const composer = useMemo(() => {
    try {
      const c = new EffectComposer(gl);
      c.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(
        new THREE.Vector2(Math.max(1, size.width * 0.5), Math.max(1, size.height * 0.5)),
        0.5,
        0.4,
        0.15
      );
      c.addPass(bloom);
      return { c, bloom };
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      failedRef.current = true;
      onFail();
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene, camera]);

  useEffect(() => {
    if (!composer) return;
    composer.c.setSize(size.width, size.height);
  }, [composer, size]);

  useEffect(() => {
    if (!composer) return;
    composer.bloom.enabled = theme === "dark";
  }, [composer, theme]);

  useFrame((_, delta) => {
    if (!composer || failedRef.current) return;
    composer.bloom.strength = targetRef.current.bloomStrength;
    try {
      composer.c.render(delta);
    } catch {
      failedRef.current = true;
      onFail();
    }
  }, 1);

  return null;
}

function ClearColorSync({ theme }) {
  const { gl } = useThree();
  useEffect(() => {
    const isLight = theme === "light";
    const canvasColor = readCssColor("--canvas", isLight ? "#fceedd" : "#120d0a");
    gl.setClearColor(canvasColor, 1);
  }, [gl, theme]);
  return null;
}

// Lerps the camera toward the GSAP-driven target every frame, inside R3F's
// own render loop (not a separate rAF) so it stays in lockstep with whatever
// is taking over rendering (the bloom composer, when enabled).
function CameraRig({ targetRef }) {
  const camera = useThree((state) => state.camera);
  const cameraRef = useRef(camera);
  useEffect(() => {
    cameraRef.current = camera;
  }, [camera]);

  useFrame(() => {
    const cam = cameraRef.current;
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetRef.current.camZ, 0.04);
    cam.fov = THREE.MathUtils.lerp(cam.fov, targetRef.current.fov, 0.04);
    cam.updateProjectionMatrix();
  });
  return null;
}

function Scene({ theme, targetRef, onFail }) {
  return (
    <>
      <ClearColorSync theme={theme} />
      <CameraRig targetRef={targetRef} />
      <ParticleField theme={theme} targetRef={targetRef} />
      {BLOOM_ENABLED && <BloomComposer theme={theme} targetRef={targetRef} onFail={onFail} />}
    </>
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
  const targetRef = useRef({
    camZ: 6.0,
    fov: 45,
    bloomStrength: 0.5,
    rotSpeed: 0.03,
    focus: 1.0,
    uScroll: 0,
  });
  const cameraConfig = useMemo(() => ({ position: [0, 0, 6], fov: 45 }), []);

  useGSAP(
    () => {
      if (reduced) return;

      const heroTrigger = document.getElementById("top");
      if (heroTrigger) {
        gsap.to(targetRef.current, {
          uScroll: 1,
          ease: "none",
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        const vals = SECTION_TARGETS[id];
        if (!el || !vals) return;
        gsap.to(targetRef.current, {
          camZ: vals.camZ,
          fov: vals.fov,
          bloomStrength: vals.bloomStrength,
          rotSpeed: vals.rotSpeed,
          focus: vals.focus,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [reduced] }
  );

  if (reduced || failed) {
    return <div className="backdrop-fallback" aria-hidden="true" />;
  }

  return (
    <div className="backdrop" aria-hidden="true">
      <WebGLBoundary>
        <Canvas
          camera={cameraConfig}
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
          dpr={[1, 1.75]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <Scene theme={theme} targetRef={targetRef} onFail={() => setFailed(true)} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
