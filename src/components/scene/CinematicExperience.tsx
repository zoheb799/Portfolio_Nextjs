"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { MutableRefObject } from "react";

const laptopPath = "/Assets/computer.glb";

const vehicleCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(4.8, -0.1, 1.2),
  new THREE.Vector3(3.0, 0.2, 0.25),
  new THREE.Vector3(0.6, 0.1, -0.6),
  new THREE.Vector3(-2.4, 0.2, -1.4),
  new THREE.Vector3(-5.2, -0.2, -2.5),
]);

const screenPrograms = [
  {
    label: "portfolio.tsx",
    color: "#73daca",
    lines: [
      "import { motion } from 'framer-motion'",
      "import { Experience } from './scene'",
      "",
      "export function Portfolio() {",
      "  const signal = 'always building'",
      "  return (",
      "    <main className='portfolio'>",
      "      <Experience />",
      "    </main>",
      "  )",
      "}",
    ],
  },
  {
    label: "assistant.py",
    color: "#ffd166",
    lines: [
      "from openai import OpenAI",
      "client = OpenAI()",
      "",
      "SYSTEM = 'Build with care'",
      "",
      "def imagine(prompt: str):",
      "    response = client.responses.create(",
      "        model='gpt-4.1',",
      "        input=prompt,",
      "    )",
      "    return response.output_text",
    ],
  },
  {
    label: "interface.css",
    color: "#f28b82",
    lines: [
      ".experience {",
      "  display: grid;",
      "  grid-template-columns: repeat(4, 1fr);",
      "  gap: clamp(1rem, 3vw, 4rem);",
      "  min-height: 100vh;",
      "  padding: clamp(2rem, 6vw, 8rem);",
      "  color: var(--signal);",
      "  background: #071018;",
      "}",
    ],
  },
  {
    label: "llm / stream",
    color: "#82b1ff",
    lines: [
      "> context_window: 128k",
      "+ reasoning tokens: 4,096",
      "+ tools: [search, vision, code]",
      "",
      "prompt = 'make it useful'",
      "tokens = model.stream(prompt)",
      "for token in tokens:",
      "    yield token",
      "status: ready_▍",
    ],
  },
];

function drawCodeScreen(
  canvas: HTMLCanvasElement,
  program: (typeof screenPrograms)[number],
  elapsed: number,
  phase: number
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const { width, height } = canvas;
  context.fillStyle = "#071018";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#101c27";
  context.fillRect(0, 0, width, 34);
  context.fillStyle = program.color;
  context.beginPath();
  context.arc(14, 17, 4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#9aaab7";
  context.font = "12px monospace";
  context.fillText(program.label, 26, 21);
  context.fillStyle = "#52616d";
  context.fillText("●  ●  ●", width - 58, 21);

  const sourceLength = program.lines.reduce((length, line) => length + line.length + 1, 0);
  const cycleLength = sourceLength + 24;
  let remaining = Math.floor((elapsed * 34 + phase * 11) % cycleLength);
  const lineHeight = 22;
  let cursorX = 42;
  let cursorY = 48;
  context.font = "13px monospace";
  program.lines.forEach((line, index) => {
    const visibleCount = Math.max(0, Math.min(line.length, remaining));
    const visible = line.slice(0, visibleCount);
    if (remaining <= line.length) {
      cursorX = 42 + context.measureText(visible).width;
      cursorY = 48 + index * lineHeight;
    }
    remaining -= line.length + 1;
    context.fillStyle = "#536575";
    context.fillText(String(index + 1).padStart(2, "0"), 12, 48 + index * lineHeight);
    context.fillStyle = line.trimStart().startsWith("#") || line.includes("--")
      ? "#ffd166"
      : line.includes("return") || line.includes("def ") || line.includes("function")
        ? program.color
        : "#d8e1e8";
    context.fillText(visible, 42, 48 + index * lineHeight);
  });

  if (Math.floor(elapsed * 2) % 2 === 0) {
    context.fillStyle = program.color;
    context.fillRect(cursorX, cursorY - 11, 2, 14);
  }
}

function Laptop({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const lastScreenFrame = useRef(0);
  const lastProgress = useRef(0);
  const animationStartedAt = useRef<number | null>(null);
  const { scene } = useGLTF(laptopPath);

  const screenRig = useMemo(() => {
    const screens = screenPrograms.map(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 288;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      return { canvas, texture };
    });
    const model = scene.clone(true);
    const screenMaterials: THREE.Material[] = [];
    let screenIndex = 0;

    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      if (!materials.some((material) => material.name === "Screen")) return;

      const screen = screens[screenIndex % screens.length];
      const material = new THREE.MeshBasicMaterial({
        map: screen.texture,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      material.name = "Code display";
      screenMaterials.push(material);
      object.material = material;
      screenIndex += 1;
    });

    return { model, screens, screenMaterials };
  }, [scene]);

  useEffect(() => {
    return () => {
      screenRig.screens.forEach(({ texture }) => texture.dispose());
      screenRig.screenMaterials.forEach((material) => material.dispose());
    };
  }, [screenRig]);

  useEffect(() => {
    if (!root.current) return;
    root.current.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = false;
        object.receiveShadow = false;
      }
    });
  }, [screenRig]);

  useFrame((state) => {
    if (!root.current) return;
    const p = progress.current;
    if (animationStartedAt.current === null || (p <= 0.01 && lastProgress.current > 0.01)) {
      animationStartedAt.current = state.clock.elapsedTime;
    }
    lastProgress.current = p;
    const emerge = THREE.MathUtils.smoothstep(p, 0.12, 0.38);
    const float = p < 0.08 ? Math.sin(p * Math.PI * 12) * 0.04 : 0;

    if (root.current.visible && state.clock.elapsedTime - lastScreenFrame.current > 0.08) {
      lastScreenFrame.current = state.clock.elapsedTime;
      screenRig.screens.forEach((screen, index) => {
        drawCodeScreen(
          screen.canvas,
          screenPrograms[index],
          state.clock.elapsedTime - animationStartedAt.current!,
          index
        );
        screen.texture.needsUpdate = true;
      });
    }

    root.current.position.x = THREE.MathUtils.lerp(2.8, -5.5, emerge);
    root.current.position.y = THREE.MathUtils.lerp(-0.25, 2.2, emerge) + float;
    root.current.position.z = THREE.MathUtils.lerp(-0.2, -1.5, emerge);
    root.current.rotation.y = THREE.MathUtils.lerp(-0.55, -0.95, emerge);
    root.current.rotation.x = THREE.MathUtils.lerp(0.04, -0.08, emerge);
    const scale = THREE.MathUtils.lerp(1.15, 0.55, emerge);
    root.current.scale.setScalar(scale);
    root.current.visible = p < 0.43;

  });

  const bounds = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    return { size, center, max: box.max.clone() };
  }, [scene]);

  return (
    <group ref={root}>
      <primitive object={screenRig.model} />
      <pointLight position={[bounds.center.x, bounds.center.y + bounds.size.y * 0.2, bounds.center.z + bounds.size.z * 0.7]} intensity={1.8} distance={4} color="#75dfff" />
    </group>
  );
}

useGLTF.preload(laptopPath);

function MonsterTruck({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Mesh[]>([]);
  useFrame(() => {
    if (!root.current) return;
    const p = progress.current;
    const emerge = THREE.MathUtils.smoothstep(p, 0.2, 0.68);
    root.current.position.copy(vehicleCurve.getPoint(emerge));

    const tangent = vehicleCurve.getTangent(emerge).normalize();
    root.current.rotation.y = Math.atan2(tangent.x, tangent.z) + Math.PI;
    root.current.rotation.z = Math.sin(emerge * Math.PI * 8) * 0.012;

    const scale = THREE.MathUtils.lerp(0.12, 0.9, THREE.MathUtils.smoothstep(p, 0.2, 0.58));
    root.current.scale.setScalar(scale);
    root.current.visible = p > 0.2;

    wheels.current.forEach((wheel) => {
      wheel.rotation.z = emerge * -12;
    });
  });

  const wheelPositions: [number, number, number][] = [
    [-1.05, -0.52, 0.72], [1.05, -0.52, 0.72],
    [-1.05, -0.52, -0.72], [1.05, -0.52, -0.72],
  ];

  return (
    <group ref={root}>
      <mesh castShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[2.5, 0.75, 1.55]} />
        <meshStandardMaterial color="#a91924" metalness={0.72} roughness={0.22} />
      </mesh>
      <mesh castShadow position={[-0.15, 0.72, 0]}>
        <boxGeometry args={[1.35, 0.8, 1.42]} />
        <meshStandardMaterial color="#c72430" metalness={0.65} roughness={0.24} />
      </mesh>
      <mesh position={[-0.55, 0.78, 0.72]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.62, 0.48]} />
        <meshPhysicalMaterial color="#78b8c8" transparent opacity={0.78} roughness={0.12} metalness={0.2} />
      </mesh>
      <mesh position={[0.12, 0.33, 0.786]}>
        <planeGeometry args={[0.18, 0.9]} />
        <meshBasicMaterial color="#f1f3ef" toneMapped={false} />
      </mesh>
      {wheelPositions.map((position, index) => (
        <mesh
          key={index}
          ref={(mesh) => { if (mesh) wheels.current[index] = mesh; }}
          castShadow
          position={position}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.55, 0.55, 0.28, 16]} />
          <meshStandardMaterial color="#090a0b" roughness={0.72} />
        </mesh>
      ))}
      <mesh castShadow position={[-0.15, 0.78, 0.72]}>
        <sphereGeometry args={[0.22, 16, 12]} />
        <meshStandardMaterial color="#6d4a39" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[-0.15, 0.58, 0.77]}>
        <boxGeometry args={[0.38, 0.42, 0.18]} />
        <meshStandardMaterial color="#1c252d" roughness={0.55} />
      </mesh>
      <pointLight position={[1.4, 0.2, 0.8]} intensity={2.4} distance={5} color="#eff8ff" />
      <pointLight position={[1.4, 0.2, -0.8]} intensity={2.4} distance={5} color="#eff8ff" />
    </group>
  );
}

function DustAndSmoke({ progress }: { progress: MutableRefObject<number> }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      values[i * 3] = (i % 18 - 9) * 0.16;
      values[i * 3 + 1] = Math.random() * 0.8;
      values[i * 3 + 2] = (Math.floor(i / 18) - 5) * 0.14;
    }
    return values;
  }, []);

  useFrame(() => {
    if (!points.current) return;
    const reveal = THREE.MathUtils.smoothstep(progress.current, 0.2, 0.42);
    points.current.visible = reveal > 0.02;
    const travel = THREE.MathUtils.smoothstep(progress.current, 0.2, 0.68);
    points.current.position.copy(vehicleCurve.getPoint(travel));
    points.current.position.y -= 0.15;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.09} color="#a7a29a" transparent opacity={0.38} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function GlobeImpact({ progress }: { progress: MutableRefObject<number> }) {
  const globe = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const sparks = useRef<THREE.Points>(null);
  const { scene } = useGLTF("/Assets/Earth.glb");
  const sparkPositions = useMemo(() => {
    const values = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i += 1) {
      const angle = i * 2.399963;
      const radius = 0.25 + (i % 12) * 0.035;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = (i % 17 - 8) * 0.055;
      values[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return values;
  }, []);

  useFrame(() => {
    const impact = THREE.MathUtils.smoothstep(progress.current, 0.78, 0.94);
    if (globe.current) {
      globe.current.visible = progress.current > 0.72;
      globe.current.position.set(0, 0.1, -2.2);
      globe.current.scale.setScalar(THREE.MathUtils.lerp(0.1, 1.8, impact));
      globe.current.rotation.y = progress.current * Math.PI * 2;
    }
    if (ring.current) {
      ring.current.visible = impact > 0.01;
      const pulse = THREE.MathUtils.lerp(0.2, 2.7, impact);
      ring.current.scale.setScalar(pulse);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - impact * 0.65);
      ring.current.rotation.x = Math.PI / 2;
    }
    if (sparks.current) {
      sparks.current.visible = impact > 0.01;
      sparks.current.position.set(0, 0.2, -2.2);
      sparks.current.scale.setScalar(0.5 + impact * 1.8);
      sparks.current.rotation.z = progress.current * 1.4;
    }
  });

  return (
    <group>
      <group ref={globe}>
        <primitive object={scene.clone()} scale={1.1} />
      </group>
      <mesh ref={ring} position={[0, -0.1, -2.2]}>
        <torusGeometry args={[1, 0.035, 12, 64]} />
        <meshBasicMaterial color="#ff5a45" transparent opacity={0.8} toneMapped={false} />
      </mesh>
      <points ref={sparks}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparkPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#ffb347" transparent opacity={0.95} depthWrite={false} sizeAttenuation />
      </points>
      <pointLight position={[0, 0.4, -1.2]} intensity={THREE.MathUtils.smoothstep(progress.current, 0.78, 0.94) * 8} distance={8} color="#ff5a32" />
    </group>
  );
}

function LightTrail({ progress }: { progress: MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const value = new THREE.TubeGeometry(vehicleCurve, 96, 0.035, 6, false);
    value.setDrawRange(0, 0);
    return value;
  }, []);

  useFrame(() => {
    if (!mesh.current) return;
    const reveal = THREE.MathUtils.smoothstep(progress.current, 0.2, 0.82);
    geometry.setDrawRange(0, Math.max(24, Math.floor(geometry.attributes.position.count * reveal)));
  });

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshBasicMaterial color="#55d9ff" transparent opacity={0.72} toneMapped={false} />
    </mesh>
  );
}

function CameraRig({ progress }: { progress: MutableRefObject<number> }) {
  const { camera } = useThree();
  useFrame(() => {
    const p = progress.current;
    const heroExit = THREE.MathUtils.smoothstep(p, 0, 0.25);
    const journey = THREE.MathUtils.smoothstep(p, 0.25, 0.78);
    const impact = THREE.MathUtils.smoothstep(p, 0.78, 1);

    const target = new THREE.Vector3(0, 0.2, 0);
    if (p < 0.25) {
      target.x = THREE.MathUtils.lerp(0, -1.8, heroExit);
      target.y = THREE.MathUtils.lerp(0.2, 0.45, heroExit);
    } else if (p < 0.78) {
      target.copy(vehicleCurve.getPoint(journey));
      target.y += 0.15;
    } else {
      target.set(THREE.MathUtils.lerp(-2.2, 0, impact), 0.1, THREE.MathUtils.lerp(-1.4, -2.2, impact));
    }

    camera.position.x = THREE.MathUtils.lerp(-7.2, -1.2, p);
    camera.position.y = THREE.MathUtils.lerp(2.2, 1.2, p);
    camera.position.z = THREE.MathUtils.lerp(8.5, 9.5, p);
    camera.lookAt(target);
  });
  return null;
}

export default function CinematicExperience({
  progress,
  globeReady,
}: {
  progress: MutableRefObject<number>;
  globeReady: boolean;
}) {
  return (
    <div className="cinematic-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [-7.2, 2.2, 8.5], fov: 34 }}
      >
        <fog attach="fog" args={["#07090d", 9, 24]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 7, 5]} intensity={2.2} color="#dcecff" castShadow />
        <pointLight position={[-4, 2, 4]} intensity={1.4} distance={12} color="#d24b55" />
        <React.Suspense fallback={null}>
          <Laptop progress={progress} />
          <MonsterTruck progress={progress} />
          <DustAndSmoke progress={progress} />
          <LightTrail progress={progress} />
          {globeReady && <GlobeImpact progress={progress} />}
        </React.Suspense>
        <mesh receiveShadow position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#080a0d" roughness={0.32} metalness={0.55} />
        </mesh>
        <CameraRig progress={progress} />
      </Canvas>
    </div>
  );
}
