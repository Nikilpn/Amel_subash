import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Building from "./Building";
import "./Scene3D.css";

function Loader() {
  return (
    <div className="scene-loader">
      <div className="scene-loader-dot" />
    </div>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-container">
      <Suspense fallback={<Loader />}>
        <Canvas
          camera={{ position: [3.5, 2.5, 4], fov: 40 }}
          gl={{ antialias: true }}
          dpr={[1, 1.5]}
        >
          <ambientLight intensity={0.2} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={0.8}
            color="#06b6d4"
          />
          <pointLight
            position={[-3, 2, -2]}
            intensity={0.3}
            color="#0d9488"
          />
          <Building />
        </Canvas>
      </Suspense>
    </div>
  );
}
