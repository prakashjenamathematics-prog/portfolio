import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { HiX } from "react-icons/hi";
import {
  FaLayerGroup,
  FaPlay,
  FaPause,
  FaUndo,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";
import StudioLighting from "./StudioLighting";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import { architectureBlueprints3D } from "../../data/architectureBlueprints3D";
import { useThreeD } from "../../context/useThreeD";
import { SambalpuriCardTrim } from "../Sambalpuri/SambalpuriMotifs";

function BlueprintCameraController({ resetNonce, controlsRef }) {
  const { camera } = useThree();
  const isResetting = useRef(false);
  const defaultPos = useMemo(() => new THREE.Vector3(5.6, 3.8, 6.2), []);
  const defaultTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useEffect(() => {
    if (resetNonce > 0) isResetting.current = true;
  }, [resetNonce]);

  useFrame((_, delta) => {
    if (!isResetting.current || !controlsRef.current) return;
    const alpha = Math.min(1, delta * 5);
    camera.position.lerp(defaultPos, alpha);
    controlsRef.current.target.lerp(defaultTarget, alpha);
    controlsRef.current.update();
    if (camera.position.distanceTo(defaultPos) < 0.04) {
      isResetting.current = false;
    }
  });

  return null;
}

/**
 * Single Sculpted Light-Glass & Ivory Architectural Tier Slab
 */
function ArchitecturalLayerSlab({
  layer,
  index,
  total,
  exploded,
  selected,
  onSelect,
}) {
  const groupRef = useRef(null);
  const spacing = exploded ? 1.25 : 0.42;
  const targetY = (total - 1 - index - (total - 1) / 2) * spacing;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      Math.min(1, delta * 6)
    );
  });

  const slabW = 3.8;
  const slabD = 2.15;

  return (
    <group ref={groupRef} position={[0, targetY, 0]}>
      {/* Frosted Alabaster-Glass Tier Slab */}
      <mesh
        castShadow
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <boxGeometry args={[slabW, 0.22, slabD]} />
        <meshPhysicalMaterial
          color={selected ? "#FFFFFF" : "#F3EDE2"}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Brushed-Brass & Semantic Accent Rails */}
      <mesh position={[0, 0.118, slabD / 2 - 0.03]}>
        <boxGeometry args={[slabW, 0.03, 0.055]} />
        <meshStandardMaterial
          color={selected ? "#A8241C" : layer.color}
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.118, -(slabD / 2 - 0.03)]}>
        <boxGeometry args={[slabW, 0.03, 0.055]} />
        <meshStandardMaterial
          color={selected ? "#A8241C" : layer.color}
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>

      {/* Sculpted Sub-Component Architecture Blocks */}
      {layer.nodes.map((nodeName, nIdx) => {
        const offsetX = (nIdx - (layer.nodes.length - 1) / 2) * 1.15;
        return (
          <group key={nodeName} position={[offsetX, 0.22, 0]}>
            <mesh
              castShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelect(index);
              }}
            >
              <boxGeometry args={[0.92, 0.2, 0.96]} />
              <meshStandardMaterial
                color={nIdx === 1 ? layer.color : "#2E2826"}
                roughness={0.48}
                metalness={0.24}
              />
            </mesh>
            <mesh position={[0, 0.106, 0]}>
              <boxGeometry args={[0.84, 0.016, 0.88]} />
              <meshStandardMaterial
                color={selected ? "#C78A2B" : "#FAF6EE"}
                metalness={0.75}
                roughness={0.26}
              />
            </mesh>
          </group>
        );
      })}

      {/* Frosted iPhone-Glass Floating Tag */}
      <Html position={[2.25, 0.12, 0]} center distanceFactor={10.5}>
        <button
          type="button"
          onClick={() => onSelect(index)}
          className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold shadow-xs transition-all ${
            selected
              ? "border-[#A8241C] bg-[#A8241C] text-white"
              : "border-white/90 bg-white/85 backdrop-blur-md text-[#171312] hover:border-[#A8241C]"
          }`}
        >
          T{total - index} · {layer.name.split(" (")[0].slice(0, 26)}
        </button>
      </Html>
    </group>
  );
}

/**
 * Animated Vertical Brass Conduit Columns & Traveling Data-Flow Packets
 */
function DataFlowConduits({ total, exploded, animateFlow }) {
  const packetsRef = useRef([]);
  const spacing = exploded ? 1.25 : 0.42;
  const spanY = (total - 1) * spacing;
  const conduits = useMemo(
    () => [
      { x: -1.15, z: 0.52, dir: -1, color: "#C78A2B" },
      { x: 0, z: -0.52, dir: 1, color: "#A8241C" },
      { x: 1.15, z: 0.52, dir: -1, color: "#4E6B52" },
    ],
    []
  );

  useFrame((state) => {
    if (!animateFlow) return;
    const t = state.clock.getElapsedTime();
    packetsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const c = conduits[idx % conduits.length];
      const phase = (t * 0.42 + idx * 0.31) % 1;
      const y =
        c.dir < 0 ? spanY / 2 - phase * spanY : -spanY / 2 + phase * spanY;
      mesh.position.set(c.x, y, c.z);
    });
  });

  return (
    <group>
      {conduits.map((c, idx) => (
        <mesh
          key={idx}
          position={[c.x, 0, c.z]}
          scale={[1, Math.max(0.8, spanY + 0.4), 1]}
        >
          <cylinderGeometry args={[0.018, 0.018, 1, 8]} />
          <meshStandardMaterial
            color="#C78A2B"
            metalness={0.82}
            roughness={0.28}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}

      {animateFlow &&
        [0, 1, 2, 3, 4, 5].map((pIdx) => {
          const c = conduits[pIdx % conduits.length];
          return (
            <mesh
              key={pIdx}
              ref={(el) => {
                packetsRef.current[pIdx] = el;
              }}
              position={[c.x, 0, c.z]}
            >
              <sphereGeometry args={[0.064, 12, 12]} />
              <meshStandardMaterial
                color={c.color}
                roughness={0.25}
                metalness={0.35}
              />
            </mesh>
          );
        })}
    </group>
  );
}

export default function Architecture3DModal({ project, onClose }) {
  const { is3DEnabled } = useThreeD();
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);
  const [exploded, setExploded] = useState(true);
  const [animateFlow, setAnimateFlow] = useState(true);
  const [resetNonce, setResetNonce] = useState(0);
  const controlsRef = useRef(null);

  const blueprint = project
    ? architectureBlueprints3D[project.diagramType]
    : null;

  useEffect(() => {
    setSelectedLayerIdx(0);
    setExploded(true);
    setAnimateFlow(true);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.body.style.cursor = "auto";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project || !blueprint) return null;

  const activeLayer = blueprint.layers[selectedLayerIdx] || blueprint.layers[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171312]/45 backdrop-blur-md p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${blueprint.title} — 3D Architecture Blueprint`}
      onClick={onClose}
    >
      <div
        className="glass-card relative flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden bg-white/88 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <SambalpuriCardTrim />

        {/* Frosted Apple-Glass Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C78A2B]/20 bg-white/75 backdrop-blur-xl px-4 sm:px-6 py-3.5">
          <div className="min-w-0">
            <p className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#A8241C]">
              Interactive 3D Exploded Layer Blueprint
            </p>
            <h3 className="truncate font-serif text-lg sm:text-xl font-bold text-[#171312]">
              {blueprint.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {is3DEnabled && (
              <>
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className="glass-pill inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#171312] hover:text-[#A8241C]"
                >
                  <FaLayerGroup className="text-[10px] text-[#A8241C]" />
                  {exploded ? "Stack" : "Explode"}
                </button>
                <button
                  type="button"
                  onClick={() => setAnimateFlow((v) => !v)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1 font-mono-tech text-[11px] font-semibold transition-all ${
                    animateFlow
                      ? "bg-[#A8241C] text-white shadow-xs"
                      : "glass-pill text-[#3E3631]"
                  }`}
                >
                  {animateFlow ? (
                    <FaPause className="text-[9px]" />
                  ) : (
                    <FaPlay className="text-[9px]" />
                  )}
                  Data Flow
                </button>
                <button
                  type="button"
                  aria-label="Reset 3D camera"
                  onClick={() => setResetNonce((n) => n + 1)}
                  className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#3E3631] hover:text-[#A8241C]"
                >
                  <FaUndo className="text-xs" />
                </button>
              </>
            )}

            <button
              type="button"
              aria-label="Close 3D Architecture modal"
              onClick={onClose}
              className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-xl text-[#171312] hover:bg-[#A8241C] hover:text-white transition-colors"
            >
              <HiX />
            </button>
          </div>
        </div>

        {/* Main Body: 3D Interactive Viewport + Layer Inspector */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
          {/* Left: Luminous 3D Viewport (or Lite Layer Stack) */}
          <div className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#C78A2B]/20 bg-gradient-to-b from-[#FAF7F0] to-[#EFE8DB]">
            {is3DEnabled ? (
              <WebGLErrorBoundary>
                <Canvas
                  shadows
                  dpr={[1, 2]}
                  camera={{
                    position: [5.6, 3.8, 6.2],
                    fov: 38,
                    near: 0.1,
                    far: 45,
                  }}
                  gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                  }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <StudioLighting shadowMapSize={512} />
                  <BlueprintCameraController
                    resetNonce={resetNonce}
                    controlsRef={controlsRef}
                  />

                  <group position={[-0.35, 0, 0]}>
                    {blueprint.layers.map((layer, idx) => (
                      <ArchitecturalLayerSlab
                        key={layer.id}
                        layer={layer}
                        index={idx}
                        total={blueprint.layers.length}
                        exploded={exploded}
                        selected={selectedLayerIdx === idx}
                        onSelect={setSelectedLayerIdx}
                      />
                    ))}
                    <DataFlowConduits
                      total={blueprint.layers.length}
                      exploded={exploded}
                      animateFlow={animateFlow}
                    />
                  </group>

                  <OrbitControls
                    ref={controlsRef}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.07}
                    minDistance={4.2}
                    maxDistance={12}
                  />
                </Canvas>
              </WebGLErrorBoundary>
            ) : (
              <div className="flex h-full flex-col justify-center gap-3 p-5 sm:p-7">
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#A8241C]">
                  Lite Mode Exploded Layer Stack (Click a Tier)
                </p>
                {blueprint.layers.map((layer, idx) => {
                  const active = selectedLayerIdx === idx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerIdx(idx)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-[#A8241C] bg-white/95 shadow-sm"
                          : "border-white/80 bg-white/65 hover:bg-white/85"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-sm font-bold text-[#171312]">
                          {layer.name}
                        </span>
                        <span className="font-mono-tech text-[10px] font-semibold text-[#B57618]">
                          {layer.protocol}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {layer.nodes.map((n) => (
                          <span
                            key={n}
                            className="glass-pill rounded-lg px-2 py-0.5 font-mono-tech text-[10px] text-[#3E3631]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {is3DEnabled && (
              <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/90 bg-white/80 backdrop-blur-md px-3 py-1 font-mono-tech text-[10px] font-medium text-[#3E3631] shadow-xs">
                Drag to orbit · Scroll to zoom · Click any tier to inspect
              </div>
            )}
          </div>

          {/* Right: Frosted Glass Layer Inspector Panel */}
          <div className="flex flex-col justify-between overflow-y-auto lg:col-span-5 bg-white/75 backdrop-blur-xl p-5 sm:p-6">
            <div>
              {/* Key System Metrics */}
              <div className="flex flex-wrap gap-1.5 pb-4 border-b border-[#C78A2B]/20">
                {blueprint.metrics.map((m) => (
                  <span
                    key={m}
                    className="glass-pill rounded-xl px-2.5 py-1 font-mono-tech text-[10.5px] font-semibold text-[#A8241C]"
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Selectable Layer List */}
              <div className="mt-4">
                <p className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#6C625B] mb-2">
                  Architectural Tiers ({blueprint.layers.length})
                </p>
                <div className="flex flex-col gap-1.5">
                  {blueprint.layers.map((layer, idx) => {
                    const active = selectedLayerIdx === idx;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedLayerIdx(idx)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                          active
                            ? "border-[#A8241C]/60 bg-white text-[#171312] font-semibold shadow-xs"
                            : "border-white/80 bg-white/55 text-[#3E3631] hover:bg-white/85"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rotate-45"
                            style={{ backgroundColor: layer.color }}
                          />
                          <span className="truncate">{layer.name}</span>
                        </span>
                        <span className="shrink-0 font-mono-tech text-[10px] font-semibold text-[#A8241C]">
                          T{blueprint.layers.length - idx}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Tier Specification */}
              <div className="mt-5 glass-subpanel rounded-2xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#A8241C]">
                    {activeLayer.role}
                  </span>
                  <span className="font-mono-tech text-[10.5px] font-semibold text-[#4E6B52]">
                    {activeLayer.protocol}
                  </span>
                </div>

                <h4 className="mt-1.5 font-serif text-base font-bold text-[#171312]">
                  {activeLayer.name}
                </h4>

                <p className="mt-2 prose-justify text-xs sm:text-[13px] leading-6 text-[#3E3631]">
                  {activeLayer.specs}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeLayer.nodes.map((node) => (
                    <span
                      key={node}
                      className="glass-pill rounded-lg px-2 py-0.5 font-mono-tech text-[10.5px] font-medium text-[#171312]"
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-5 pt-4 border-t border-[#C78A2B]/20 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-[#171312] hover:text-[#A8241C]"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#A8241C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#8E1D17]"
                  >
                    <FaExternalLinkAlt className="text-[10px]" />
                    Live Site
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="glass-pill min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-semibold text-[#3E3631] hover:text-[#171312]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
