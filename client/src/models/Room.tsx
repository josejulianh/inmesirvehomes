import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RoomProps {
  position: [number, number, number];
  size: [number, number];
  type: "living" | "bedroom" | "kitchen" | "bathroom";
  color: string;
}

export default function Room({ position, size, type, color }: RoomProps) {
  const roomRef = useRef<THREE.Mesh>(null);

  // Gentle pulsing animation
  useFrame((state) => {
    if (roomRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.05 + 1;
      roomRef.current.scale.setScalar(pulse);
    }
  });

  // Get furniture based on room type
  const getFurniture = () => {
    switch (type) {
      case "living":
        return (
          <group>
            {/* Sofa */}
            <mesh position={[0, 0.3, 0.5]} castShadow>
              <boxGeometry args={[1.5, 0.6, 0.8]} />
              <meshStandardMaterial color="#6c5ce7" />
            </mesh>
            {/* Coffee table */}
            <mesh position={[0, 0.2, -0.3]} castShadow>
              <boxGeometry args={[0.8, 0.4, 0.5]} />
              <meshStandardMaterial color="#8d6e63" />
            </mesh>
          </group>
        );
      case "bedroom":
        return (
          <group>
            {/* Bed */}
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[1.2, 0.6, 2]} />
              <meshStandardMaterial color="#fd79a8" />
            </mesh>
            {/* Nightstand */}
            <mesh position={[0.8, 0.2, 0]} castShadow>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshStandardMaterial color="#8d6e63" />
            </mesh>
          </group>
        );
      case "kitchen":
        return (
          <group>
            {/* Counter */}
            <mesh position={[0, 0.4, 0.8]} castShadow>
              <boxGeometry args={[2, 0.8, 0.6]} />
              <meshStandardMaterial color="#2d3436" />
            </mesh>
            {/* Stove */}
            <mesh position={[0.5, 0.5, 0.8]} castShadow>
              <boxGeometry args={[0.6, 0.2, 0.6]} />
              <meshStandardMaterial color="#636e72" />
            </mesh>
          </group>
        );
      case "bathroom":
        return (
          <group>
            {/* Toilet */}
            <mesh position={[0.5, 0.2, 0.5]} castShadow>
              <boxGeometry args={[0.4, 0.4, 0.6]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Sink */}
            <mesh position={[-0.5, 0.4, 0.8]} castShadow>
              <boxGeometry args={[0.6, 0.1, 0.4]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group position={position}>
      {/* Room floor highlight */}
      <mesh ref={roomRef} position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[size[0], 0.05, size[1]]} />
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.7}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </mesh>
      
      {/* Room furniture */}
      {getFurniture()}
      
      {/* Room lighting */}
      <pointLight
        position={[0, 2, 0]}
        intensity={0.4}
        color="#fff"
        distance={5}
        decay={2}
      />
    </group>
  );
}
