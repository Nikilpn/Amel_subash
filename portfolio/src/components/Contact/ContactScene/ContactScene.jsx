import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ContactScene() {
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.sin(t * 0.3) * 0.4;
      ring1Ref.current.rotation.z += 0.005;
      const s1 = 1 + Math.sin(t * 0.4) * 0.1;
      ring1Ref.current.scale.setScalar(s1);
      ring1Ref.current.material.opacity = 0.06 + Math.sin(t * 0.5) * 0.04;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.sin(t * 0.4 + 1) * 0.3;
      ring2Ref.current.rotation.z -= 0.007;
      const s2 = 1 + Math.sin(t * 0.5 + 1) * 0.08;
      ring2Ref.current.scale.setScalar(s2);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.sin(t * 0.5 + 2) * 0.5;
      ring3Ref.current.rotation.z += 0.009;
      const s3 = 1 + Math.sin(t * 0.6 + 2) * 0.12;
      ring3Ref.current.scale.setScalar(s3);
    }
  });

  return (
    <group>
      <mesh ref={ring1Ref}>
        <ringGeometry args={[0.8, 0.85, 48]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <ringGeometry args={[1.0, 1.05, 48]} />
        <meshBasicMaterial
          color="#0d9488"
          transparent
          opacity={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={ring3Ref}>
        <ringGeometry args={[1.2, 1.25, 48]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}
