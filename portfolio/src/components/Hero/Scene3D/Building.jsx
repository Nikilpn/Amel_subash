import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Floor from "./Floor";

const FLOOR_COUNT = 8;
const FLOOR_SPACING = 0.35;
const FLOOR_HEIGHT = 0.3;
const BLDG_W = 1.8;
const BLDG_D = 1.2;
const ROT_SPEED = 0.002;
const COL_W = 0.06;

export default function Building() {
  const groupRef = useRef(null);
  const builtAt = useRef(null);
  const particlesRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const floorPositions = useMemo(() => {
    const startY = -((FLOOR_COUNT - 1) * FLOOR_SPACING) / 2;
    return Array.from({ length: FLOOR_COUNT }, (_, i) => startY + i * FLOOR_SPACING);
  }, []);

  const topY = floorPositions[floorPositions.length - 1];
  const colH = (FLOOR_COUNT - 1) * FLOOR_SPACING + FLOOR_HEIGHT;
  const colStartY = floorPositions[0] - FLOOR_HEIGHT / 2;
  const halfW = BLDG_W / 2 - 0.03;
  const halfD = BLDG_D / 2 - 0.03;

  const columnPositions = useMemo(
    () => [
      [-halfW, -halfD], [halfW, -halfD],
      [halfW, halfD], [-halfW, halfD],
    ],
    [halfW, halfD]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const now = clock.elapsedTime;
    const buildEnd = 300 + FLOOR_COUNT * 250 + 500;

    if (builtAt.current === null) {
      builtAt.current = now + buildEnd / 1000;
    }

    const built = now > builtAt.current;

    if (built) {
      groupRef.current.rotation.y += ROT_SPEED;

      const px = mouse.current.x * 0.12;
      const py = mouse.current.y * 0.06;
      groupRef.current.rotation.x = py;
      groupRef.current.rotation.z = -px;
    }

    // Floating particles
    if (particlesRef.current) {
      const pos = particlesRef.current.geometry.attributes.position;
      const array = pos.array;
      for (let i = 0; i < array.length; i += 3) {
        array[i + 1] += Math.sin(now * 0.5 + i) * 0.0005;
        if (array[i + 1] > 2.5) array[i + 1] = -1.5;
      }
      pos.needsUpdate = true;
      particlesRef.current.rotation.y += 0.001;
    }
  });

  const particleCount = 120;
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return positions;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Floors */}
      {floorPositions.map((y, i) => (
        <Floor
          key={i}
          position={[0, y, 0]}
          startDelay={i * 250}
          floorIndex={i}
          totalFloors={FLOOR_COUNT}
        />
      ))}

      {/* Corner columns */}
      {columnPositions.map(([x, z], i) => (
        <mesh key={`col-${i}`} position={[x, colStartY + colH / 2, z]}>
          <boxGeometry args={[COL_W, colH, COL_W]} />
          <meshStandardMaterial
            color="#0d9488"
            emissive="#0d9488"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}

      {/* Base platform - glowing edge */}
      <mesh position={[0, floorPositions[0] - FLOOR_HEIGHT / 2 - 0.06, 0]}>
        <boxGeometry args={[2.1, 0.08, 1.6]} />
        <meshStandardMaterial color="#081125" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[0, floorPositions[0] - FLOOR_HEIGHT / 2 - 0.06, 0]}>
        <boxGeometry args={[2.15, 0.02, 1.65]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Roof crown - stepped top */}
      <mesh position={[0, topY + FLOOR_HEIGHT / 2 + 0.04, 0]}>
        <boxGeometry args={[1.3, 0.06, 0.8]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, topY + FLOOR_HEIGHT / 2 + 0.08, 0]}>
        <boxGeometry args={[0.8, 0.04, 0.5]} />
        <meshStandardMaterial
          color="#0d9488"
          emissive="#0d9488"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Floating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#06b6d4"
          size={0.025}
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
