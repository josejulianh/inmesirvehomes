import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { Property } from "../lib/properties-data";

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Card className="bg-white/5 hover:bg-white/10 border-white/10 hover:border-cyan-400/30 transition-all duration-500 cursor-pointer backdrop-blur-lg rounded-2xl overflow-hidden group shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10">
        <CardContent className="p-4" onClick={onClick}>
          {/* Property Image */}
          <div className="w-full h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mb-3 overflow-hidden relative">
            <img 
              src={property.thumbnailImage} 
              alt={property.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                const fallback = img.nextElementSibling as HTMLElement;
                img.style.display = 'none';
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 items-center justify-center hidden">
              <span className="text-white text-2xl">
                {property.type === 'apartment' ? '🏢' : '🏠'}
              </span>
            </div>
            {/* VR Badge */}
            <div className="absolute top-2 right-2">
              <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                VR 360°
              </span>
            </div>
          </div>
          
          {/* Property Info */}
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="text-white font-semibold text-sm leading-tight">
                {property.title}
              </h3>
              <Badge 
                variant="secondary" 
                className="ml-2 bg-blue-500/20 text-blue-300 border-blue-400/30"
              >
                {property.type === 'apartment' ? 'Apt' : 'Casa'}
              </Badge>
            </div>
            
            <p className="text-white/60 text-xs">📍 {property.location}</p>
            
            <div className="flex items-center justify-between">
              <span className="text-green-400 font-bold text-lg">
                {formatPrice(property.price)}
              </span>
              <div className="flex items-center text-white/50 text-xs space-x-3">
                <span>🛏️ {property.bedrooms}</span>
                <span>🚿 {property.bathrooms}</span>
                <span>📐 {property.area}m²</span>
              </div>
            </div>
            
            {/* Features */}
            <div className="flex flex-wrap gap-1 mt-2">
              {property.features.slice(0, 3).map((feature, index) => (
                <Badge 
                  key={index}
                  variant="outline" 
                  className="text-xs bg-white/5 text-white/70 border-white/20"
                >
                  {feature}
                </Badge>
              ))}
              {property.features.length > 3 && (
                <Badge 
                  variant="outline" 
                  className="text-xs bg-white/5 text-white/70 border-white/20"
                >
                  +{property.features.length - 3}
                </Badge>
              )}
            </div>
          </div>
          
          <Button 
            className="w-full mt-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white border-0"
            size="sm"
          >
            📹 Ver Video VR
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
