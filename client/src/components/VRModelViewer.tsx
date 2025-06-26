import { useRef, useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Html } from "@react-three/drei";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { LoadingSpinner } from "./ui/loading-spinner";
import type { Property } from "../lib/properties-data";
import * as THREE from "three";

interface VRModelViewerProps {
  property: Property;
  onClose: () => void;
}

function PropertyModel({ modelUrl }: { modelUrl: string }) {
  const { scene } = useGLTF(modelUrl);
  const modelRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (modelRef.current) {
      // Centrar y escalar el modelo
      const box = new THREE.Box3().setFromObject(scene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      
      // Escalar el modelo para que tenga un tamaño adecuado
      const maxDimension = Math.max(size.x, size.y, size.z);
      const scale = 5 / maxDimension; // Escalar a 5 unidades máximo
      scene.scale.setScalar(scale);
      
      // Centrar el modelo
      scene.position.copy(center).multiplyScalar(-scale);
    }
  }, [scene]);

  return <primitive ref={modelRef} object={scene} />;
}

export default function VRModelViewer({ property, onClose }: VRModelViewerProps) {
  const [isVRSupported, setIsVRSupported] = useState(false);
  const [isVRActive, setIsVRActive] = useState(false);
  const [modelError, setModelError] = useState(false);

  useEffect(() => {
    // Verificar soporte VR
    if ('xr' in navigator) {
      navigator.xr?.isSessionSupported('immersive-vr').then((supported) => {
        setIsVRSupported(supported);
      }).catch(() => {
        setIsVRSupported(false);
      });
    }
  }, []);

  const handleVRToggle = async () => {
    if (!isVRSupported) {
      alert("VR no está disponible en este dispositivo");
      return;
    }

    try {
      if (!isVRActive) {
        const session = await navigator.xr?.requestSession('immersive-vr');
        if (session) {
          setIsVRActive(true);
          alert("Modo VR activado");
          
          session.addEventListener('end', () => {
            setIsVRActive(false);
            alert("Sesión VR finalizada");
          });
        }
      }
    } catch (error) {
      console.error('Error toggling VR:', error);
      alert("Error al activar VR");
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-black rounded-xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-4 flex items-center justify-between">
          <div>
            <h2 className="text-white text-xl font-bold">{property.title}</h2>
            <p className="text-white/70 text-sm">📍 {property.location}</p>
          </div>
          <Button
            onClick={onClose}
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30"
          >
            ✕ Cerrar
          </Button>
        </div>

        {/* 3D Model Container */}
        <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-gray-800">
          {modelError ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Error al cargar el modelo</h3>
                <p className="text-white/70">No se pudo cargar el archivo GLB</p>
                <p className="text-white/50 text-sm mt-2">Archivo: {property.vrVideo}</p>
              </div>
            </div>
          ) : (
            <Canvas
              camera={{ position: [0, 2, 8], fov: 60 }}
              gl={{ 
                antialias: true, 
                powerPreference: "high-performance",
                alpha: false 
              }}
              onError={() => setModelError(true)}
            >
              <color attach="background" args={["#1a1a2e"]} />
              
              {/* Iluminación */}
              <ambientLight intensity={0.6} />
              <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
              />
              <pointLight position={[-10, -10, -10]} intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={0.4} />

              {/* Entorno */}
              <Environment preset="city" />

              {/* Controles de cámara */}
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={2}
                maxDistance={20}
                maxPolarAngle={Math.PI / 2}
                target={[0, 0, 0]}
              />

              {/* Modelo 3D */}
              <Suspense fallback={
                <Html center>
                  <LoadingSpinner />
                </Html>
              }>
                <PropertyModel modelUrl={property.vrVideo} />
              </Suspense>

              {/* Plano base */}
              <mesh position={[0, -1, 0]} receiveShadow>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color="#2a2a3e" />
              </mesh>
            </Canvas>
          )}

          {/* Badge VR */}
          <div className="absolute top-4 left-4">
            <Badge className="bg-blue-600 text-white">
              🥽 Modelo VR 3D
            </Badge>
          </div>
        </div>

        {/* Controls & Info */}
        <div className="bg-gray-900 p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Property Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-green-400 font-bold text-2xl">
                  {formatPrice(property.price)}
                </span>
                <div className="flex items-center text-white/70 space-x-4">
                  <span>🛏️ {property.bedrooms}</span>
                  <span>🚿 {property.bathrooms}</span>
                  <span>📐 {property.area}m²</span>
                </div>
              </div>

              <p className="text-white/80 text-sm leading-relaxed">
                {property.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {property.features.map((feature, index) => (
                  <Badge 
                    key={index}
                    variant="outline" 
                    className="bg-white/10 text-white/80 border-white/20"
                  >
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Agent Info */}
            <Card className="bg-white/10 border-white/20 lg:w-80">
              <CardContent className="p-4">
                <h3 className="text-white font-semibold mb-3">Contactar Agente</h3>
                <div className="space-y-2 text-white/80 text-sm">
                  <p><strong>👤 {property.agent.name}</strong></p>
                  <p>📞 {property.agent.phone}</p>
                  <p>📧 {property.agent.email}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => window.open(`tel:${property.agent.phone}`)}
                  >
                    Llamar
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white border-white/30"
                    onClick={() => window.open(`mailto:${property.agent.email}`)}
                  >
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Model Controls */}
          <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-white/10">
            <Button
              onClick={handleVRToggle}
              variant={isVRActive ? "default" : "outline"}
              className={`
                ${isVRActive 
                  ? "bg-green-600 hover:bg-green-700 text-white" 
                  : "bg-white/10 hover:bg-white/20 text-white border-white/30"
                }
                ${!isVRSupported ? "opacity-50 cursor-not-allowed" : ""}
              `}
              disabled={!isVRSupported}
            >
              🥽 {isVRActive ? "VR Activo" : (isVRSupported ? "Ver en VR" : "VR No Disponible")}
            </Button>

            <div className="text-white/60 text-xs">
              <p>💡 Usa el ratón para rotar y la rueda para hacer zoom</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Precargar modelos GLB
useGLTF.preload('/models/apartment1.glb');
useGLTF.preload('/models/apartment2.glb');
useGLTF.preload('/models/apartment3.glb');
useGLTF.preload('/models/house1.glb');
useGLTF.preload('/models/house2.glb');
useGLTF.preload('/models/house3.glb');