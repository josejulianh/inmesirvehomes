import { useState } from "react";
import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";
import { useProperty } from "../lib/stores/useProperty";
import { properties } from "../lib/properties-data";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export default function PropertyCatalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  
  const { setSelectedProperty } = useProperty();

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPrice = priceFilter === "all" || 
                        (priceFilter === "low" && property.price < 200000) ||
                        (priceFilter === "medium" && property.price >= 200000 && property.price < 400000) ||
                        (priceFilter === "high" && property.price >= 400000);
    
    const matchesType = typeFilter === "all" || property.type === typeFilter;
    
    return matchesSearch && matchesPrice && matchesType;
  });

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-white text-2xl font-bold mb-2 tracking-tight">Propiedades Premium</h2>
        <p className="text-white/60 text-sm font-light">Experiencias VR de vanguardia</p>
        
        {/* Search */}
        <Input
          placeholder="Buscar propiedades..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mb-4 bg-white/5 border-white/10 text-white placeholder:text-white/50 rounded-xl backdrop-blur-sm focus:bg-white/10 transition-all duration-300"
        />
        
        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="flex-1 bg-white/5 border-white/10 text-white rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-white/20">
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="apartment">Apartamentos</SelectItem>
              <SelectItem value="house">Casas</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="flex-1 bg-white/5 border-white/10 text-white rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <SelectValue placeholder="Precio" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-white/20">
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="low">&lt; €200K</SelectItem>
              <SelectItem value="medium">€200K - €400K</SelectItem>
              <SelectItem value="high">&gt; €400K</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Properties List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {filteredProperties.length === 0 ? (
          <Card className="bg-white/10 border-white/20">
            <CardContent className="p-4 text-center">
              <p className="text-white/70">No se encontraron propiedades con los filtros seleccionados</p>
            </CardContent>
          </Card>
        ) : (
          filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PropertyCard
                property={property}
                onClick={() => setSelectedProperty(property)}
              />
            </motion.div>
          ))
        )}
      </div>
      
      {/* Stats */}
      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-white/60 text-sm text-center">
          {filteredProperties.length} de {properties.length} propiedades
        </p>
      </div>
    </div>
  );
}
