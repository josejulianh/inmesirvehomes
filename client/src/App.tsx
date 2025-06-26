import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PropertyCatalog from "./components/PropertyCatalog";
import VRVideoViewer from "./components/VRVideoViewer";
import VRModelViewer from "./components/VRModelViewer";
import { useProperty } from "./lib/stores/useProperty";
import { useAudio } from "./lib/stores/useAudio";
import VirtualAssistant from "./components/VirtualAssistant";
import FloatingAssistantButton from "./components/FloatingAssistantButton";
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
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-gray-950 to-zinc-950 relative overflow-hidden">
        
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Elegant subtle background elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-slate-900/10 to-transparent"></div>
          
          {/* Refined floating orbs - elegant and minimal */}
          <div className="absolute top-1/4 left-1/6 w-80 h-80 bg-gradient-to-r from-blue-500/8 to-slate-400/6 rounded-full blur-3xl animate-pulse opacity-70"></div>
          <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-gradient-to-r from-slate-400/6 to-blue-600/8 rounded-full blur-3xl animate-pulse delay-2000 opacity-60"></div>
          <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-gradient-to-r from-gray-400/5 to-slate-500/7 rounded-full blur-2xl animate-pulse delay-4000 opacity-50"></div>
          
          {/* Subtle elegant particles */}
          <div className="absolute inset-0">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 15}s`,
                  animationDuration: `${20 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>
          
          {/* Elegant geometric grid overlay */}
          <div className="absolute inset-0">
            <div 
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px), 
                                 linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)`,
                backgroundSize: '50px 50px',
                animation: 'grid-move 30s linear infinite'
              }}
            />
          </div>
          

          
          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(cyan 1px, transparent 1px),
                linear-gradient(90deg, cyan 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
              animation: 'grid-move 20s linear infinite'
            }}
          />
          
          {/* Enhanced scan lines */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent h-4 animate-scan shadow-2xl shadow-cyan-400/30"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/12 to-transparent w-3 animate-scan delay-3000 shadow-xl shadow-blue-400/25" style={{ animationDirection: 'reverse' }}></div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-400/8 to-transparent h-2 w-2 animate-scan delay-6000 shadow-lg shadow-purple-400/20"></div>
          </div>
          
          {/* Pulsing rings */}
          <div className="absolute inset-0">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`ring-${i}`}
                className="absolute border-2 rounded-full animate-pulse-glow"
                style={{
                  width: `${100 + i * 80}px`,
                  height: `${100 + i * 80}px`,
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                  borderColor: i % 3 === 0 ? 'rgba(34, 211, 238, 0.2)' : i % 3 === 1 ? 'rgba(59, 130, 246, 0.15)' : 'rgba(147, 51, 234, 0.1)',
                  boxShadow: i % 3 === 0 ? '0 0 20px rgba(34, 211, 238, 0.3)' : i % 3 === 1 ? '0 0 15px rgba(59, 130, 246, 0.25)' : '0 0 10px rgba(147, 51, 234, 0.2)',
                  animationDelay: `${i * 1.5}s`,
                  animationDuration: `${4 + i * 0.5}s`
                }}
              />
            ))}
          </div>
          
          {/* Neural network connections */}
          <div className="absolute inset-0 overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-10">
              {Array.from({ length: 5 }).map((_, i) => (
                <g key={`network-${i}`}>
                  <line 
                    x1={`${10 + i * 20}%`} 
                    y1={`${20 + i * 15}%`} 
                    x2={`${60 + i * 10}%`} 
                    y2={`${70 - i * 10}%`} 
                    stroke="url(#gradient1)" 
                    strokeWidth="1"
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 2}s` }}
                  />
                  <circle 
                    cx={`${10 + i * 20}%`} 
                    cy={`${20 + i * 15}%`} 
                    r="2" 
                    fill="cyan" 
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 2}s` }}
                  />
                  <circle 
                    cx={`${60 + i * 10}%`} 
                    cy={`${70 - i * 10}%`} 
                    r="2" 
                    fill="blue" 
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 2 + 1}s` }}
                  />
                </g>
              ))}
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="cyan" stopOpacity="0.3"/>
                  <stop offset="50%" stopColor="blue" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="purple" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        
        {/* Lightning effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={`lightning-${i}`}
              className="absolute w-0.5 bg-gradient-to-b from-transparent via-cyan-300/90 to-transparent animate-lightning opacity-0 shadow-2xl shadow-cyan-300/80"
              style={{
                height: `${200 + Math.random() * 400}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                animationDelay: `${5 + Math.random() * 20}s`,
                animationDuration: `0.2s`,
                transform: `rotate(${-30 + Math.random() * 60}deg)`
              }}
            />
          ))}
        </div>

        {/* Holographic grid overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-hologram"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/20 to-transparent animate-hologram delay-2000"></div>
        </div>
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-40 bg-black/10 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-2xl tracking-tight">NeX Home</h1>
                <span className="text-slate-400 text-xs font-medium tracking-wider uppercase">by Grupo Elite Ware</span>
              </div>
              <div className="hidden lg:block h-8 w-px bg-slate-700 mx-4"></div>
              <span className="text-slate-300 text-sm hidden lg:block font-light">Experiencias VR Inmobiliarias</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAssistant(true)}
                className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white rounded-xl transition-all duration-300 text-sm border border-blue-500/30 hover:border-blue-400/50 backdrop-blur-sm"
              >
                💬 Asistente
              </button>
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
              {/* Refined background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/6 to-slate-600/4 rounded-full blur-3xl animate-pulse opacity-40"></div>
                <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gradient-to-r from-slate-500/4 to-blue-600/6 rounded-full blur-3xl animate-pulse delay-3000 opacity-30"></div>
              </div>
              
              <div className="text-center text-white space-y-8 max-w-2xl relative z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-600 to-blue-700 rounded-2xl mx-auto flex items-center justify-center mb-8 shadow-xl transform hover:scale-105 transition-all duration-500">
                  <span className="text-3xl font-bold text-white">N</span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-5xl font-bold tracking-tight text-white">
                    Bienvenido a NeX Home
                  </h2>
                  <p className="text-slate-400 text-lg font-medium">by Grupo Elite Ware</p>
                  <div className="w-32 h-px bg-gradient-to-r from-transparent via-slate-500 to-transparent mx-auto"></div>
                </div>
                <p className="text-slate-300 leading-relaxed text-lg font-light max-w-xl mx-auto">
                  La nueva generación de búsqueda inmobiliaria con experiencias VR inmersivas. 
                  Explora propiedades con tecnología de vanguardia.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-10">
                  <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600/70 transition-all duration-300">
                    <div className="text-blue-400 text-3xl mb-3">🥽</div>
                    <h3 className="text-white font-semibold text-base mb-2">VR Inmersivo</h3>
                    <p className="text-slate-400 text-sm">Experiencias 360° realistas</p>
                  </div>
                  <div className="bg-slate-900/40 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600/70 transition-all duration-300">
                    <div className="text-blue-400 text-3xl mb-3">🏠</div>
                    <h3 className="text-white font-semibold text-base mb-2">Modelos 3D</h3>
                    <p className="text-slate-400 text-sm">Calidad premium</p>
                  </div>
                </div>
                <div className="bg-slate-900/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/30 mt-8">
                  <p className="text-slate-300 text-base font-medium">💡 Usa auriculares VR para la experiencia completa</p>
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

        {/* Virtual Assistant */}
        <VirtualAssistant 
          isVisible={showAssistant} 
          onClose={() => setShowAssistant(false)} 
        />

        {/* Floating Assistant Button */}
        <FloatingAssistantButton 
          onClick={() => setShowAssistant(true)}
          isActive={showAssistant}
        />
      </div>
    </QueryClientProvider>
  );
}

export default App;
