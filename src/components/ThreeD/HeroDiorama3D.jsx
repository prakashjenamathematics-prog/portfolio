import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import StudioLighting from "./StudioLighting";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import HeroDioramaLite from "./HeroDioramaLite";
import {
  odishaOutline,
  odishaDistrictNodes,
  odishaGisEdges,
} from "../../data/odishaGeoData";
import splitPortraitUrl from "../../assets/images/prakash-split-portrait.jpg";

const CAMERA_PRESETS = {
  overview: {
    label: "Overview",
    position: [4.65, 3.65, 5.25],
    target: [0, 0.55, 0],
  },
  portrait: {
    label: "Prakash 3D",
    position: [-0.35, 2.05, 3.35],
    target: [-0.32, 1.32, 0.12],
  },
  gis: {
    label: "Odisha GIS",
    position: [-1.15, 4.45, 3.35],
    target: [-0.25, 0.3, 0.15],
  },
  mathCloud: {
    label: "Math & Cloud",
    position: [3.95, 2.55, 2.85],
    target: [1.15, 0.72, -0.35],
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
 * Moving 3D Floating Glass & Dual-Split Portrait Medallion of Prakash Jena
 * Positioned directly above the Odisha relief map so it gently glides, floats,
 * and rotates in 3D space with a Math (Haldi Gold) / Software (Deep Slate) split frame.
 */
function MovingSplitPortrait3D({ onFocusPortrait }) {
  const moverRef = useRef(null);
  const haloRef = useRef(null);
  const scaleVec = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    let loadedTex = null;

    loader.load(splitPortraitUrl, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      loadedTex = tex;
      setTexture(tex);
    });

    return () => {
      active = false;
      document.body.style.cursor = "auto";
      if (loadedTex) loadedTex.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (moverRef.current) {
      // Smooth sculptural figure-8 glide + gentle vertical levitation over the Odisha map
      const targetX = -0.34 + Math.sin(t * 0.55) * 0.16;
      const targetZ = 0.12 + Math.sin(t * 1.1) * 0.08;
      const targetY = 1.34 + Math.sin(t * 1.45) * 0.09;
      const targetRotY = Math.sin(t * 0.65) * 0.32;
      const targetRotZ = Math.cos(t * 0.55) * 0.035;
      const targetScale = hovered ? 1.07 : 1;

      moverRef.current.position.set(targetX, targetY, targetZ);
      moverRef.current.rotation.y = targetRotY;
      moverRef.current.rotation.z = targetRotZ;
      scaleVec.set(targetScale, targetScale, targetScale);
      moverRef.current.scale.lerp(scaleVec, Math.min(1, delta * 6));
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.45;
    }
  });

  const frameW = 1.12;
  const frameH = 1.16;

  return (
    <group>
      {/* Subtle rotating brass Sambalpuri ring hovering over Odisha center */}
      <mesh
        ref={haloRef}
        position={[-0.34, 0.52, 0.12]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.38, 0.43, 32]} />
        <meshStandardMaterial
          color="#C78A2B"
          metalness={0.85}
          roughness={0.25}
          side={THREE.DoubleSide}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Moving Sculpted 3D iPhone-Glass Portrait Frame */}
      <group
        ref={moverRef}
        position={[-0.34, 1.34, 0.12]}
        onClick={(e) => {
          e.stopPropagation();
          onFocusPortrait?.();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Translucent Apple-Glass Crystal Backing Block */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[frameW + 0.12, frameH + 0.12, 0.075]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.14}
            metalness={0.05}
            transmission={0.42}
            thickness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Left Half Frame Bezel — Mathematics (Sambalpuri Crimson & Haldi Gold) */}
        <mesh position={[-(frameW + 0.12) / 4, (frameH + 0.14) / 2, 0]}>
          <boxGeometry args={[(frameW + 0.14) / 2, 0.036, 0.095]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.85} roughness={0.24} />
        </mesh>
        <mesh position={[-(frameW + 0.12) / 4, -(frameH + 0.14) / 2, 0]}>
          <boxGeometry args={[(frameW + 0.14) / 2, 0.036, 0.095]} />
          <meshStandardMaterial color="#A8241C" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[-(frameW + 0.14) / 2, 0, 0]}>
          <boxGeometry args={[0.036, frameH + 0.16, 0.095]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.85} roughness={0.24} />
        </mesh>

        {/* Right Half Frame Bezel — Software Engineering (Deep Slate-Navy & Brushed Silver) */}
        <mesh position={[(frameW + 0.12) / 4, (frameH + 0.14) / 2, 0]}>
          <boxGeometry args={[(frameW + 0.14) / 2, 0.036, 0.095]} />
          <meshStandardMaterial color="#1E293B" metalness={0.65} roughness={0.28} />
        </mesh>
        <mesh position={[(frameW + 0.12) / 4, -(frameH + 0.14) / 2, 0]}>
          <boxGeometry args={[(frameW + 0.14) / 2, 0.036, 0.095]} />
          <meshStandardMaterial color="#1E293B" metalness={0.65} roughness={0.28} />
        </mesh>
        <mesh position={[(frameW + 0.14) / 2, 0, 0]}>
          <boxGeometry args={[0.036, frameH + 0.16, 0.095]} />
          <meshStandardMaterial color="#1E293B" metalness={0.65} roughness={0.28} />
        </mesh>

        {/* Fine Vertical Center Split Stud (Top & Bottom) */}
        <mesh position={[0, (frameH + 0.16) / 2, 0]}>
          <boxGeometry args={[0.03, 0.06, 0.11]} />
          <meshStandardMaterial color="#A8241C" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, -(frameH + 0.16) / 2, 0]}>
          <boxGeometry args={[0.03, 0.06, 0.11]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.88} roughness={0.22} />
        </mesh>

        {/* Front Split-Dress Portrait Texture */}
        {texture && (
          <mesh position={[0, 0, 0.043]}>
            <planeGeometry args={[frameW, frameH]} />
            <meshStandardMaterial
              map={texture}
              roughness={0.38}
              metalness={0.04}
            />
          </mesh>
        )}

        {/* Back Split-Dress Portrait Texture (Clean 360° Orbit Inspection) */}
        {texture && (
          <mesh position={[0, 0, -0.043]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[frameW, frameH]} />
            <meshStandardMaterial
              map={texture}
              roughness={0.38}
              metalness={0.04}
            />
          </mesh>
        )}

        {/* Delicate Brass Pedestal Drop-Pin */}
        <mesh position={[0, -(frameH / 2 + 0.28), 0]}>
          <cylinderGeometry args={[0.014, 0.008, 0.44, 10]} />
          <meshStandardMaterial
            color="#C78A2B"
            metalness={0.88}
            roughness={0.22}
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Crisp Frosted iPhone-Glass Floating Label */}
        <Html position={[0, frameH / 2 + 0.22, 0]} center distanceFactor={9.2}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/85 backdrop-blur-md px-2.5 py-0.5 font-mono-tech text-[9.5px] font-semibold text-[#171312] shadow-sm">
            <span className="text-[#A8241C]">∫ Math</span>
            <span className="mx-1 text-[#C78A2B]">|</span>
            <span className="text-[#1E293B]">&lt;/&gt; Software</span>
          </div>
        </Html>
      </group>
    </group>
  );
}

/**
 * Extruded Terracotta Clay 3D Relief Map of Odisha + 30 District Telemetry Pins + Brass GIS Mesh
 */
function OdishaReliefMap() {
  const pulseRef = useRef(null);
  const arcBeadRef = useRef(null);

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

    const start = new THREE.Vector3(0.45, 0.3, -0.1);
    const mid = new THREE.Vector3(-0.65, 1.38, 0.92);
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
      pulseRef.current.scale.set(s, s, 1);
    }
    if (arcBeadRef.current) {
      const u = (t * 0.24) % 1;
      const pt = arcCurve.getPoint(u);
      arcBeadRef.current.position.copy(pt);
    }
  });

  const pins = useMemo(
    () => odishaDistrictNodes.filter((_, i) => i % 2 === 0),
    []
  );

  return (
    <group position={[-0.35, 0.16, 0.08]}>
      {/* Carved Matte Terracotta Clay Relief Map of Odisha */}
      <mesh geometry={mapGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color="#C26442"
          roughness={0.72}
          metalness={0.08}
        />
      </mesh>

      {/* Brushed-Brass GIS District Network Lines */}
      <lineSegments geometry={edgeLineGeo}>
        <lineBasicMaterial color="#FFF3D6" transparent opacity={0.88} />
      </lineSegments>

      {/* District Village Telemetry Pins */}
      {pins.map((d, idx) => (
        <group key={d.name} position={[d.x * 0.85, 0.27, -d.y * 0.85]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.08, 8]} />
            <meshStandardMaterial
              color="#C78A2B"
              metalness={0.85}
              roughness={0.26}
            />
          </mesh>
          <mesh position={[0, 0.055, 0]}>
            <sphereGeometry args={[idx % 3 === 0 ? 0.032 : 0.024, 12, 12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#A8241C" : "#D69732"}
              roughness={0.32}
              metalness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Odisha -> Bengaluru Brass Arc */}
      <mesh geometry={arcTubeGeo} castShadow>
        <meshStandardMaterial
          color="#C78A2B"
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>

      {/* Traveling Crimson Telemetry Bead */}
      <mesh ref={arcBeadRef} castShadow>
        <sphereGeometry args={[0.052, 16, 16]} />
        <meshStandardMaterial
          color="#A8241C"
          metalness={0.35}
          roughness={0.25}
        />
      </mesh>

      {/* Bengaluru Destination Marker on Plinth */}
      <group position={[-1.82, 0.06, 1.48]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.16, 0.19, 0.12, 24]} />
          <meshStandardMaterial
            color="#26201E"
            roughness={0.55}
            metalness={0.22}
          />
        </mesh>
        <mesh
          ref={pulseRef}
          position={[0, 0.066, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.09, 0.138, 24]} />
          <meshStandardMaterial
            color="#A8241C"
            side={THREE.DoubleSide}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color="#A8241C"
            metalness={0.3}
            roughness={0.32}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Sculpted Brushed-Brass 3D Gaussian / Stochastic Probability Curve
 */
function StochasticBrassCurve() {
  const waveGroupRef = useRef(null);

  const { tubeGeo, ordinatePosts } = useMemo(() => {
    const pts = [];
    const posts = [];
    const count = 42;
    for (let i = 0; i <= count; i++) {
      const u = (i / count) * 2 - 1;
      const x = u * 1.15;
      const gaussian = Math.exp(-3.4 * u * u) * 1.05;
      const harmonic =
        Math.sin(u * Math.PI * 2.5) * 0.09 * Math.exp(-1.2 * u * u);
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
    <group position={[1.48, 0.18, -0.68]} rotation={[0, -0.45, 0]}>
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.45, 0.1, 0.56]} />
        <meshStandardMaterial color="#2D2624" roughness={0.62} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.105, 0]}>
        <boxGeometry args={[2.32, 0.014, 0.02]} />
        <meshStandardMaterial color="#C78A2B" metalness={0.85} roughness={0.26} />
      </mesh>

      <group ref={waveGroupRef} position={[0, 0.18, 0]}>
        <mesh geometry={tubeGeo} castShadow>
          <meshStandardMaterial
            color="#C78A2B"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {ordinatePosts.map((p, idx) => (
          <group key={idx} position={[p.x, p.y / 2, p.z]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.008, 0.008, p.y, 8]} />
              <meshStandardMaterial
                color="#4E6B52"
                metalness={0.45}
                roughness={0.4}
              />
            </mesh>
            <mesh position={[0, p.y / 2, 0]}>
              <sphereGeometry args={[0.032, 10, 10]} />
              <meshStandardMaterial
                color="#A8241C"
                metalness={0.3}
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
 * Stepped Glass, Slate & Brushed-Brass Multi-AZ AWS 2-Tier Cloud Blocks
 */
function CloudArchitectureBlocks() {
  const tiers = [
    { pos: [1.55, 0.34, 1.18], size: [0.68, 0.34, 0.68], color: "#2D2624" },
    { pos: [1.55, 0.66, 1.18], size: [0.46, 0.3, 0.46], color: "#1E293B" },
    { pos: [2.05, 0.28, 0.62], size: [0.42, 0.22, 0.42], color: "#4E6B52" },
    { pos: [-1.72, 0.3, -1.25], size: [0.58, 0.28, 0.58], color: "#2D2624" },
    { pos: [-1.72, 0.54, -1.25], size: [0.36, 0.2, 0.36], color: "#A8241C" },
  ];

  return (
    <group>
      {tiers.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.55}
              metalness={0.22}
            />
          </mesh>
          <mesh position={[0, b.size[1] / 2 + 0.012, 0]}>
            <boxGeometry args={[b.size[0] * 0.92, 0.02, b.size[2] * 0.92]} />
            <meshStandardMaterial
              color="#C78A2B"
              metalness={0.86}
              roughness={0.24}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Full Sculptural Alabaster & Brass Tabletop Rig with Gentle Cursor Parallax
 */
function TabletopScene({ presetKey, controlsRef, onFocusPortrait }) {
  const rigRef = useRef(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const targetRotY = state.pointer.x * 0.085;
    const targetRotX = -state.pointer.y * 0.04;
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

      <group ref={rigRef} position={[0, -0.22, 0]}>
        {/* Main Beveled Alabaster / Cotton-Stone Plinth */}
        <mesh position={[0, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[5.4, 0.3, 4.1]} />
          <meshStandardMaterial
            color="#F5F0E6"
            roughness={0.62}
            metalness={0.05}
          />
        </mesh>

        {/* Soft Ivory Tabletop Inlay */}
        <mesh position={[0, 0.158, 0]} receiveShadow>
          <boxGeometry args={[5.16, 0.018, 3.86]} />
          <meshStandardMaterial
            color="#FAF7F0"
            roughness={0.7}
            metalness={0.04}
          />
        </mesh>

        {/* 4 Fine Brushed-Brass Border Strips */}
        <mesh position={[0, 0.172, 1.94]}>
          <boxGeometry args={[5.2, 0.016, 0.038]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.86} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.172, -1.94]}>
          <boxGeometry args={[5.2, 0.016, 0.038]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.86} roughness={0.24} />
        </mesh>
        <mesh position={[2.59, 0.172, 0]}>
          <boxGeometry args={[0.038, 0.016, 3.92]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.86} roughness={0.24} />
        </mesh>
        <mesh position={[-2.59, 0.172, 0]}>
          <boxGeometry args={[0.038, 0.016, 3.92]} />
          <meshStandardMaterial color="#C78A2B" metalness={0.86} roughness={0.24} />
        </mesh>

        {/* 4 Corner Sambalpuri Kumkum Studs */}
        {[
          [-2.42, 0.18, -1.78],
          [2.42, 0.18, -1.78],
          [-2.42, 0.18, 1.78],
          [2.42, 0.18, 1.78],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.13, 0.03, 0.13]} />
            <meshStandardMaterial color="#A8241C" roughness={0.42} metalness={0.18} />
          </mesh>
        ))}

        {/* 1. Real Extruded 3D Relief Map of Odisha */}
        <OdishaReliefMap />

        {/* 2. Moving 3D Split-Dress Portrait of Prakash above the Odisha Map */}
        <MovingSplitPortrait3D onFocusPortrait={onFocusPortrait} />

        {/* 3. Sculpted Brushed-Brass Stochastic Probability Curve */}
        <StochasticBrassCurve />

        {/* 4. Architectural Multi-AZ Cloud Blocks */}
        <CloudArchitectureBlocks />

        {/* Crisp Frosted Apple-Glass Annotations */}
        <Html position={[-0.45, 0.48, -1.25]} center distanceFactor={9.2}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/82 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-[#171312] shadow-xs">
            <span className="font-odia text-[#A8241C]">ଓଡ଼ିଶା</span> · 30 Districts
          </div>
        </Html>

        <Html position={[-2.15, 0.62, 1.56]} center distanceFactor={9.2}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/82 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-[#171312] shadow-xs">
            <span className="font-odia text-[#A8241C]">ବେଙ୍ଗାଲୁରୁ</span> · MCA
          </div>
        </Html>

        <Html position={[1.55, 1.55, -0.68]} center distanceFactor={9.2}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/82 backdrop-blur-md px-2.5 py-0.5 font-mono-tech text-[9.5px] font-semibold text-[#B57618] shadow-xs">
            P(x) · Stochastic
          </div>
        </Html>

        <Html position={[1.65, 1.12, 1.18]} center distanceFactor={9.2}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/90 bg-white/82 backdrop-blur-md px-2.5 py-0.5 font-mono-tech text-[9.5px] font-semibold text-[#4E6B52] shadow-xs">
            AWS 2-Tier VPC
          </div>
        </Html>
      </group>

      <ContactShadows
        position={[0, -0.39, 0]}
        opacity={0.28}
        scale={9.5}
        blur={2.4}
        far={3.5}
        color="#422E24"
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI / 2.22}
        minDistance={3.2}
        maxDistance={8.8}
      />
    </>
  );
}

export default function HeroDiorama3D() {
  const [presetKey, setPresetKey] = useState("overview");
  const controlsRef = useRef(null);

  return (
    <div className="glass-subpanel relative flex h-[380px] sm:h-[440px] lg:h-[500px] w-full flex-col overflow-hidden rounded-[20px]">
      {/* Top Frosted Glass Header & Camera Preset Switcher */}
      <div className="z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#C78A2B]/20 bg-white/70 backdrop-blur-xl px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A8241C]" />
          <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#A8241C]">
            Interactive 3D Map &amp; Portrait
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
                className={`min-h-[30px] rounded-xl px-2.5 py-1 font-mono-tech text-[10.5px] font-semibold transition-all ${
                  active
                    ? "bg-[#A8241C] text-white shadow-xs"
                    : "glass-pill text-[#3E3631] hover:text-[#A8241C]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Three.js Canvas on Luminous Translucent Studio Backdrop */}
      <div className="relative flex-1 min-h-0 w-full cursor-grab active:cursor-grabbing bg-gradient-to-b from-white/50 via-[#FAF6EE]/45 to-[#F3ECE0]/55">
        <WebGLErrorBoundary fallback={<HeroDioramaLite />}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [4.65, 3.65, 5.25], fov: 38, near: 0.1, far: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <TabletopScene
              presetKey={presetKey}
              controlsRef={controlsRef}
              onFocusPortrait={() => setPresetKey("portrait")}
            />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Bottom Frosted Hint Strip */}
      <div className="flex items-center justify-between border-t border-[#C78A2B]/20 bg-white/70 backdrop-blur-xl px-3.5 py-2 text-[11px] font-medium text-[#5C534C]">
        <span>Drag to orbit · Click 3D Portrait to zoom</span>
        <span className="font-odia font-semibold text-[#A8241C]">
          ଓଡ଼ିଶା · ବେଙ୍ଗାଲୁରୁ
        </span>
      </div>
    </div>
  );
}
