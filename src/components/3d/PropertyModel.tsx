import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Float } from '@react-three/drei';
import { Mesh } from 'three';

// Composant pour la maison 3D simplifiée
const HouseModel = () => {
  const meshRef = useRef<Mesh>(null);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Rotation douce
      meshRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.1 + Math.PI / 4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        {/* Base de la maison */}
        <mesh ref={meshRef} castShadow>
          <boxGeometry args={[3, 0.2, 3]} />
          <meshStandardMaterial color="#d2b48c" />
        </mesh>
        
        {/* Corps de la maison */}
        <mesh position={[0, 1, 0]} castShadow>
          <boxGeometry args={[2.5, 2, 2.5]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Toit */}
        <mesh position={[0, 2.5, 0]} castShadow>
          <coneGeometry args={[2, 1.5, 4]} />
          <meshStandardMaterial color="#7D7D7D" />
        </mesh>
        
        {/* Fenêtres */}
        <mesh position={[-1, 1, 1.26]} castShadow>
          <boxGeometry args={[0.6, 0.6, 0.05]} />
          <meshStandardMaterial color="#4A90E2" transparent opacity={0.7} />
        </mesh>
        
        <mesh position={[1, 1, 1.26]} castShadow>
          <boxGeometry args={[0.6, 0.6, 0.05]} />
          <meshStandardMaterial color="#4A90E2" transparent opacity={0.7} />
        </mesh>
        
        {/* Porte */}
        <mesh position={[0, 0.6, 1.26]} castShadow>
          <boxGeometry args={[0.8, 1.4, 0.05]} />
          <meshStandardMaterial color="#6b4226" />
        </mesh>
      </group>
    </Float>
  );
};

interface PropertyModelProps {
  className?: string;
}

const PropertyModel: React.FC<PropertyModelProps> = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }} style={{ minHeight: '300px' }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <HouseModel />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default PropertyModel;
