import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Room from "./Room";
import type { Property } from "../lib/properties-data";

interface ApartmentProps {
  property: Property;
  floorTexture: THREE.Texture;
  wallTexture: THREE.Texture;
}

export default function Apartment({ property, floorTexture, wallTexture }: ApartmentProps) {
  const apartmentRef = useRef<THREE.Group>(null);

  // Subtle floating animation
  useFrame((state) => {
    if (apartmentRef.current) {
      apartmentRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  // Calculate apartment layout based on bedrooms
  const getApartmentLayout = (bedrooms: number) => {
    switch (bedrooms) {
      case 1: return { width: 6, depth: 4, rooms: 2 }; // Studio + bathroom
      case 2: return { width: 8, depth: 6, rooms: 3 }; // 2 bedrooms + living + bathroom
      case 3: return { width: 10, depth: 8, rooms: 5 }; // 3 bedrooms + living + 2 bathrooms
      default: return { width: 8, depth: 6, rooms: 4 };
    }
  };

  const layout = getApartmentLayout(property.bedrooms);

  return (
    <group ref={apartmentRef} position={property.coordinates ? [property.coordinates.x, property.coordinates.y, property.coordinates.z] : [0, 0, 0]}>
      
      {/* Main apartment structure */}
      <group>
        {/* Floor */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <boxGeometry args={[layout.width, 0.1, layout.depth]} />
          <meshStandardMaterial map={floorTexture} />
        </mesh>

        {/* Walls */}
        {/* Front wall */}
        <mesh position={[0, 1.5, layout.depth/2]} castShadow receiveShadow>
          <boxGeometry args={[layout.width, 3, 0.2]} />
          <meshStandardMaterial map={wallTexture} color="#f0f0f0" />
        </mesh>
        
        {/* Back wall */}
        <mesh position={[0, 1.5, -layout.depth/2]} castShadow receiveShadow>
          <boxGeometry args={[layout.width, 3, 0.2]} />
          <meshStandardMaterial map={wallTexture} color="#f0f0f0" />
        </mesh>
        
        {/* Left wall */}
        <mesh position={[-layout.width/2, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 3, layout.depth]} />
          <meshStandardMaterial map={wallTexture} color="#f0f0f0" />
        </mesh>
        
        {/* Right wall */}
        <mesh position={[layout.width/2, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 3, layout.depth]} />
          <meshStandardMaterial map={wallTexture} color="#f0f0f0" />
        </mesh>

        {/* Windows */}
        <mesh position={[0, 1.5, layout.depth/2 + 0.05]} castShadow>
          <boxGeometry args={[layout.width * 0.6, 1.5, 0.1]} />
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Rooms */}
      <Room 
        position={[-layout.width/4, 0.1, layout.depth/4]} 
        size={[layout.width/2 - 0.5, layout.depth/2 - 0.5]} 
        type="living"
        color="#ffeaa7"
      />
      
      {property.bedrooms >= 1 && (
        <Room 
          position={[layout.width/4, 0.1, layout.depth/4]} 
          size={[layout.width/2 - 0.5, layout.depth/2 - 0.5]} 
          type="bedroom"
          color="#fab1a0"
        />
      )}
      
      {property.bedrooms >= 2 && (
        <Room 
          position={[-layout.width/4, 0.1, -layout.depth/4]} 
          size={[layout.width/2 - 0.5, layout.depth/2 - 0.5]} 
          type="bedroom"
          color="#fab1a0"
        />
      )}
      
      {property.bedrooms >= 3 && (
        <Room 
          position={[layout.width/4, 0.1, -layout.depth/4]} 
          size={[layout.width/2 - 0.5, layout.depth/2 - 0.5]} 
          type="bedroom"
          color="#fab1a0"
        />
      )}

      {/* Bathroom */}
      <mesh position={[layout.width/3, 0.3, -layout.depth/3]} castShadow>
        <boxGeometry args={[1, 0.5, 1]} />
        <meshStandardMaterial color="#74b9ff" />
      </mesh>

      {/* Kitchen counter */}
      <mesh position={[-layout.width/3, 0.4, layout.depth/3]} castShadow>
        <boxGeometry args={[2, 0.8, 0.6]} />
        <meshStandardMaterial color="#6c5ce7" />
      </mesh>

      {/* Property info display */}
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#00b894" emissive="#00b894" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}
