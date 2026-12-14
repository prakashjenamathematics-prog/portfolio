import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import StudioLighting from "./StudioLighting";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import {
  odishaOutline,
  odishaDistrictNodes,
  odishaGisEdges,
} from "../../data/odishaGeoData";
import HeroDioramaLite from "./HeroDioramaLite";

const CAMERA_PRESETS = {
  overview: {
    label: "Overview",
    position: [4.6, 3.65, 5.1],
    target: [0, 0.32, 0],
  },
  gis: {
    label: "Odisha GIS",
    position: [-1.1, 4.3, 3.3],
    target: [-0.25, 0.25, 0.15],
  },
  mathCloud: {
    label: "Math & Cloud",
    position: [3.9, 2.55, 2.75],
    target: [1.1, 0.72, -0.35],
  },
};

function CameraRig({ presetKey, controlsRef }) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const isTransitioning = useRef(false);
  const lastPreset = useRef(presetKey);

  useEffect(() => {
    if (lastPreset.current !== presetKey) {
      lastPreset.current = presetKey;
      isTransitioning.current = true;
    }
  }, [presetKey]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;
    const preset = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.overview;
    desiredPos.set(...preset.position);
    desiredTarget.set(...preset.target);

    const alpha = Math.min(1, delta * 4.2);
    camera.position.lerp(desiredPos, alpha);
    controlsRef.current.target.lerp(desiredTarget, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget) < 0.03
    ) {
      isTransitioning.current = false;
    }
  });

  return null;
}

/**
 * Extruded Terracotta Clay 3D Relief Map of Odisha + 30 District Telemetry Pins + Brass GIS Mesh
 */
function OdishaReliefMap() {
  const pulseRef = useRef(null);
  const arcBeadRef = useRef(null);

  // Build real Odisha ExtrudeGeometry from Survey of India polygon
  const { mapGeo, edgeLineGeo, arcCurve, arcTubeGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    odishaOutline.forEach(([x, y], i) => {
      const sx = x * 0.85;
      const sy = y * 0.85;
      if (i === 0) shape.moveTo(sx, sy);
      else shape.lineTo(sx, sy);
    });
    shape.closePath();

    const extruded = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 3,
      curveSegments: 12,
    });
    extruded.rotateX(-Math.PI / 2);

    // Build brushed-brass district GIS network line segments
    const positions = [];
    odishaGisEdges.forEach(([aIdx, bIdx]) => {
      const a = odishaDistrictNodes[aIdx];
      const b = odishaDistrictNodes[bIdx];
      if (!a || !b) return;
      positions.push(a.x * 0.85, 0.265, -a.y * 0.85);
      positions.push(b.x * 0.85, 0.265, -b.y * 0.85);
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    // Animated brushed-brass parabolic arc connecting Odisha -> Bengaluru plinth beacon
    const start = new THREE.Vector3(0.45, 0.3, -0.1);
    const mid = new THREE.Vector3(-0.65, 1.55, 0.92);
    const end = new THREE.Vector3(-1.82, 0.22, 1.48);
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tube = new THREE.TubeGeometry(curve, 44, 0.016, 8, false);

    return {
      mapGeo: extruded,
      edgeLineGeo: lineGeo,
      arcCurve: curve,
      arcTubeGeo: tube,
    };
  }, []);

  useEffect(() => {
    return () => {
      mapGeo.dispose();
      edgeLineGeo.dispose();
      arcTubeGeo.dispose();
    };
  }, [mapGeo, edgeLineGeo, arcTubeGeo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const s = 1 + Math.sin(t * 2.6) * 0.16;
      pulseRef.current.scale.set(s, 1, s);
    }
    if (arcBeadRef.current) {
      const u = (t * 0.24) % 1;
      const pt = arcCurve.getPoint(u);
      arcBeadRef.current.position.copy(pt);
    }
  });

  // Pick a curated subset of 14 distributed district pins so tabletop stays sculptural and clean
  const pins = useMemo(
    () => odishaDistrictNodes.filter((_, i) => i % 2 === 0),
    []
  );

  return (
    <group position={[-0.35, 0.16, 0.08]}>
      {/* Carved Matte Terracotta Clay Relief Map of Odisha */}
      <mesh geometry={mapGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color="#B85D3B"
          roughness={0.78}
          metalness={0.08}
        />
      </mesh>

      {/* Brushed-Brass GIS District Network Lines */}
      <lineSegments geometry={edgeLineGeo}>
        <lineBasicMaterial color="#E2A03F" transparent opacity={0.78} />
      </lineSegments>

      {/* District Village Telemetry Pins */}
      {pins.map((d, idx) => (
        <group
          key={d.name}
          position={[d.x * 0.85, 0.27, -d.y * 0.85]}
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.08, 8]} />
            <meshStandardMaterial
              color="#E2A03F"
              metalness={0.85}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0.055, 0]}>
            <sphereGeometry args={[idx % 3 === 0 ? 0.032 : 0.024, 12, 12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#C83E2B" : "#E2A03F"}
              emissive={idx % 3 === 0 ? "#C83E2B" : "#E2A03F"}
              emissiveIntensity={0.45}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Odisha -> Bengaluru Brass Arc */}
      <mesh geometry={arcTubeGeo} castShadow>
        <meshStandardMaterial
          color="#E2A03F"
          metalness={0.88}
          roughness={0.24}
        />
      </mesh>

      {/* Traveling Brass/Kumkum Telemetry Bead */}
      <mesh ref={arcBeadRef} castShadow>
        <sphereGeometry args={[0.052, 16, 16]} />
        <meshStandardMaterial
          color="#F4EFE6"
          emissive="#E2A03F"
          emissiveIntensity={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* Bengaluru Destination Marker on Plinth */}
      <group position={[-1.82, 0.06, 1.48]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.16, 0.19, 0.12, 24]} />
          <meshStandardMaterial
            color="#25222B"
            roughness={0.65}
            metalness={0.2}
          />
        </mesh>
        <mesh
          ref={pulseRef}
          position={[0, 0.065, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.09, 0.135, 24]} />
          <meshStandardMaterial
            color="#C83E2B"
            emissive="#C83E2B"
            emissiveIntensity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color="#C83E2B"
            metalness={0.3}
            roughness={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Sculpted Brushed-Brass 3D Gaussian / Stochastic Probability Curve
 * Honoring M.Sc. Mathematics & Assistant Professor of Probability & Stochastic Processes
 */
function StochasticBrassCurve() {
  const waveGroupRef = useRef(null);

  const { tubeGeo, ordinatePosts } = useMemo(() => {
    const pts = [];
    const posts = [];
    const count = 42;
    for (let i = 0; i <= count; i++) {
      const u = (i / count) * 2 - 1; // [-1, 1]
      const x = u * 1.15;
      const gaussian = Math.exp(-3.4 * u * u) * 1.05;
      const harmonic = Math.sin(u * Math.PI * 2.5) * 0.09 * Math.exp(-1.2 * u * u);
      const y = 0.16 + gaussian + harmonic;
      const z = Math.cos(u * Math.PI * 1.5) * 0.18;
      pts.push(new THREE.Vector3(x, y, z));
      if (i % 5 === 0 && i > 0 && i < count) {
        posts.push({ x, y, z });
      }
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 64, 0.028, 12, false);
    return { tubeGeo: tube, ordinatePosts: posts };
  }, []);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
    };
  }, [tubeGeo]);

  useFrame((state) => {
    if (!waveGroupRef.current) return;
    const t = state.clock.getElapsedTime();
    waveGroupRef.current.position.y = 0.18 + Math.sin(t * 1.35) * 0.035;
  });

  return (
    <group position={[1.45, 0.18, -0.62]} rotation={[0, -0.45, 0]}>
      {/* Slate Datum Pedestal */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.45, 0.1, 0.56]} />
        <meshStandardMaterial color="#25222B" roughness={0.72} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.105, 0]}>
        <boxGeometry args={[2.32, 0.014, 0.02]} />
        <meshStandardMaterial color="#E2A03F" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Breathing Brushed-Brass Stochastic Curve */}
      <group ref={waveGroupRef} position={[0, 0.18, 0]}>
        <mesh geometry={tubeGeo} castShadow>
          <meshStandardMaterial
            color="#E2A03F"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>

        {/* Ordinate Brass Sample Bars */}
        {ordinatePosts.map((p, idx) => (
          <group key={idx} position={[p.x, p.y / 2, p.z]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.008, 0.008, p.y, 8]} />
              <meshStandardMaterial
                color="#7C9070"
                metalness={0.5}
                roughness={0.45}
              />
            </mesh>
            <mesh position={[0, p.y / 2, 0]}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshStandardMaterial
                color="#C83E2B"
                metalness={0.35}
                roughness={0.35}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Stepped Slate & Brushed-Brass Multi-AZ AWS 2-Tier Cloud Blocks on Plinth Corners
 */
function CloudArchitectureBlocks() {
  const tiers = [
    { pos: [1.55, 0.34, 1.18], size: [0.68, 0.34, 0.68], color: "#25222B" },
    { pos: [1.55, 0.66, 1.18], size: [0.46, 0.3, 0.46], color: "#18151C" },
    { pos: [2.05, 0.28, 0.62], size: [0.42, 0.22, 0.42], color: "#25222B" },
    { pos: [-1.72, 0.3, -1.25], size: [0.58, 0.28, 0.58], color: "#25222B" },
    { pos: [-1.72, 0.54, -1.25], size: [0.36, 0.2, 0.36], color: "#7C9070" },
  ];

  return (
    <group>
      {tiers.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.68}
              metalness={0.22}
            />
          </mesh>
          {/* Top Brushed-Brass Architectural Cap */}
          <mesh position={[0, b.size[1] / 2 + 0.012, 0]}>
            <boxGeometry args={[b.size[0] * 0.92, 0.02, b.size[2] * 0.92]} />
            <meshStandardMaterial
              color="#E2A03F"
              metalness={0.88}
              roughness={0.25}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Full Sculptural Tabletop Rig with Gentle Cursor Parallax
 */
function TabletopScene({ presetKey, controlsRef }) {
  const rigRef = useRef(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const targetRotY = state.pointer.x * 0.09;
    const targetRotX = -state.pointer.y * 0.045;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 2.5)
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 2.5)
    );
  });

  return (
    <>
      <StudioLighting shadowMapSize={1024} />
      <CameraRig presetKey={presetKey} controlsRef={controlsRef} />

      <group ref={rigRef} position={[0, -0.15, 0]}>
        {/* Main Beveled Matte Dark Slate Plinth */}
        <mesh position={[0, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[5.4, 0.3, 4.1]} />
          <meshStandardMaterial
            color="#1E1B24"
            roughness={0.82}
            metalness={0.14}
          />
        </mesh>

        {/* Brushed-Brass Perimeter Inlay Frame */}
        <mesh position={[0, 0.158, 0]}>
          <boxGeometry args={[5.16, 0.018, 3.86]} />
          <meshStandardMaterial
            color="#25222B"
            roughness={0.78}
            metalness={0.15}
          />
        </mesh>
        {/* 4 Fine Brass Border Strips */}
        <mesh position={[0, 0.172, 1.94]}>
          <boxGeometry args={[5.2, 0.016, 0.035]} />
          <meshStandardMaterial color="#E2A03F" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.172, -1.94]}>
          <boxGeometry args={[5.2, 0.016, 0.035]} />
          <meshStandardMaterial color="#E2A03F" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[2.59, 0.172, 0]}>
          <boxGeometry args={[0.035, 0.016, 3.92]} />
          <meshStandardMaterial color="#E2A03F" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[-2.59, 0.172, 0]}>
          <boxGeometry args={[0.035, 0.016, 3.92]} />
          <meshStandardMaterial color="#E2A03F" metalness={0.88} roughness={0.25} />
        </mesh>

        {/* 4 Corner Pasapalli Kumkum Studs */}
        {[
          [-2.42, 0.18, -1.78],
          [2.42, 0.18, -1.78],
          [-2.42, 0.18, 1.78],
          [2.42, 0.18, 1.78],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.12, 0.03, 0.12]} />
            <meshStandardMaterial color="#C83E2B" roughness={0.45} metalness={0.2} />
          </mesh>
        ))}

        {/* 1. Real Extruded 3D Relief Map of Odisha */}
        <OdishaReliefMap />

        {/* 2. Sculpted Brushed-Brass Stochastic Probability Curve */}
        <StochasticBrassCurve />

        {/* 3. Architectural Multi-AZ Cloud Blocks */}
        <CloudArchitectureBlocks />

        {/* Crisp Architectural Annotations */}
        <Html position={[-0.25, 0.85, -0.55]} center distanceFactor={9}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#E2A03F]/45 bg-[#100E12]/90 px-2 py-0.5 text-[10px] font-medium text-[#F4EFE6]">
            <span className="font-odia text-[#E2A03F]">ଓଡ଼ିଶା</span> · 30 Districts
          </div>
        </Html>

        <Html position={[-2.15, 0.65, 1.56]} center distanceFactor={9}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#C83E2B]/60 bg-[#100E12]/90 px-2 py-0.5 text-[10px] font-medium text-[#F4EFE6]">
            <span className="font-odia text-[#E2A03F]">ବେଙ୍ଗାଲୁରୁ</span> · MCA
          </div>
        </Html>

        <Html position={[1.55, 1.52, -0.62]} center distanceFactor={9}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#E2A03F]/40 bg-[#100E12]/90 px-2 py-0.5 font-mono-tech text-[9.5px] text-[#E2A03F]">
            P(x) · Stochastic
          </div>
        </Html>

        <Html position={[1.65, 1.12, 1.18]} center distanceFactor={9}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded border border-[#7C9070]/60 bg-[#100E12]/90 px-2 py-0.5 font-mono-tech text-[9.5px] text-[#F4EFE6]">
            AWS 2-Tier VPC
          </div>
        </Html>
      </group>

      <ContactShadows
        position={[0, -0.32, 0]}
        opacity={0.52}
        scale={9}
        blur={2.2}
        far={3.5}
        color="#050407"
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={0.32}
        maxPolarAngle={Math.PI / 2.22}
        minDistance={4.1}
        maxDistance={8.4}
      />
    </>
  );
}

export default function HeroDiorama3D() {
  const [presetKey, setPresetKey] = useState("overview");
  const controlsRef = useRef(null);

  return (
    <div className="relative flex h-[360px] sm:h-[430px] lg:h-[480px] w-full flex-col overflow-hidden rounded-xl border border-[#E2A03F]/30 bg-[#141118]">
      {/* Top Miniature Header & Camera Preset Switcher */}
      <div className="z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2A03F]/20 bg-[#18151C]/95 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#C83E2B]" />
          <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#E2A03F]">
            Interactive 3D Diorama
          </span>
        </div>

        <div
          role="group"
          aria-label="3D Camera View Presets"
          className="flex flex-wrap items-center gap-1"
        >
          {Object.entries(CAMERA_PRESETS).map(([key, item]) => {
            const active = presetKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPresetKey(key)}
                className={`min-h-[30px] rounded px-2.5 py-1 font-mono-tech text-[10.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#C83E2B] text-[#F4EFE6]"
                    : "border border-[#E2A03F]/25 bg-[#100E12] text-[#C5BEB2] hover:border-[#E2A03F] hover:text-[#F4EFE6]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Three.js Canvas */}
      <div className="relative flex-1 min-h-0 w-full cursor-grab active:cursor-grabbing">
        <WebGLErrorBoundary fallback={<HeroDioramaLite />}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [4.6, 3.65, 5.1], fov: 37, near: 0.1, far: 40 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <TabletopScene presetKey={presetKey} controlsRef={controlsRef} />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Bottom Interactive Hint */}
      <div className="flex items-center justify-between border-t border-[#E2A03F]/20 bg-[#18151C]/95 px-3.5 py-2 text-[11px] text-[#C5BEB2]">
        <span>Drag to orbit · Scroll to zoom</span>
        <span className="font-odia text-[#E2A03F]">ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ</span>
      </div>
    </div>
  );
}
