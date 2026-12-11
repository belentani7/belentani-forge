import { Float, MeshTransmissionMaterial, PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useState } from 'react';

export default function HyperglCanvas() {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ powerPreference: 'high-performance', antialias: true }}
      aria-label="Nudo de cristal refractivo BELENTANI"
    >
      <color attach="background" args={['#0a0414']} />
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          const el = document.getElementById('dpr-status');
          if (el) el.textContent = 'DPR 1 (decline)';
        }}
        onIncline={() => {
          setDpr(1.5);
          const el = document.getElementById('dpr-status');
          if (el) el.textContent = 'DPR 1.5 (incline)';
        }}
      />
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 5]} intensity={120} color="#e879f9" />
      <pointLight position={[-5, -2, 4]} intensity={90} color="#22d3ee" />
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh>
          <torusKnotGeometry args={[0.9, 0.3, 220, 36]} />
          <MeshTransmissionMaterial
            backside
            backsideThickness={0.6}
            thickness={1.4}
            roughness={0.12}
            transmission={1}
            ior={1.45}
            chromaticAberration={0.06}
            color="#c98bff"
            attenuationColor="#7c3aed"
            attenuationDistance={2.2}
          />
        </mesh>
      </Float>
    </Canvas>
  );
}
