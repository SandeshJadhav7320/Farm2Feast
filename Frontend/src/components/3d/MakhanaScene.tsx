
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  RoundedBox,
  Text,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function MakhanaPiece({
  position,
  scale = 1,
  speed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const pieceRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!pieceRef.current) return;

    pieceRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * speed) * 0.35;
    pieceRef.current.rotation.y += 0.008 * speed;
  });

  return (
    <Float speed={speed} floatIntensity={0.6} rotationIntensity={0.5}>
      <mesh ref={pieceRef} position={position} scale={scale} castShadow>
        <dodecahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial
          color="#f5e6c9"
          roughness={0.88}
          metalness={0}
        />
      </mesh>
    </Float>
  );
}

function ProductPacket() {
  const packetRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!packetRef.current) return;

    packetRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.45) * 0.13;

    packetRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.025;

    packetRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.09;
  });

  return (
    <group ref={packetRef} position={[0, 0.15, 0]} rotation={[0, -0.12, -0.06]}>
      {/* Main flexible-looking packet body */}
      <RoundedBox
        args={[2.15, 3.05, 0.48]}
        radius={0.12}
        smoothness={8}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#f1dfb7"
          roughness={0.48}
          metalness={0.04}
        />
      </RoundedBox>

      {/* Green top seal */}
      <mesh position={[0, 1.43, 0.02]}>
        <boxGeometry args={[2.12, 0.22, 0.49]} />
        <meshStandardMaterial color="#245b32" roughness={0.6} />
      </mesh>

      {/* Bottom green panel */}
      <mesh position={[0, -1.22, 0.245]}>
        <planeGeometry args={[2.08, 0.58]} />
        <meshStandardMaterial color="#245b32" roughness={0.7} />
      </mesh>

      {/* Brand mark */}
      <Text
        position={[0, 0.98, 0.251]}
        fontSize={0.25}
        color="#b78325"
        anchorX="center"
        anchorY="middle"
      >
        ✿
      </Text>

      <Text
        position={[0, 0.62, 0.255]}
        fontSize={0.31}
        color="#183c25"
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        Mithila
      </Text>

      <Text
        position={[0, 0.29, 0.255]}
        fontSize={0.31}
        color="#183c25"
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        Makhana
      </Text>

      <Text
        position={[0, -0.03, 0.255]}
        fontSize={0.105}
        color="#76552b"
        anchorX="center"
        anchorY="middle"
      >
        PURE • HEALTHY • NATURAL
      </Text>

      {/* Green product ribbon */}
      <mesh position={[0, -0.42, 0.26]}>
        <planeGeometry args={[1.85, 0.34]} />
        <meshStandardMaterial color="#28633a" />
      </mesh>

      <Text
        position={[0, -0.42, 0.275]}
        fontSize={0.17}
        color="#fff4d9"
        anchorX="center"
        anchorY="middle"
      >
        ROASTED MAKHANA
      </Text>

      <Text
        position={[0, -0.78, 0.255]}
        fontSize={0.12}
        color="#5d492d"
        anchorX="center"
        anchorY="middle"
      >
        FROM THE PONDS OF MITHILA
      </Text>

      {/* Small makhana illustration on packet */}
      <mesh position={[0, -1.02, 0.27]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#f7e9cc" roughness={0.9} />
      </mesh>

      <Text
        position={[0, -1.22, 0.27]}
        fontSize={0.105}
        color="#fff1ce"
        anchorX="center"
        anchorY="middle"
      >
        HIGH PROTEIN • GLUTEN FREE
      </Text>

      {/* Side highlights */}
      <mesh position={[-1.03, 0, 0.02]}>
        <boxGeometry args={[0.035, 2.8, 0.46]} />
        <meshStandardMaterial color="#d5bd8e" roughness={0.5} />
      </mesh>
    </group>
  );
}

function SceneObjects() {
  return (
    <>
      <ambientLight intensity={1.1} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={2.2}
        castShadow
      />

      <pointLight position={[-4, 2, 3]} intensity={1.1} color="#f5d99c" />

      <ProductPacket />

      {/* Floating Makhana pieces */}
      <MakhanaPiece position={[-1.8, 1.3, 0.5]} scale={0.85} speed={1.2} />
      <MakhanaPiece position={[1.8, 1.5, -0.3]} scale={0.65} speed={1.5} />
      <MakhanaPiece position={[-1.9, -0.8, 0.4]} scale={0.7} speed={1.1} />
      <MakhanaPiece position={[1.8, -1.1, 0.3]} scale={0.9} speed={1.4} />
      <MakhanaPiece position={[0.9, 2.1, -0.8]} scale={0.5} speed={1.8} />

      {/* Circular display pedestal */}
      <mesh position={[0, -1.85, -0.15]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.8, 0.22, 64]} />
        <meshStandardMaterial color="#c7a873" roughness={0.8} />
      </mesh>

      <mesh position={[0, -1.98, -0.15]}>
        <cylinderGeometry args={[1.8, 1.8, 0.12, 64]} />
        <meshStandardMaterial color="#765b38" roughness={0.9} />
      </mesh>

      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={0.4}
        scale={5}
        blur={2.5}
        far={4}
      />
    </>
  );
}

export default function MakhanaScene() {
  return (
    <div className="h-[480px] w-full sm:h-[560px] lg:h-[620px]">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneObjects />
      </Canvas>
    </div>
  );
}
