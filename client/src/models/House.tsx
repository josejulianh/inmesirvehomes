import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Room from "./Room";
import type { Property } from "../lib/properties-data";

interface HouseProps {
  property: Property;
  floorTexture: THREE.Texture;
  wallTexture: THREE.Texture;
}

export default function House({ property, floorTexture, wallTexture }: HouseProps) {
  const houseRef = useRef<THREE.Group>(null);

  // Subtle floating animation
  useFrame((state) => {
    if (houseRef.current) {
      houseRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.03;
    }
  });

  // Calculate house layout based on bedrooms
  const getHouseLayout = (bedrooms: number) => {
    switch (bedrooms) {
      case 3: return { width: 8, depth: 8, height: 3 };
      case 4: return { width: 10, depth: 8, height: 3 };
      case 5: return { width: 12, depth: 10, height: 3 };
      case 6: return { width: 14, depth: 12, height: 3 };
      default: return { width: 10, depth: 8, height: 3 };
    }
  };

  const layout = getHouseLayout(property.bedrooms);

  return (
    <group ref={houseRef} position={property.coordinates ? [property.coordinates.x, property.coordinates.y, property.coordinates.z] : [0, 0, 0]}>
      
      {/* Main house structure */}
      <group>
        {/* Foundation */}
        <mesh position={[0, -0.2, 0]} receiveShadow>
          <boxGeometry args={[layout.width + 1, 0.4, layout.depth + 1]} />
          <meshStandardMaterial color="#8d6e63" />
        </mesh>

        {/* Floor */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <boxGeometry args={[layout.width, 0.1, layout.depth]} />
          <meshStandardMaterial map={floorTexture} />
        </mesh>

        {/* Walls */}
        {/* Front wall with door */}
        <group position={[0, layout.height/2, layout.depth/2]}>
          <mesh position={[-2, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[layout.width/2 - 1, layout.height, 0.3]} />
            <meshStandardMaterial map={wallTexture} color="#f5f5f5" />
          </mesh>
          <mesh position={[2, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[layout.width/2 - 1, layout.height, 0.3]} />
            <meshStandardMaterial map={wallTexture} color="#f5f5f5" />
          </mesh>
          {/* Door */}
          <mesh position={[0, -0.5, 0.1]} castShadow>
            <boxGeometry args={[1.5, 2, 0.1]} />
            <meshStandardMaterial color="#8d4e2a" />
          </mesh>
        </group>
        
        {/* Back wall */}
        <mesh position={[0, layout.height/2, -layout.depth/2]} castShadow receiveShadow>
          <boxGeometry args={[layout.width, layout.height, 0.3]} />
          <meshStandardMaterial map={wallTexture} color="#f5f5f5" />
        </mesh>
        
        {/* Left wall */}
        <mesh position={[-layout.width/2, layout.height/2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, layout.height, layout.depth]} />
          <meshStandardMaterial map={wallTexture} color="#f5f5f5" />
        </mesh>
        
        {/* Right wall */}
        <mesh position={[layout.width/2, layout.height/2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, layout.height, layout.depth]} />
          <meshStandardMaterial map={wallTexture} color="#f5f5f5" />
        </mesh>

        {/* Roof */}
        <mesh position={[0, layout.height + 0.5, 0]} castShadow>
          <coneGeometry args={[layout.width * 0.8, 2, 4]} />
          <meshStandardMaterial color="#d32f2f" />
        </mesh>

        {/* Windows */}
        <mesh position={[-layout.width/3, layout.height/2, layout.depth/2 + 0.1]} castShadow>
          <boxGeometry args={[1.5, 1.2, 0.1]} />
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </mesh>
        <mesh position={[layout.width/3, layout.height/2, layout.depth/2 + 0.1]} castShadow>
          <boxGeometry args={[1.5, 1.2, 0.1]} />
          <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Rooms */}
      <Room 
        position={[0, 0.1, layout.depth/3]} 
        size={[layout.width/2, layout.depth/3]} 
        type="living"
        color="#ffeaa7"
      />
      
      <Room 
        position={[-layout.width/4, 0.1, 0]} 
        size={[layout.width/2 - 1, layout.depth/3]} 
        type="kitchen"
        color="#00b894"
      />

      <Room 
        position={[layout.width/4, 0.1, 0]} 
        size={[layout.width/2 - 1, layout.depth/3]} 
        type="bedroom"
        color="#fab1a0"
      />

      {property.bedrooms >= 4 && (
        <Room 
          position={[-layout.width/4, 0.1, -layout.depth/3]} 
          size={[layout.width/2 - 1, layout.depth/3]} 
          type="bedroom"
          color="#fab1a0"
        />
      )}

      {property.bedrooms >= 5 && (
        <Room 
          position={[layout.width/4, 0.1, -layout.depth/3]} 
          size={[layout.width/2 - 1, layout.depth/3]} 
          type="bedroom"
          color="#fab1a0"
        />
      )}

      {/* Garden/Yard */}
      <mesh position={[0, -0.05, layout.depth + 2]} receiveShadow>
        <boxGeometry args={[layout.width + 4, 0.1, 4]} />
        <meshStandardMaterial color="#27ae60" />
      </mesh>

      {/* Garage (for larger houses) */}
      {property.bedrooms >= 4 && (
        <group position={[layout.width/2 + 2, 0, 0]}>
          <mesh position={[0, 1, 0]} castShadow receiveShadow>
            <boxGeometry args={[3, 2, 4]} />
            <meshStandardMaterial color="#95a5a6" />
          </mesh>
          <mesh position={[0, 2.2, 0]} castShadow>
            <boxGeometry args={[3.5, 0.4, 4.5]} />
            <meshStandardMaterial color="#d32f2f" />
          </mesh>
        </group>
      )}

      {/* Property info display */}
      <mesh position={[0, layout.height + 2.5, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#e17055" emissive="#e17055" emissiveIntensivity={0.2} />
      </mesh>
    </group>
  );
}
