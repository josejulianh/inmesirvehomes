export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: "apartment" | "house";
  bedrooms: number;
  bathrooms: number;
  area: number; // square meters
  features: string[];
  description: string;
  coordinates: {
    x: number;
    y: number;
    z: number;
  };
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Apartamento Moderno Centro",
    location: "Madrid Centro, Madrid",
    price: 350000,
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    features: ["Balcón", "Cocina equipada", "Aire acondicionado", "Parking", "Ascensor"],
    description: "Precioso apartamento en el corazón de Madrid con todas las comodidades.",
    coordinates: { x: 0, y: 0, z: 0 }
  },
  {
    id: "2", 
    title: "Casa Familiar con Jardín",
    location: "Las Rozas, Madrid",
    price: 525000,
    type: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 160,
    features: ["Jardín privado", "Garaje", "Terraza", "Chimenea", "Piscina"],
    description: "Amplia casa familiar con jardín privado y piscina en zona residencial.",
    coordinates: { x: 5, y: 0, z: 0 }
  },
  {
    id: "3",
    title: "Ático con Terraza Panorámica", 
    location: "Salamanca, Madrid",
    price: 750000,
    type: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    features: ["Terraza 40m²", "Vistas panorámicas", "Reforma integral", "Parking doble"],
    description: "Exclusivo ático con terraza panorámica y vistas espectaculares de la ciudad.",
    coordinates: { x: -3, y: 2, z: 2 }
  },
  {
    id: "4",
    title: "Casa de Campo Moderna",
    location: "Pozuelo de Alarcón, Madrid", 
    price: 680000,
    type: "house",
    bedrooms: 5,
    bathrooms: 4,
    area: 220,
    features: ["Parcela 500m²", "Piscina", "Barbacoa", "Bodega", "Gym privado"],
    description: "Moderna casa de campo con amplios espacios y zonas de ocio.",
    coordinates: { x: 3, y: 0, z: -4 }
  },
  {
    id: "5",
    title: "Estudio Céntrico Renovado",
    location: "Malasaña, Madrid",
    price: 185000,
    type: "apartment", 
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    features: ["Recién renovado", "Luminoso", "Cocina americana", "Internet fibra"],
    description: "Acogedor estudio completamente renovado en el vibrante barrio de Malasaña.",
    coordinates: { x: -2, y: 0, z: 3 }
  },
  {
    id: "6",
    title: "Chalet Unifamiliar Premium",
    location: "Majadahonda, Madrid",
    price: 890000,
    type: "house",
    bedrooms: 6,
    bathrooms: 5,
    area: 300,
    features: ["Parcela 800m²", "Piscina climatizada", "Spa", "Gimnasio", "Wine cellar"],
    description: "Lujoso chalet unifamiliar con todas las comodidades y acabados premium.",
    coordinates: { x: 6, y: 0, z: -2 }
  }
];
