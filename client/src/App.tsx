import { useState, useMemo } from "react";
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
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const { selectedProperty, setSelectedProperty } = useProperty();
  const { toggleMute, isMuted } = useAudio();
  const [showAssistant, setShowAssistant] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);

  const particles = useMemo(() => 
    Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 20 + Math.random() * 15,
      size: 1 + Math.random() * 2
    })), []
  );

  const floatingOrbs = useMemo(() => 
    Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      left: 10 + Math.random() * 80,
      top: 10 + Math.random() * 80,
      size: 150 + Math.random() * 200,
      delay: Math.random() * 5
    })), []
  );

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-gray-950 to-zinc-950 relative overflow-hidden">
        
        {/* Elegant Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-slate-900/20 to-transparent"></div>
          
          {/* Floating orbs with smooth movement */}
          {floatingOrbs.map((orb) => (
            <div
              key={orb.id}
              className="absolute rounded-full blur-3xl animate-drift opacity-30"
              style={{
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                left: `${orb.left}%`,
                top: `${orb.top}%`,
                background: `radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(30, 58, 138, 0.08) 50%, transparent 70%)`,
                animationDelay: `${orb.delay}s`,
                animationDuration: '25s'
              }}
            />
          ))}
          
          {/* Elegant particles */}
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute bg-blue-400/40 rounded-full animate-float"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`
              }}
            />
          ))}
          
          {/* Geometric grid */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.3) 1px, transparent 1px), 
                               linear-gradient(90deg, rgba(148, 163, 184, 0.3) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
              animation: 'grid-move 40s linear infinite'
            }}
          />
          
          {/* Subtle scan line */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/5 to-transparent h-1 animate-scan"></div>
          </div>
        </div>
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 transform hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-2xl tracking-tight">NeX Home</h1>
                <span className="text-blue-400/80 text-xs font-medium tracking-widest uppercase">Grupo Elite Ware</span>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setShowCatalog(false)}
                className={`text-sm font-medium transition-all duration-300 ${!showCatalog ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Inicio
              </button>
              <button 
                onClick={() => setShowCatalog(true)}
                className={`text-sm font-medium transition-all duration-300 ${showCatalog ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Propiedades
              </button>
              <button 
                onClick={() => setShowAssistant(true)}
                className="text-sm font-medium text-slate-400 hover:text-white transition-all duration-300"
              >
                Asistente
              </button>
            </nav>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleMute}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all duration-300 text-sm border border-white/10 hover:border-white/20 backdrop-blur-sm flex items-center justify-center"
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
              <div className="hidden lg:flex items-center space-x-2 bg-green-500/10 rounded-xl px-4 py-2 border border-green-500/20">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs font-medium">VR Ready</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="h-full pt-20 overflow-hidden">
          
          {/* Landing Page - Hero Section */}
          {!selectedProperty && !showCatalog && (
            <div className="h-full overflow-y-auto">
              <div className="min-h-full flex flex-col">
                
                {/* Hero Section */}
                <section className="flex-1 flex items-center justify-center px-6 py-12">
                  <div className="max-w-6xl mx-auto w-full">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      
                      {/* Left Content */}
                      <div className="space-y-8 text-center lg:text-left">
                        <div className="space-y-4">
                          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2">
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                            <span className="text-blue-400 text-sm font-medium">Experiencia Inmersiva VR</span>
                          </div>
                          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            El futuro de la
                            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                              búsqueda inmobiliaria
                            </span>
                          </h1>
                          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Explora propiedades exclusivas con tecnología VR de última generación. 
                            Recorre cada espacio como si estuvieras ahí.
                          </p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                          <button
                            onClick={() => setShowCatalog(true)}
                            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 flex items-center justify-center space-x-2"
                          >
                            <span>Ver Propiedades</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </button>
                          <button
                            onClick={() => setShowAssistant(true)}
                            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all duration-300 border border-white/10 hover:border-white/20 flex items-center justify-center space-x-2"
                          >
                            <span>Hablar con Elena</span>
                            <span className="text-xl">💬</span>
                          </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                          <div className="text-center lg:text-left">
                            <div className="text-3xl font-bold text-white">50+</div>
                            <div className="text-slate-500 text-sm">Propiedades VR</div>
                          </div>
                          <div className="text-center lg:text-left">
                            <div className="text-3xl font-bold text-white">360°</div>
                            <div className="text-slate-500 text-sm">Experiencia Total</div>
                          </div>
                          <div className="text-center lg:text-left">
                            <div className="text-3xl font-bold text-white">4K</div>
                            <div className="text-slate-500 text-sm">Alta Definición</div>
                          </div>
                        </div>
                      </div>

                      {/* Right Content - Feature Cards */}
                      <div className="hidden lg:block relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
                        <div className="relative grid gap-4">
                          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-500 hover:scale-[1.02] group">
                            <div className="flex items-start space-x-4">
                              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <span className="text-2xl">🥽</span>
                              </div>
                              <div className="flex-1">
                                <h3 className="text-white font-semibold text-lg mb-1">Realidad Virtual Inmersiva</h3>
                                <p className="text-slate-400 text-sm">Recorre cada habitación con visión 360° completa. Compatible con Meta Quest y navegadores WebXR.</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-500 hover:scale-[1.02] group">
                            <div className="flex items-start space-x-4">
                              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <span className="text-2xl">🏠</span>
                              </div>
                              <div className="flex-1">
                                <h3 className="text-white font-semibold text-lg mb-1">Modelos 3D Interactivos</h3>
                                <p className="text-slate-400 text-sm">Explora modelos GLB de alta calidad con control total de cámara y perspectiva.</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 hover:scale-[1.02] group">
                            <div className="flex items-start space-x-4">
                              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <span className="text-2xl">✨</span>
                              </div>
                              <div className="flex-1">
                                <h3 className="text-white font-semibold text-lg mb-1">Asistente Virtual Elena</h3>
                                <p className="text-slate-400 text-sm">Tu guía personal para encontrar la propiedad perfecta con recomendaciones inteligentes.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Features Section - Mobile */}
                <section className="lg:hidden px-6 py-8 space-y-4">
                  <h2 className="text-xl font-bold text-white text-center mb-6">Características</h2>
                  <div className="grid gap-4">
                    <div className="bg-slate-900/40 backdrop-blur border border-white/10 rounded-xl p-5 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-xl">🥽</span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">VR Inmersivo</h3>
                        <p className="text-slate-400 text-sm">Experiencias 360° realistas</p>
                      </div>
                    </div>
                    <div className="bg-slate-900/40 backdrop-blur border border-white/10 rounded-xl p-5 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-xl">🏠</span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Modelos 3D</h3>
                        <p className="text-slate-400 text-sm">Calidad premium interactiva</p>
                      </div>
                    </div>
                    <div className="bg-slate-900/40 backdrop-blur border border-white/10 rounded-xl p-5 flex items-center space-x-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-xl">✨</span>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">Asistente Elena</h3>
                        <p className="text-slate-400 text-sm">Tu guía personal VR</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Brands/Trust Section */}
                <section className="px-6 py-8 border-t border-white/5">
                  <div className="max-w-4xl mx-auto text-center">
                    <p className="text-slate-500 text-sm mb-6 uppercase tracking-widest">Tecnología de Vanguardia</p>
                    <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
                      <div className="flex items-center space-x-2 text-slate-400">
                        <span className="text-2xl">🎮</span>
                        <span className="font-medium">WebXR</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-400">
                        <span className="text-2xl">🥽</span>
                        <span className="font-medium">Meta Quest</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-400">
                        <span className="text-2xl">📱</span>
                        <span className="font-medium">Multiplataforma</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-400">
                        <span className="text-2xl">🔒</span>
                        <span className="font-medium">Seguro</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footer */}
                <footer className="px-6 py-6 border-t border-white/5 bg-black/20">
                  <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">N</span>
                      </div>
                      <span className="text-slate-400 text-sm">NeX Home by Grupo Elite Ware</span>
                    </div>
                    <p className="text-slate-500 text-sm">© 2025 Todos los derechos reservados</p>
                  </div>
                </footer>
              </div>
            </div>
          )}

          {/* Property Catalog View */}
          {!selectedProperty && showCatalog && (
            <div className="h-full flex">
              <div className="w-full lg:w-[420px] bg-black/30 backdrop-blur-xl border-r border-white/10 overflow-y-auto">
                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setShowCatalog(false)}
                    className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Volver</span>
                  </button>
                  <h2 className="text-white font-semibold">Catálogo de Propiedades</h2>
                </div>
                <PropertyCatalog />
              </div>

              {/* Welcome message for desktop */}
              <div className="hidden lg:flex flex-1 items-center justify-center">
                <div className="text-center space-y-6 max-w-md">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl mx-auto flex items-center justify-center">
                    <span className="text-4xl">🏠</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">Selecciona una propiedad</h2>
                  <p className="text-slate-400">
                    Elige una propiedad del catálogo para iniciar tu experiencia VR inmersiva
                  </p>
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
