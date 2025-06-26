import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";

export default function VRControls() {
  const [isVRSupported, setIsVRSupported] = useState(false);
  const [isVRActive, setIsVRActive] = useState(false);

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

  const handleVRToggle = async () => {
    if (!isVRSupported) {
      toast.error("VR no está disponible en este dispositivo", {
        description: "Necesitas un dispositivo compatible con WebXR"
      });
      return;
    }

    try {
      if (!isVRActive) {
        // Request VR session
        const session = await navigator.xr?.requestSession('immersive-vr');
        if (session) {
          setIsVRActive(true);
          toast.success("Modo VR activado", {
            description: "Usa tu visor VR para explorar la propiedad"
          });
          
          session.addEventListener('end', () => {
            setIsVRActive(false);
            toast.info("Sesión VR finalizada");
          });
        }
      } else {
        // End VR session
        setIsVRActive(false);
        toast.info("Modo VR desactivado");
      }
    } catch (error) {
      console.error('Error toggling VR:', error);
      toast.error("Error al activar VR", {
        description: "No se pudo iniciar la sesión de realidad virtual"
      });
    }
  };

  return (
    <Button
      onClick={handleVRToggle}
      variant={isVRActive ? "default" : "outline"}
      size="sm"
      className={`
        ${isVRActive 
          ? "bg-green-600 hover:bg-green-700 text-white" 
          : "bg-white/10 hover:bg-white/20 text-white border-white/30"
        }
        ${!isVRSupported ? "opacity-50 cursor-not-allowed" : ""}
      `}
      disabled={!isVRSupported}
    >
      {isVRActive ? (
        <>
          <span className="mr-2">🥽</span>
          VR Activo
        </>
      ) : (
        <>
          <span className="mr-2">🥽</span>
          {isVRSupported ? "Activar VR" : "VR No Disponible"}
        </>
      )}
    </Button>
  );
}
