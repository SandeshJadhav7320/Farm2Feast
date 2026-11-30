
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  PresentationControls,
  useGLTF,
  ContactShadows,
} from "@react-three/drei";
import { Suspense } from "react";

function Bowl() {
  const { scene } = useGLTF(
    "/models/makhana-bowl.glb"
  );

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.15}
      floatIntensity={0.4}
    >
      <primitive object={scene} scale={2} />
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-[600px]">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 40 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} />

        <directionalLight
          position={[4, 6, 5]}
          intensity={2}
        />

        <Suspense fallback={null}>
          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-0.3, 0.3]}
            azimuth={[-0.6, 0.6]}
          >
            <Bowl />
          </PresentationControls>

          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.3}
            scale={5}
            blur={2}
          />

          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
    