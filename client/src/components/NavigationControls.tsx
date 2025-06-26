import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useProperty } from "../lib/stores/useProperty";

export default function NavigationControls() {
  const { selectedProperty, setSelectedProperty } = useProperty();

  if (!selectedProperty) return null;

  return (
    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
      {/* Back button */}
      <Button
        onClick={() => setSelectedProperty(null)}
        variant="outline"
        className="bg-black/40 hover:bg-black/60 text-white border-white/30 backdrop-blur-sm"
      >
        ← Volver al Catálogo
      </Button>

      {/* Property info card */}
      <Card className="bg-black/40 border-white/30 backdrop-blur-sm max-w-md">
        <CardContent className="p-3">
          <div className="text-white">
            <h3 className="font-semibold text-sm mb-1">{selectedProperty.title}</h3>
            <p className="text-white/70 text-xs mb-2">📍 {selectedProperty.location}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-green-400 font-semibold">
                {new Intl.NumberFormat('es-ES', {
                  style: 'currency',
                  currency: 'EUR',
                  minimumFractionDigits: 0,
                }).format(selectedProperty.price)}
              </span>
              <div className="flex space-x-3 text-white/60">
                <span>🛏️ {selectedProperty.bedrooms}</span>
                <span>🚿 {selectedProperty.bathrooms}</span>
                <span>📐 {selectedProperty.area}m²</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Controls info */}
      <div className="hidden md:block">
        <Card className="bg-black/40 border-white/30 backdrop-blur-sm">
          <CardContent className="p-3">
            <div className="text-white/70 text-xs space-y-1">
              <p>🖱️ Clic y arrastra para rotar</p>
              <p>🔍 Rueda del mouse para zoom</p>
              <p>📱 Touch para navegar en móvil</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
