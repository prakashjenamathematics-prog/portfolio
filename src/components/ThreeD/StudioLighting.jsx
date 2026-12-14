import { Environment, Lightformer } from "@react-three/drei";

/**
 * Bright, physical warm-daylight architectural studio lighting for the
 * luminous White Sambalpuri & iPhone Frosted-Glass theme.
 */
export default function StudioLighting({ shadowMapSize = 1024 }) {
  return (
    <>
      <ambientLight intensity={0.85} color="#FFFBF4" />
      <hemisphereLight args={["#FFFFFF", "#E6DCCB", 0.72]} />

      {/* Warm daylight key light casting crisp soft tabletop shadows */}
      <directionalLight
        position={[5.5, 8.5, 5.5]}
        intensity={1.75}
        color="#FFF8EC"
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0004}
      />

      {/* Cool daylight fill light from left for clean glass speculars */}
      <directionalLight
        position={[-6, 4.5, -3.5]}
        intensity={0.65}
        color="#EEF4FA"
      />

      {/* Subtle warm turmeric-brass rim light */}
      <pointLight
        position={[-2.5, 3.2, 4.2]}
        intensity={0.55}
        distance={14}
        color="#F6D59B"
      />

      {/* Procedural Studio Softbox Environment (Zero external HDRI network calls) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFFFFF"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#FFF3DE"
          position={[6, 3, 4]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[6, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#EDF2F7"
          position={[-6, 3, -2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[7, 5, 1]}
        />
      </Environment>
    </>
  );
}
