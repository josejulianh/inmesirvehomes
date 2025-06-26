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
      <div className="w-full h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-black relative overflow-hidden">
        
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Dynamic plasma background */}
          <div className="absolute inset-0 animate-plasma opacity-30"></div>
          
          {/* Enhanced floating orbs with vibrant colors */}
          <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-gradient-to-r from-cyan-400/30 via-blue-500/25 to-transparent rounded-full blur-3xl animate-pulse-glow animate-drift shadow-2xl shadow-cyan-400/40"></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/25 via-violet-500/30 to-transparent rounded-full blur-3xl animate-pulse-glow animate-drift delay-1000 shadow-2xl shadow-purple-500/40"></div>
          <div className="absolute top-1/2 left-3/4 w-64 h-64 bg-gradient-to-r from-pink-500/20 via-fuchsia-500/25 to-transparent rounded-full blur-3xl animate-pulse-glow animate-drift delay-2000 shadow-2xl shadow-pink-500/35"></div>
          <div className="absolute top-1/6 right-1/6 w-48 h-48 bg-gradient-to-r from-green-400/15 via-emerald-400/20 to-transparent rounded-full blur-2xl animate-pulse-glow animate-drift delay-3000 shadow-xl shadow-emerald-400/30"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-500/20 via-indigo-500/25 to-transparent rounded-full blur-3xl animate-pulse-glow animate-drift delay-4000 shadow-2xl shadow-indigo-500/35"></div>
          <div className="absolute top-1/3 left-1/2 w-72 h-72 bg-gradient-to-r from-teal-400/18 via-teal-400/22 to-transparent rounded-full blur-3xl animate-pulse-glow animate-drift delay-5000 shadow-2xl shadow-teal-400/30"></div>
          <div className="absolute bottom-1/6 right-1/3 w-56 h-56 bg-gradient-to-r from-orange-400/15 via-orange-400/20 to-transparent rounded-full blur-2xl animate-pulse-glow animate-drift delay-6000 shadow-xl shadow-orange-400/25"></div>
          
          {/* Enhanced floating particles */}
          <div className="absolute inset-0">
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={i}
                className={`absolute ${
                  i % 5 === 0 ? 'w-3 h-3 bg-cyan-400/70 rounded-full animate-float shadow-2xl shadow-cyan-400/60' : 
                  i % 5 === 1 ? 'w-2 h-2 bg-blue-400/60 rounded-full animate-wave shadow-xl shadow-blue-400/50' : 
                  i % 5 === 2 ? 'w-4 h-4 bg-purple-400/50 rounded-full animate-drift shadow-2xl shadow-purple-400/70' :
                  i % 5 === 3 ? 'w-1 h-1 bg-emerald-400/55 rounded-full animate-matrix-rain shadow-lg shadow-emerald-400/50' :
                  'w-2 h-2 bg-pink-400/45 animate-sparkle shadow-xl shadow-pink-400/60'
                } ${i % 5 === 4 ? 'rounded-none transform rotate-45' : 'rounded-full'}`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 25}s`,
                  animationDuration: `${6 + Math.random() * 14}s`
                }}
              />
            ))}
          </div>
          
          {/* Energy streams */}
          <div className="absolute inset-0">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={`energy-${i}`}
                className="absolute h-0.5 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-energy-flow shadow-lg shadow-cyan-400/30"
                style={{
                  width: `${200 + Math.random() * 300}px`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 8}s`,
                  animationDuration: `${4 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
          
          {/* Enhanced geometric shapes */}
          <div className="absolute inset-0">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={`shape-${i}`}
                className={`absolute animate-rotate ${
                  i % 3 === 0 ? 'border-2 border-cyan-400/30 shadow-lg shadow-cyan-400/20' :
                  i % 3 === 1 ? 'border border-blue-400/25 shadow-md shadow-blue-400/15' :
                  'border-2 border-purple-400/20 shadow-xl shadow-purple-400/25'
                }`}
                style={{
                  width: `${15 + Math.random() * 50}px`,
                  height: `${15 + Math.random() * 50}px`,
                  left: `${Math.random() * 95}%`,
                  top: `${Math.random() * 95}%`,
                  animationDelay: `${Math.random() * 25}s`,
                  animationDuration: `${8 + Math.random() * 12}s`,
                  borderRadius: i % 4 === 0 ? '50%' : i % 4 === 1 ? '0%' : i % 4 === 2 ? '25%' : '12px',
                  transform: `rotate(${Math.random() * 360}deg)`
                }}
              />
            ))}
          </div>
          
          {/* Matrix rain effect */}
          <div className="absolute inset-0">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={`matrix-${i}`}
                className="absolute w-px bg-gradient-to-b from-transparent via-green-400/50 to-transparent animate-matrix-rain"
                style={{
                  height: `${100 + Math.random() * 300}px`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${2.5 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
          
          {/* Data streams */}
          <div className="absolute inset-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={`data-${i}`}
                className="absolute w-0.5 h-2 bg-gradient-to-b from-cyan-400/80 to-blue-500/60 animate-data-stream"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 6}s`,
                }}
              />
            ))}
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
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 animate-pulse-glow">
                <span className="text-white font-bold text-xl drop-shadow-lg">N</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-3xl tracking-tight bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse drop-shadow-lg">NeX Home</h1>
                <span className="text-cyan-300 text-sm font-medium tracking-wider uppercase drop-shadow-sm">by Grupo Elite Ware</span>
              </div>
              <div className="hidden lg:block h-8 w-px bg-gradient-to-b from-cyan-400/50 to-blue-400/50 mx-4 shadow-lg"></div>
              <span className="text-white/80 text-sm hidden lg:block font-light bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">Experiencias VR Inmobiliarias</span>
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
              {/* Floating holographic text */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {['FUTURO', 'VR', 'ELITE', 'NEX', 'INMOBILIARIO', 'TECH'].map((text, i) => (
                  <div
                    key={`holo-text-${i}`}
                    className="absolute text-4xl font-bold text-cyan-400/8 animate-drift"
                    style={{
                      left: `${5 + Math.random() * 90}%`,
                      top: `${5 + Math.random() * 90}%`,
                      animationDelay: `${i * 2}s`,
                      animationDuration: `${15 + Math.random() * 10}s`,
                      transform: `rotate(${-20 + Math.random() * 40}deg)`
                    }}
                  >
                    {text}
                  </div>
                ))}
              </div>

              {/* Enhanced animated background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-600/8 rounded-full blur-3xl animate-pulse-glow shadow-2xl shadow-cyan-500/30"></div>
                <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/8 to-purple-600/10 rounded-full blur-3xl animate-pulse-glow delay-1000 shadow-2xl shadow-blue-500/25"></div>
                <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-gradient-to-r from-purple-500/6 to-pink-600/8 rounded-full blur-3xl animate-pulse-glow delay-2000 shadow-xl shadow-purple-500/20"></div>
              </div>
              
              <div className="text-center text-white space-y-8 max-w-2xl relative z-10">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-3xl mx-auto flex items-center justify-center mb-10 shadow-2xl shadow-cyan-500/50 transform hover:scale-110 transition-all duration-700 animate-pulse-glow">
                  <span className="text-5xl font-bold text-white drop-shadow-lg">N</span>
                </div>
                <div className="space-y-4">
                  <h2 className="text-6xl font-bold tracking-tight bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse drop-shadow-2xl">
                    Bienvenido a NeX Home
                  </h2>
                  <p className="text-cyan-300 text-2xl font-medium bg-gradient-to-r from-cyan-200 to-blue-300 bg-clip-text text-transparent drop-shadow-lg">by Grupo Elite Ware</p>
                  <div className="w-48 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mx-auto rounded-full animate-pulse-glow shadow-xl shadow-cyan-400/60"></div>
                </div>
                <p className="text-white/80 leading-relaxed text-xl font-light max-w-3xl">
                  La nueva generación de búsqueda inmobiliaria con experiencias VR inmersivas. 
                  Explora propiedades de forma revolucionaria con nuestra tecnología de vanguardia.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-12">
                  <div className="bg-gradient-to-r from-white/8 to-white/12 rounded-3xl p-6 border border-cyan-400/20 backdrop-blur-md shadow-2xl shadow-cyan-400/20 hover:scale-105 transition-all duration-300">
                    <div className="text-cyan-400 text-4xl mb-4 animate-pulse">🥽</div>
                    <h3 className="text-white font-bold text-lg mb-2">VR Inmersivo</h3>
                    <p className="text-white/70 text-sm">Experiencias 360° ultra-realistas</p>
                  </div>
                  <div className="bg-gradient-to-r from-white/8 to-white/12 rounded-3xl p-6 border border-blue-400/20 backdrop-blur-md shadow-2xl shadow-blue-400/20 hover:scale-105 transition-all duration-300">
                    <div className="text-blue-400 text-4xl mb-4 animate-pulse delay-1000">🏠</div>
                    <h3 className="text-white font-bold text-lg mb-2">Modelos 3D</h3>
                    <p className="text-white/70 text-sm">Calidad premium cinematográfica</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-cyan-400/10 via-blue-500/15 to-purple-600/10 rounded-3xl p-8 border border-cyan-400/30 backdrop-blur-md shadow-2xl shadow-cyan-400/30 mt-8 animate-quantum-pulse text-cyan-300">
                  <p className="text-white/90 text-lg font-medium bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">💡 Usa auriculares VR para la experiencia completa e inmersiva</p>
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
