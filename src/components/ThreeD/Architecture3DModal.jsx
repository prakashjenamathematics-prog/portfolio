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
 * Single Sculpted Architectural Tier Slab with Component Blocks & Brass Frame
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
      {/* Matte Slate Slab */}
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
        <meshStandardMaterial
          color={selected ? "#2A2431" : "#1D1A23"}
          roughness={0.7}
          metalness={0.22}
        />
      </mesh>

      {/* Brushed-Brass Accent Edge Rail */}
      <mesh position={[0, 0.118, slabD / 2 - 0.03]}>
        <boxGeometry args={[slabW, 0.028, 0.05]} />
        <meshStandardMaterial
          color={selected ? "#E2A03F" : layer.color}
          metalness={0.82}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.118, -(slabD / 2 - 0.03)]}>
        <boxGeometry args={[slabW, 0.028, 0.05]} />
        <meshStandardMaterial
          color={selected ? "#E2A03F" : layer.color}
          metalness={0.82}
          roughness={0.25}
        />
      </mesh>

      {/* 3 Sculpted Sub-Component Architecture Blocks on Top of Slab */}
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
                color={nIdx === 1 ? layer.color : "#25222B"}
                roughness={0.55}
                metalness={0.28}
              />
            </mesh>
            <mesh position={[0, 0.106, 0]}>
              <boxGeometry args={[0.84, 0.016, 0.88]} />
              <meshStandardMaterial
                color={selected ? "#E2A03F" : "#C5BEB2"}
                metalness={0.8}
                roughness={0.3}
              />
            </mesh>
          </group>
        );
      })}

      {/* Crisp Tier Floating Tag on Right Margin */}
      <Html position={[2.25, 0.12, 0]} center distanceFactor={10.5}>
        <button
          type="button"
          onClick={() => onSelect(index)}
          className={`whitespace-nowrap rounded border px-2 py-0.5 font-mono-tech text-[10px] font-semibold transition-colors ${
            selected
              ? "border-[#E2A03F] bg-[#C83E2B] text-[#F4EFE6]"
              : "border-[#E2A03F]/35 bg-[#100E12]/90 text-[#F4EFE6] hover:border-[#E2A03F]"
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
      { x: -1.15, z: 0.52, dir: -1, color: "#E2A03F" },
      { x: 0, z: -0.52, dir: 1, color: "#C83E2B" },
      { x: 1.15, z: 0.52, dir: -1, color: "#7C9070" },
    ],
    []
  );

  useFrame((state) => {
    if (!animateFlow) return;
    const t = state.clock.getElapsedTime();
    packetsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const c = conduits[idx % conduits.length];
      const phase = ((t * 0.42 + idx * 0.31) % 1);
      const y = c.dir < 0 ? spanY / 2 - phase * spanY : -spanY / 2 + phase * spanY;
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
          <cylinderGeometry args={[0.016, 0.016, 1, 8]} />
          <meshStandardMaterial
            color="#E2A03F"
            metalness={0.85}
            roughness={0.3}
            transparent
            opacity={0.45}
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
              <sphereGeometry args={[0.062, 12, 12]} />
              <meshStandardMaterial
                color={c.color}
                emissive={c.color}
                emissiveIntensity={0.65}
                roughness={0.25}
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09080B]/88 p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${blueprint.title} — 3D Architecture Blueprint`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[#E2A03F]/40 bg-[#100E12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <SambalpuriCardTrim />

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2A03F]/20 bg-[#18151C] px-4 sm:px-6 py-3.5">
          <div className="min-w-0">
            <p className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#E2A03F]">
              Interactive 3D Exploded Layer Blueprint
            </p>
            <h3 className="truncate font-serif text-lg sm:text-xl font-bold text-[#F4EFE6]">
              {blueprint.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {is3DEnabled && (
              <>
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[#E2A03F]/30 bg-[#100E12] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#F4EFE6] hover:border-[#E2A03F]"
                >
                  <FaLayerGroup className="text-[10px] text-[#E2A03F]" />
                  {exploded ? "Stack" : "Explode"}
                </button>
                <button
                  type="button"
                  onClick={() => setAnimateFlow((v) => !v)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded border px-3 py-1 font-mono-tech text-[11px] font-medium transition-colors ${
                    animateFlow
                      ? "border-[#C83E2B] bg-[#C83E2B] text-[#F4EFE6]"
                      : "border-[#E2A03F]/30 bg-[#100E12] text-[#C5BEB2]"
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E2A03F]/30 bg-[#100E12] text-[#C5BEB2] hover:border-[#E2A03F] hover:text-[#F4EFE6]"
                >
                  <FaUndo className="text-xs" />
                </button>
              </>
            )}

            <button
              type="button"
              aria-label="Close 3D Architecture modal"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E2A03F]/35 bg-[#25222B] text-xl text-[#F4EFE6] hover:border-[#C83E2B] hover:bg-[#C83E2B]"
            >
              <HiX />
            </button>
          </div>
        </div>

        {/* Main Body: 3D Interactive Canvas + Clickable Layer Inspector */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
          {/* Left: 3D Blueprint Viewport (or Lite Layer Stack) */}
          <div className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E2A03F]/20 bg-[#141118]">
            {is3DEnabled ? (
              <WebGLErrorBoundary>
                <Canvas
                  shadows
                  dpr={[1, 2]}
                  camera={{ position: [5.6, 3.8, 6.2], fov: 38, near: 0.1, far: 45 }}
                  gl={{ antialias: true, powerPreference: "high-performance" }}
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
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E2A03F]">
                  Lite Mode Exploded Layer Stack (Click a Tier)
                </p>
                {blueprint.layers.map((layer, idx) => {
                  const active = selectedLayerIdx === idx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerIdx(idx)}
                      className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[#E2A03F] bg-[#25222B]"
                          : "border-[#E2A03F]/20 bg-[#18151C] hover:border-[#E2A03F]/45"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-sm font-bold text-[#F4EFE6]">
                          {layer.name}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#E2A03F]">
                          {layer.protocol}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {layer.nodes.map((n) => (
                          <span
                            key={n}
                            className="rounded border border-[#E2A03F]/20 bg-[#100E12] px-2 py-0.5 font-mono-tech text-[10px] text-[#C5BEB2]"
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
              <div className="pointer-events-none absolute bottom-3 left-3 rounded border border-[#E2A03F]/25 bg-[#100E12]/85 px-2.5 py-1 font-mono-tech text-[10px] text-[#C5BEB2]">
                Drag to orbit · Scroll to zoom · Click any tier to inspect
              </div>
            )}
          </div>

          {/* Right: Technical Layer Inspector Panel */}
          <div className="flex flex-col justify-between overflow-y-auto lg:col-span-5 bg-[#18151C] p-5 sm:p-6">
            <div>
              {/* Key System Metrics */}
              <div className="flex flex-wrap gap-1.5 pb-4 border-b border-[#E2A03F]/15">
                {blueprint.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded border border-[#E2A03F]/30 bg-[#100E12] px-2.5 py-1 font-mono-tech text-[10.5px] font-medium text-[#E2A03F]"
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Selectable Layer Pills */}
              <div className="mt-4">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#928A7F] mb-2">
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
                        className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? "border-[#E2A03F] bg-[#25222B] text-[#F4EFE6] font-semibold"
                            : "border-[#E2A03F]/15 bg-[#100E12] text-[#C5BEB2] hover:border-[#E2A03F]/40"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rotate-45"
                            style={{ backgroundColor: layer.color }}
                          />
                          <span className="truncate">{layer.name}</span>
                        </span>
                        <span className="shrink-0 font-mono-tech text-[10px] text-[#E2A03F]">
                          T{blueprint.layers.length - idx}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Tier Technical Specification */}
              <div className="mt-5 rounded-lg border border-[#E2A03F]/30 bg-[#100E12] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#E2A03F]">
                    {activeLayer.role}
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-[#7C9070]">
                    {activeLayer.protocol}
                  </span>
                </div>

                <h4 className="mt-1.5 font-serif text-base font-bold text-[#F4EFE6]">
                  {activeLayer.name}
                </h4>

                <p className="mt-2 prose-justify text-xs sm:text-[13px] leading-6 text-[#C5BEB2]">
                  {activeLayer.specs}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeLayer.nodes.map((node) => (
                    <span
                      key={node}
                      className="rounded border border-[#E2A03F]/25 bg-[#18151C] px-2 py-0.5 font-mono-tech text-[10.5px] text-[#F4EFE6]"
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-5 pt-4 border-t border-[#E2A03F]/15 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E2A03F]/35 bg-[#100E12] px-3.5 py-1.5 text-xs font-semibold text-[#F4EFE6] hover:border-[#E2A03F]"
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
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#C83E2B] px-3.5 py-1.5 text-xs font-semibold text-[#F4EFE6] hover:bg-[#B23322]"
                  >
                    <FaExternalLinkAlt className="text-[10px]" />
                    Live Site
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] rounded-md border border-[#E2A03F]/30 px-4 py-1.5 text-xs font-semibold text-[#C5BEB2] hover:text-[#F4EFE6]"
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
