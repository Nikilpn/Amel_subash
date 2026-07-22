import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import "./SharedScene.css";

export default function SectionScene({ children }) {
  return (
    <div className="section-scene">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 45 }}
          gl={{ antialias: true }}
          dpr={[1, 1.5]}
        >
          <ambientLight intensity={0.3} />
          <directionalLight position={[2, 3, 4]} intensity={0.6} color="#06b6d4" />
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}
