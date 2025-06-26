import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import Apartment from "../models/Apartment";
import House from "../models/House";
import type { Property } from "../lib/properties-data";

interface Property3DViewerProps {
  property: Property;
}

export default function Property3DViewer({ property }: Property3DViewerProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Load textures
  const floorTexture = useTexture("/textures/wood.jpg");
  const wallTexture = useTexture("/textures/asphalt.png");

  // Configure textures
  useEffect(() => {
    if (floorTexture) {
      floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
      floorTexture.repeat.set(4, 4);
    }
    if (wallTexture) {
      wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;
      wallTexture.repeat.set(2, 1);
    }
  }, [floorTexture, wallTexture]);

  // Gentle rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ground plane */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial color="#2a2a3e" />
      </mesh>

      {/* Property 3D model */}
      {property.type === 'apartment' ? (
        <Apartment 
          property={property} 
          floorTexture={floorTexture}
          wallTexture={wallTexture}
        />
      ) : (
        <House 
          property={property} 
          floorTexture={floorTexture}
          wallTexture={wallTexture}
        />
      )}

      {/* Ambient lighting for the property */}
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
      <pointLight position={[3, 2, 3]} intensity={0.3} color="#ffd700" />
      <pointLight position={[-3, 2, -3]} intensity={0.3} color="#87ceeb" />
    </group>
  );
}
