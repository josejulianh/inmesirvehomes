import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VirtualAssistantProps {
  isVisible: boolean;
  onClose: () => void;
}

const welcomeMessages = [
  "¡Bienvenido a NeX Home! Soy Elena, tu asistente virtual especializada en experiencias inmobiliarias.",
  "Estoy aquí para guiarte a través de nuestras propiedades exclusivas con tecnología VR de última generación.",
  "Nuestro catálogo incluye apartamentos y casas de lujo con tours virtuales inmersivos en 360°.",
  "¿Te gustaría que te ayude a encontrar la propiedad perfecta o prefieres explorar por tu cuenta?",
  "Puedes usar auriculares VR para una experiencia completamente inmersiva. ¡Comencemos!"
];

const assistantFeatures = [
  {
    icon: "🏡",
    title: "Exploración VR",
    description: "Tours virtuales inmersivos en 360°"
  },
  {
    icon: "🔍",
    title: "Búsqueda Inteligente",
    description: "Filtros avanzados por ubicación y características"
  },
  {
    icon: "📊",
    title: "Análisis Detallado",
    description: "Información completa de cada propiedad"
  },
  {
    icon: "💬",
    title: "Asistencia Personal",
    description: "Soporte especializado 24/7"
  }
];

export default function VirtualAssistant({ isVisible, onClose }: VirtualAssistantProps) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const messageTimer = setTimeout(() => {
      if (currentMessage < welcomeMessages.length - 1) {
        setIsTyping(true);
        setTimeout(() => {
          setCurrentMessage(prev => prev + 1);
          setIsTyping(false);
        }, 1000);
      } else {
        setTimeout(() => {
          setShowFeatures(true);
          setTimeout(() => setShowQuickActions(true), 1000);
        }, 2000);
      }
    }, 3000);

    return () => clearTimeout(messageTimer);
  }, [currentMessage, isVisible]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-gradient-to-br from-slate-900/95 to-gray-900/95 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl max-w-2xl w-full mx-4 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-gray-800/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Virtual Assistant Avatar */}
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <motion.span
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-2xl"
                    >
                      👩‍💼
                    </motion.span>
                  </div>
                  {/* Pulse effect */}
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-blue-400/30 rounded-full"
                  />
                </motion.div>
                
                <div>
                  <h3 className="text-xl font-bold text-white">Elena</h3>
                  <p className="text-slate-400 text-sm">Asistente Virtual NeX Home</p>
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex items-center space-x-1 mt-1"
                  >
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-green-400 text-xs font-medium">En línea</span>
                  </motion.div>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="w-8 h-8 bg-slate-700/50 hover:bg-slate-600/50 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Message Content */}
          <div className="p-6 space-y-6">
            {/* Chat Messages */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMessage}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30"
                >
                  <p className="text-white text-lg leading-relaxed">
                    {welcomeMessages[currentMessage]}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-2 px-4"
                >
                  <span className="text-slate-400 text-sm">Elena está escribiendo</span>
                  <div className="flex space-x-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ 
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2
                        }}
                        className="w-1 h-1 bg-blue-400 rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Features Section */}
            <AnimatePresence>
              {showFeatures && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="text-white font-semibold text-lg text-center">
                    ¿Qué puedo hacer por ti?
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {assistantFeatures.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl p-4 border border-slate-600/30 hover:border-blue-500/30 transition-all duration-300 cursor-pointer"
                      >
                        <div className="text-2xl mb-2">{feature.icon}</div>
                        <h5 className="text-white font-medium text-sm mb-1">
                          {feature.title}
                        </h5>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          {feature.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Actions */}
            <AnimatePresence>
              {showQuickActions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <h4 className="text-white font-semibold text-center">Acciones Rápidas</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-300 hover:text-white rounded-xl p-3 text-sm font-medium transition-all duration-300"
                    >
                      📍 Ver Ubicaciones
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 hover:text-white rounded-xl p-3 text-sm font-medium transition-all duration-300"
                    >
                      💰 Ver Precios
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-orange-600/20 hover:bg-orange-600/30 border border-orange-500/30 text-orange-300 hover:text-white rounded-xl p-3 text-sm font-medium transition-all duration-300"
                    >
                      🏡 Solo Casas
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 hover:text-white rounded-xl p-3 text-sm font-medium transition-all duration-300"
                    >
                      🏢 Solo Apartamentos
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            {showFeatures && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="flex space-x-3 pt-6"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 shadow-lg"
                >
                  Explorar Propiedades
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white font-medium py-3 px-6 rounded-xl transition-all duration-300"
                >
                  Más Tarde
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}