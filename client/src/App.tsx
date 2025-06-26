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
      <div className="w-full h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-40 bg-black/10 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-2xl tracking-tight">NeX Home</h1>
                <span className="text-cyan-400 text-xs font-medium tracking-wider uppercase">by Grupo Elite Ware</span>
              </div>
              <div className="hidden lg:block h-8 w-px bg-white/20 mx-4"></div>
              <span className="text-white/60 text-sm hidden lg:block font-light">Experiencias VR Inmobiliarias</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleMute}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all duration-300 text-sm border border-white/10 hover:border-white/20 backdrop-blur-sm"
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
              <div className="hidden md:flex items-center space-x-2 bg-white/5 rounded-xl px-3 py-2 border border-white/10">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/60 text-xs font-medium">VR Ready</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex h-full pt-16">
          
          {/* Property Catalog */}
          {!selectedProperty && (
            <div className="w-full lg:w-96 bg-black/20 backdrop-blur-lg border-r border-white/5 overflow-y-auto">
              <PropertyCatalog />
            </div>
          )}

          {/* Welcome Area for larger screens when no catalog */}
          {!selectedProperty && (
            <div className="hidden lg:flex flex-1 items-center justify-center relative">
              {/* Animated background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
              </div>
              
              <div className="text-center text-white space-y-6 max-w-lg relative z-10">
                <div className="w-28 h-28 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl mx-auto flex items-center justify-center mb-8 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <span className="text-4xl font-bold text-white">N</span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Bienvenido a NeX Home
                  </h2>
                  <p className="text-cyan-400 text-lg font-medium">by Grupo Elite Ware</p>
                </div>
                <p className="text-white/70 leading-relaxed text-lg font-light">
                  La nueva generación de búsqueda inmobiliaria con experiencias VR inmersivas. 
                  Explora propiedades de forma revolucionaria con nuestra tecnología de vanguardia.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/10 backdrop-blur-sm">
                    <div className="text-cyan-400 text-2xl mb-2">🥽</div>
                    <h3 className="text-white font-semibold text-sm">VR Inmersivo</h3>
                    <p className="text-white/60 text-xs">Experiencias 360°</p>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/10 backdrop-blur-sm">
                    <div className="text-blue-400 text-2xl mb-2">🏠</div>
                    <h3 className="text-white font-semibold text-sm">Modelos 3D</h3>
                    <p className="text-white/60 text-xs">Calidad premium</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-white/5 to-white/10 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
                  <p className="text-white/80 text-sm font-medium">💡 Usa auriculares VR para la experiencia completa</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* VR Content Viewer Modal */}
        {selectedProperty && (
          selectedProperty.vrVideoType === "video" ? (
            <VRVideoViewer 
              property={selectedProperty} 
              onClose={() => setSelectedProperty(null)}
            />
          ) : (
            <VRModelViewer 
              property={selectedProperty} 
              onClose={() => setSelectedProperty(null)}
            />
          )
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
