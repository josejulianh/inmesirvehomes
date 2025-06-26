import { Suspense, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera } from "@react-three/drei";
import PropertyCatalog from "./components/PropertyCatalog";
import Property3DViewer from "./components/Property3DViewer";
import VRControls from "./components/VRControls";
import NavigationControls from "./components/NavigationControls";
import { LoadingSpinner } from "./components/ui/loading-spinner";
import { useProperty } from "./lib/stores/useProperty";
import { useAudio } from "./lib/stores/useAudio";
import "@fontsource/inter";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const { selectedProperty, viewMode } = useProperty();
  const [isLoading, setIsLoading] = useState(true);

  // Initialize audio
  const { toggleMute, isMuted } = useAudio();

  const handleSceneReady = () => {
    setIsLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 relative overflow-hidden">
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VR</span>
              </div>
              <h1 className="text-white font-bold text-xl">InmoVR</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <VRControls />
              <button
                onClick={toggleMute}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm"
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex h-full pt-16">
          
          {/* Sidebar - Property Catalog */}
          {!selectedProperty && (
            <div className="w-80 bg-black/30 backdrop-blur-sm border-r border-white/10 overflow-y-auto">
              <PropertyCatalog />
            </div>
          )}

          {/* 3D Viewer */}
          <div className="flex-1 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/50">
                <LoadingSpinner />
              </div>
            )}
            
            <Canvas
              shadows
              camera={{ position: [0, 2, 5], fov: 60 }}
              gl={{ 
                antialias: true, 
                powerPreference: "high-performance",
                alpha: false 
              }}
              onCreated={handleSceneReady}
              style={{ touchAction: 'none' }}
            >
              <color attach="background" args={["#0f0f23"]} />
              
              {/* Lighting */}
              <ambientLight intensity={0.4} />
              <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
              />
              <pointLight position={[-10, -10, -10]} intensity={0.3} />

              {/* Environment */}
              <Environment preset="city" />

              {/* Camera Controls */}
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={2}
                maxDistance={20}
                maxPolarAngle={Math.PI / 2.1}
                target={[0, 0, 0]}
              />

              <Suspense fallback={null}>
                {selectedProperty ? (
                  <Property3DViewer property={selectedProperty} />
                ) : (
                  // Default scene when no property is selected
                  <group>
                    <mesh position={[0, -0.5, 0]} receiveShadow>
                      <planeGeometry args={[20, 20]} />
                      <meshStandardMaterial color="#1a1a2e" />
                    </mesh>
                    
                    {/* Welcome text */}
                    <mesh position={[0, 2, 0]}>
                      <boxGeometry args={[0.1, 0.1, 0.1]} />
                      <meshStandardMaterial color="#4f46e5" />
                    </mesh>
                  </group>
                )}
              </Suspense>
            </Canvas>

            {/* Navigation Controls Overlay */}
            {selectedProperty && <NavigationControls />}
          </div>
        </div>

        {/* Footer Info */}
        {!selectedProperty && (
          <div className="absolute bottom-4 left-4 right-4 text-center">
            <p className="text-white/70 text-sm">
              Selecciona una propiedad del catálogo para comenzar tu recorrido virtual en 3D
            </p>
          </div>
        )}
      </div>
    </QueryClientProvider>
  );
}

export default App;
