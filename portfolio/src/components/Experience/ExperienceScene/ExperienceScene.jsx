import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const nodePositions = [
  { x: 0.0, y: -1.5, z: -0.2 },
  { x: 0.3, y: -0.5, z: 0.0 },
  { x: 0.3, y: 0.5, z: 0.2 },
  { x: 0.0, y: 1.5, z: 0.0 },
];

export default function ExperienceScene() {
  const lineRef = useRef(null);
  const nodesRef = useRef([]);

  const points = useMemo(
    () => nodePositions.map((n) => new THREE.Vector3(n.x, n.y, n.z)),
    []
  );

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (lineRef.current) {
      lineRef.current.opacity = 0.15 + Math.sin(t * 0.5) * 0.08;
    }

    nodesRef.current.forEach((ref, i) => {
      if (!ref) return;
      const pulse = 0.3 + Math.sin(t * 0.8 + i * 1.5) * 0.15;
      ref.material.emissiveIntensity = pulse;
      const s = 0.8 + Math.sin(t * 0.6 + i) * 0.2;
      ref.scale.setScalar(s);
    });
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 20, 0.015, 8, false]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.2}
        />
      </mesh>
      {nodePositions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => (nodesRef.current[i] = el)}
          position={[pos.x, pos.y, pos.z]}
        >
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
      <mesh position={[0, -0.5, 0]}>
        <ringGeometry args={[0.5, 0.55, 32]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
