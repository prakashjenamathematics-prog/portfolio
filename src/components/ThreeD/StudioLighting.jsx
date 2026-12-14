import { Environment, Lightformer } from "@react-three/drei";

/**
 * Physical warm studio lighting rig — zero neon bloom, zero external HDRI fetches.
 * Produces authentic brushed-brass specular highlights and soft matte clay shadows.
 */
export default function StudioLighting({ shadowMapSize = 1024 }) {
  return (
    <>
      <color attach="background" args={["#141118"]} />
      <hemisphereLight args={["#F4EFE6", "#18151C", 0.72]} />

      {/* Warm Studio Key Light */}
      <directionalLight
        position={[6, 9, 6]}
        intensity={2.1}
        color="#FFF3DF"
        castShadow
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0005}
      />

      {/* Subtle Warm Terracotta Rim Light */}
      <directionalLight
        position={[-6, 5, -4]}
        intensity={0.75}
        color="#E2A03F"
      />

      {/* Gentle Fill Light */}
      <pointLight position={[0, 4, 5]} intensity={0.45} color="#F4EFE6" />

      {/* Procedural Local Studio Environment Map (Brushed-Brass Reflections) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFF5E4"
          position={[4, 6, 4]}
          scale={[8, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#E2A03F"
          position={[-5, 3, -3]}
          scale={[6, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.8}
          color="#F4EFE6"
          position={[0, 8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
      </Environment>
    </>
  );
}
