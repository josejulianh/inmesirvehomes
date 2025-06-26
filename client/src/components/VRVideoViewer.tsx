import { useRef, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { toast } from "sonner";
import type { Property } from "../lib/properties-data";

interface VRVideoViewerProps {
  property: Property;
  onClose: () => void;
}

export default function VRVideoViewer({ property, onClose }: VRVideoViewerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVRSupported, setIsVRSupported] = useState(false);
  const [isVRActive, setIsVRActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Check if WebXR is supported
    if ('xr' in navigator) {
      navigator.xr?.isSessionSupported('immersive-vr').then((supported) => {
        setIsVRSupported(supported);
      }).catch(() => {
        setIsVRSupported(false);
      });
    }
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVRToggle = async () => {
    if (!isVRSupported) {
      toast.error("VR no está disponible en este dispositivo");
      return;
    }

    try {
      if (!isVRActive) {
        // Request VR session
        const session = await navigator.xr?.requestSession('immersive-vr');
        if (session) {
          setIsVRActive(true);
          toast.success("Modo VR activado");
          
          session.addEventListener('end', () => {
            setIsVRActive(false);
            toast.info("Sesión VR finalizada");
          });
        }
      }
    } catch (error) {
      console.error('Error toggling VR:', error);
      toast.error("Error al activar VR");
    }
  };

  const handleVideoLoad = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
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

        {/* Video Container */}
        <div className="relative aspect-video bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            onLoadedData={handleVideoLoad}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            controls={false}
            loop
            playsInline
          >
            <source src={property.vrVideo} type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
          </video>

          {/* Video Overlay Controls */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/50 rounded-full p-4 backdrop-blur-sm">
              <Button
                onClick={handlePlayPause}
                size="lg"
                className="rounded-full w-16 h-16 bg-white/20 hover:bg-white/30 text-white border-0"
              >
                {isPlaying ? "⏸️" : "▶️"}
              </Button>
            </div>
          </div>

          {/* VR Badge */}
          <div className="absolute top-4 left-4">
            <Badge className="bg-blue-600 text-white">
              📹 Video VR 360°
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

          {/* Video Controls */}
          <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-white/10">
            <Button
              onClick={handlePlayPause}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isPlaying ? "⏸️ Pausar" : "▶️ Reproducir"}
            </Button>
            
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
              <p>💡 Usa auriculares VR para una experiencia inmersiva</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}