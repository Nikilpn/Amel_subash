import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";

export default function AboutScene() {
  const groupRef = useRef(null);
  const innerRef = useRef(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.08) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = clock.elapsedTime * 0.25;
      innerRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.1) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#040814"
          transparent
          opacity={0.2}
          wireframe={false}
          roughness={0.3}
          metalness={0.6}
        />
        <Edges color="#06b6d4" />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#0d9488"
          transparent
          opacity={0.15}
          wireframe
          emissive="#0d9488"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh>
        <ringGeometry args={[1.5, 1.55, 48]} />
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
