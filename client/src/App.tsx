import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PropertyCatalog from "./components/PropertyCatalog";
import VRVideoViewer from "./components/VRVideoViewer";
import VRModelViewer from "./components/VRModelViewer";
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
  const { selectedProperty, setSelectedProperty } = useProperty();
  const { toggleMute, isMuted } = useAudio();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 relative overflow-hidden">
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VR</span>
              </div>
              <h1 className="text-white font-bold text-xl">InmoVR</h1>
              <span className="text-white/70 text-sm hidden md:block">Catálogo de Videos VR</span>
            </div>
            
            <div className="flex items-center space-x-4">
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
          
          {/* Property Catalog */}
          {!selectedProperty && (
            <div className="w-full lg:w-80 bg-black/30 backdrop-blur-sm border-r border-white/10 overflow-y-auto">
              <PropertyCatalog />
            </div>
          )}

          {/* Welcome Area for larger screens when no catalog */}
          {!selectedProperty && (
            <div className="hidden lg:flex flex-1 items-center justify-center">
              <div className="text-center text-white space-y-4 max-w-md">
                <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-pink-600 rounded-full mx-auto flex items-center justify-center mb-6">
                  <span className="text-3xl">🏠</span>
                </div>
                <h2 className="text-2xl font-bold">Bienvenido a InmoVR</h2>
                <p className="text-white/80 leading-relaxed">
                  Explora propiedades inmobiliarias a través de videos VR inmersivos. 
                  Selecciona una propiedad del catálogo para comenzar tu recorrido virtual.
                </p>
                <div className="bg-white/10 rounded-lg p-4 text-sm text-white/70">
                  <p><strong>💡 Consejo:</strong> Para la mejor experiencia, usa auriculares VR compatibles con WebXR</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* VR Video Viewer Modal */}
        {selectedProperty && (
          <VRVideoViewer 
            property={selectedProperty} 
            onClose={() => setSelectedProperty(null)}
          />
        )}

        {/* Footer Info for mobile */}
        {!selectedProperty && (
          <div className="absolute bottom-4 left-4 right-4 text-center lg:hidden">
            <p className="text-white/70 text-sm">
              Selecciona una propiedad para ver su video VR
            </p>
          </div>
        )}
      </div>
    </QueryClientProvider>
  );
}

export default App;
