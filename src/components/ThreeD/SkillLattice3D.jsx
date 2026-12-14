import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import StudioLighting from "./StudioLighting";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

const CATEGORY_COLORS = {
  "Programming Languages": "#A8241C",
  "Web, Mobile & REST APIs": "#C78A2B",
  "Databases & Core CS": "#B85D3B",
  "AI, ML & Geospatial Libraries": "#4E6B52",
  "Cloud Infrastructure & Linux": "#1E293B",
  "Developer & AI-Assisted Tools": "#8C4A32",
};

function LatticeGraph({
  skillGroups,
  activeCategory,
  selectedSkill,
  onSelectSkill,
}) {
  const groupRef = useRef(null);

  const { hubs, skillNodes, warpLinesGeo, crossWeftGeo } = useMemo(() => {
    const hubList = [];
    const nodes = [];
    const warpCoords = [];
    const crossCoords = [];

    const ringRadius = 2.85;
    skillGroups.forEach((grp, gIdx) => {
      const angle = (gIdx / skillGroups.length) * Math.PI * 2;
      const hx = Math.cos(angle) * ringRadius;
      const hz = Math.sin(angle) * ringRadius;
      const hy = gIdx % 2 === 0 ? 0.55 : -0.45;
      const color = CATEGORY_COLORS[grp.category] || "#C78A2B";

      hubList.push({
        id: grp.category,
        label: grp.shortLabel || grp.category,
        category: grp.category,
        pos: [hx, hy, hz],
        color,
      });

      const nextAngle =
        (((gIdx + 1) % skillGroups.length) / skillGroups.length) * Math.PI * 2;
      const nx = Math.cos(nextAngle) * ringRadius;
      const nz = Math.sin(nextAngle) * ringRadius;
      const ny = (gIdx + 1) % 2 === 0 ? 0.55 : -0.45;
      crossCoords.push(hx, hy, hz, nx, ny, nz);

      grp.items.forEach((skillName, sIdx) => {
        const localAngle = (sIdx / grp.items.length) * Math.PI * 2 + angle;
        const r = 1.05 + (sIdx % 2) * 0.25;
        const sx = hx + Math.cos(localAngle) * r;
        const sz = hz + Math.sin(localAngle) * r;
        const sy = hy + ((sIdx % 3) - 1) * 0.42;

        nodes.push({
          id: `${grp.category}::${skillName}`,
          name: skillName,
          category: grp.category,
          summary: grp.summary,
          pos: [sx, sy, sz],
          color,
        });

        warpCoords.push(hx, hy, hz, sx, sy, sz);
      });
    });

    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute("position", new THREE.Float32BufferAttribute(warpCoords, 3));

    const cGeo = new THREE.BufferGeometry();
    cGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(crossCoords, 3)
    );

    return {
      hubs: hubList,
      skillNodes: nodes,
      warpLinesGeo: wGeo,
      crossWeftGeo: cGeo,
    };
  }, [skillGroups]);

  useEffect(() => {
    return () => {
      warpLinesGeo.dispose();
      crossWeftGeo.dispose();
      document.body.style.cursor = "auto";
    };
  }, [warpLinesGeo, crossWeftGeo]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.085;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Woven Sambalpuri Spindle Core */}
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#A8241C" metalness={0.45} roughness={0.32} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.85, 0.018, 10, 64]} />
        <meshStandardMaterial color="#C78A2B" metalness={0.84} roughness={0.26} />
      </mesh>

      {/* Woven Hexagonal Loom Weft Threads */}
      <lineSegments geometry={crossWeftGeo}>
        <lineBasicMaterial color="#B57618" transparent opacity={0.65} />
      </lineSegments>

      {/* Warp Strands Connecting Hubs to Skill Nodes */}
      <lineSegments geometry={warpLinesGeo}>
        <lineBasicMaterial color="#6C625B" transparent opacity={0.32} />
      </lineSegments>

      {/* 6 Category Hubs */}
      {hubs.map((hub) => {
        const isHighlighted =
          activeCategory === "All" || activeCategory === hub.category;
        return (
          <group key={hub.id} position={hub.pos}>
            <mesh
              castShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelectSkill({
                  name: hub.category,
                  category: hub.category,
                  summary:
                    skillGroups.find((g) => g.category === hub.category)
                      ?.summary || "",
                });
              }}
            >
              <dodecahedronGeometry args={[0.25, 0]} />
              <meshStandardMaterial
                color={hub.color}
                metalness={0.55}
                roughness={0.3}
                transparent
                opacity={isHighlighted ? 1 : 0.22}
              />
            </mesh>
            {isHighlighted && (
              <Html position={[0, 0.42, 0]} center distanceFactor={11}>
                <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/95 bg-white/88 backdrop-blur-md px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#171312] shadow-xs">
                  {hub.label}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Individual Woven Skill Nodes */}
      {skillNodes.map((node) => {
        const isHighlighted =
          activeCategory === "All" || activeCategory === node.category;
        const isSelected = selectedSkill?.name === node.name;
        return (
          <group key={node.id} position={node.pos}>
            <mesh
              scale={isSelected ? 1.55 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSkill(node);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onSelectSkill(node);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
            >
              <boxGeometry args={[0.115, 0.115, 0.115]} />
              <meshStandardMaterial
                color={isSelected ? "#A8241C" : node.color}
                metalness={0.42}
                roughness={0.32}
                transparent
                opacity={isHighlighted ? 0.96 : 0.18}
              />
            </mesh>

            {(isSelected || activeCategory === node.category) && (
              <Html position={[0, 0.22, 0]} center distanceFactor={12}>
                <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/90 backdrop-blur-md px-2 py-0.5 text-[9.5px] font-semibold text-[#171312] shadow-xs">
                  {node.name}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function SkillLattice3D({ skillGroups }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState({
    name: "Python",
    category: "Programming Languages",
    summary: skillGroups[0]?.summary || "",
  });

  return (
    <div className="glass-card overflow-hidden">
      {/* Frosted Category Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C78A2B]/20 bg-white/70 backdrop-blur-xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className={`min-h-[34px] rounded-xl px-3 py-1 font-mono-tech text-[11px] font-semibold transition-all ${
              activeCategory === "All"
                ? "bg-[#A8241C] text-white shadow-xs"
                : "glass-pill text-[#3E3631] hover:text-[#A8241C]"
            }`}
          >
            All Categories
          </button>
          {skillGroups.map((grp) => {
            const active = activeCategory === grp.category;
            return (
              <button
                key={grp.category}
                type="button"
                onClick={() => setActiveCategory(grp.category)}
                className={`min-h-[34px] rounded-xl px-3 py-1 font-mono-tech text-[11px] font-semibold transition-all ${
                  active
                    ? "bg-[#A8241C] text-white shadow-xs"
                    : "glass-pill text-[#3E3631] hover:text-[#A8241C]"
                }`}
              >
                {grp.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Luminous 3D Woven Skill Lattice Canvas */}
      <div className="h-[380px] sm:h-[440px] w-full cursor-grab active:cursor-grabbing bg-gradient-to-b from-white/55 via-[#FAF6EE]/45 to-[#F3ECE0]/55">
        <WebGLErrorBoundary>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 2.8, 7.6], fov: 42, near: 0.1, far: 45 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
          >
            <StudioLighting shadowMapSize={512} />
            <LatticeGraph
              skillGroups={skillGroups}
              activeCategory={activeCategory}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
            />
            <OrbitControls
              enablePan={false}
              enableDamping
              dampingFactor={0.07}
              minDistance={4.2}
              maxDistance={12}
            />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Selected Node Frosted Readout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#C78A2B]/20 bg-white/75 backdrop-blur-xl px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-base font-bold text-[#171312]">
              {selectedSkill?.name}
            </span>
            <span className="glass-pill rounded-full px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold text-[#A8241C]">
              {selectedSkill?.category}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#4D443E] leading-5">
            {selectedSkill?.summary}
          </p>
        </div>
        <span className="shrink-0 font-mono-tech text-[10.5px] text-[#6C625B]">
          Hover or click nodes · Drag to orbit
        </span>
      </div>
    </div>
  );
}
