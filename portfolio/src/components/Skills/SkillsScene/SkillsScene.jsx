import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const skills = [
  "Revit", "Navisworks", "AutoCAD", "BIM 360",
  "Bluebeam", "HVAC", "PHE", "Fire Fighting",
  "Clash Detection", "Leadership",
];

function SkillNode({ angle, radius, yOffset, speed }) {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 0.7 + angle) * 0.3 + yOffset;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#06b6d4" transparent opacity={0.8} />
    </mesh>
  );
}

export default function SkillsScene() {
  const groupRef = useRef(null);

  const nodes = useMemo(
    () =>
      skills.map((_, i) => ({
        angle: (i / skills.length) * Math.PI * 2,
        radius: 1.2 + Math.random() * 0.6,
        yOffset: (Math.random() - 0.5) * 1.2,
        speed: 0.2 + Math.random() * 0.15,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <SkillNode key={i} {...node} />
      ))}
      <mesh>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color="#0d9488"
          emissive="#0d9488"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}
