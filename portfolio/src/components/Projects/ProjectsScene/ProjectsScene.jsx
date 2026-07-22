import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ProjectsScene() {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.06) * 0.1;
    }
  });

  const boxPositions = [
    [-0.4, -0.3, 0],
    [0.4, 0.3, 0],
    [-0.2, 0.4, 0.1],
    [0.3, -0.4, -0.1],
    [-0.3, -0.1, -0.2],
    [0.2, 0.1, 0.2],
  ];

  return (
    <group ref={groupRef}>
      {boxPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={0.15}
            transparent
            opacity={0.5}
            wireframe={i % 2 === 0}
          />
        </mesh>
      ))}
      <mesh>
        <ringGeometry args={[0.3, 0.35, 32]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
