import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";

const SIZE = [1.8, 0.35, 1.2];
const geometry = new THREE.BoxGeometry(...SIZE);

function getSpawnPosition(targetY) {
  const angle = Math.random() * Math.PI * 2;
  const dist = 4 + Math.random() * 3;
  return [
    Math.cos(angle) * dist,
    targetY + (Math.random() - 0.5) * 5,
    Math.sin(angle) * dist,
  ];
}

const spawnCache = new Map();

export default function Floor({ position, startDelay, floorIndex, totalFloors }) {
  const groupRef = useRef(null);
  const glowRef = useRef(null);
  const winGroupRef = useRef(null);
  const startTime = useRef(null);
  const state = useRef("waiting");
  const travelDuration = 0.8 + Math.random() * 0.3;

  const spawn = useMemo(() => {
    if (!spawnCache.has(`f${floorIndex}`)) {
      spawnCache.set(`f${floorIndex}`, getSpawnPosition(position[1]));
    }
    return spawnCache.get(`f${floorIndex}`);
  }, [floorIndex, position]);

  const windowRows = 2;
  const windowCols = 4;
  const winW = 0.18;
  const winH = 0.06;
  const winGapX = (SIZE[0] - 0.2) / windowCols;
  const winGapZ = (SIZE[2] - 0.2) / windowRows;
  const winStartX = -SIZE[0] / 2 + 0.1 + winGapX / 2;
  const winStartZ = -SIZE[2] / 2 + 0.1 + winGapZ / 2;

  const windows = useMemo(() => {
    const result = [];
    for (let r = 0; r < windowRows; r++) {
      for (let c = 0; c < windowCols; c++) {
        const x = winStartX + c * winGapX;
        const z = winStartZ + r * winGapZ;
        const idx = r * windowCols + c;
        result.push(
          <group key={`${r}-${c}`} className="win-cell">
            <mesh position={[x, 0, z]}>
              <planeGeometry args={[winW, winH]} />
              <meshStandardMaterial
                color="#06b6d4"
                emissive="#06b6d4"
                emissiveIntensity={0}
                transparent
                opacity={0}
              />
            </mesh>
            <mesh position={[-x, 0, z]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[winH, winW]} />
              <meshStandardMaterial
                color="#06b6d4"
                emissive="#06b6d4"
                emissiveIntensity={0}
                transparent
                opacity={0}
              />
            </mesh>
          </group>
        );
      }
    }
    return result;
  }, []);

  const targetVec = useMemo(() => new THREE.Vector3(...position), [position]);
  const spawnVec = useMemo(() => new THREE.Vector3(...spawn), [spawn]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    if (startTime.current === null) {
      startTime.current = clock.elapsedTime + startDelay / 1000;
    }

    const elapsed = clock.elapsedTime - startTime.current;

    if (elapsed < 0) return;

    if (state.current === "waiting") {
      state.current = "flying";
      groupRef.current.position.copy(spawnVec);
    }

    if (state.current === "flying") {
      const t = Math.min(elapsed / travelDuration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      groupRef.current.position.lerp(targetVec, eased * 0.08 + 0.02);

      const dist = groupRef.current.position.distanceTo(targetVec);

      if (dist < 0.05) {
        state.current = "landed";
        groupRef.current.position.set(position[0], position[1], position[2]);
        groupRef.current.scale.set(1, 1, 1);

        // Impact glow flash
        if (glowRef.current) {
          glowRef.current.material.opacity = 0.8;
          glowRef.current.scale.set(1.3, 1.3, 1.3);
        }
      } else {
        const s = 0.8 + (1 - eased) * 0.2;
        groupRef.current.scale.set(s, s, s);
      }
    }

    if (state.current === "landed") {
      // Impact glow fade
      if (glowRef.current && glowRef.current.material.opacity > 0) {
        glowRef.current.material.opacity *= 0.95;
        glowRef.current.scale.multiplyScalar(0.98);
        if (glowRef.current.material.opacity < 0.01) {
          glowRef.current.material.opacity = 0;
        }
      }

      // Windows light up one by one after landing
      if (winGroupRef.current) {
        const cells = winGroupRef.current.children;
        const winCount = cells.length;
        const totalWinDelay = 0.6;
        for (let i = 0; i < winCount; i++) {
          const winElapsed = elapsed - travelDuration;
          const winStart = (i / winCount) * totalWinDelay;
          if (winElapsed > winStart) {
            const mat1 = cells[i].children[0].material;
            const mat2 = cells[i].children[1].material;
            const wT = Math.min((winElapsed - winStart) / 0.15, 1);
            const wEased = 1 - Math.pow(1 - wT, 2);
            mat1.opacity = wEased * 0.7;
            mat1.emissiveIntensity = wEased * 0.5;
            mat2.opacity = wEased * 0.5;
            mat2.emissiveIntensity = wEased * 0.3;
          }
        }
      }
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#040814"
          transparent
          opacity={0.35}
          roughness={0.4}
          metalness={0.4}
        />
        <Edges color="#06b6d4" lineWidth={1} />
      </mesh>
      <group ref={winGroupRef}>{windows}</group>
      {/* Impact glow */}
      <mesh ref={glowRef}>
        <boxGeometry args={[SIZE[0] + 0.15, SIZE[1] + 0.15, SIZE[2] + 0.15]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
