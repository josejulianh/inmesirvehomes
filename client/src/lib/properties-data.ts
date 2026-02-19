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
  vrVideo: string; // URL del video VR (MP4, WebM, o GLB)
  vrVideoType: "video" | "model"; // Tipo de contenido VR
  thumbnailImage: string; // URL de la imagen de vista previa
  agent: {
    name: string;
    phone: string;
    email: string;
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
    vrVideo: "/models/apartment1.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=250&fit=crop",
    agent: {
      name: "María González",
      phone: "+34 600 123 456",
      email: "maria@inmovr.com"
    }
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
    vrVideo: "/models/house1.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=250&fit=crop",
    agent: {
      name: "Carlos Martínez",
      phone: "+34 600 234 567",
      email: "carlos@inmovr.com"
    }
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
    vrVideo: "/models/apartment2.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=250&fit=crop",
    agent: {
      name: "Ana López",
      phone: "+34 600 345 678",
      email: "ana@inmovr.com"
    }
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
    vrVideo: "/models/house2.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop",
    agent: {
      name: "Roberto Silva",
      phone: "+34 600 456 789",
      email: "roberto@inmovr.com"
    }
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
    vrVideo: "/models/apartment3.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
    agent: {
      name: "Elena Ruiz",
      phone: "+34 600 567 890",
      email: "elena@inmovr.com"
    }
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
    vrVideo: "/models/house3.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=250&fit=crop",
    agent: {
      name: "David Fernández",
      phone: "+34 600 678 901",
      email: "david@inmovr.com"
    }
  },
  {
    id: "7",
    title: "Loft Industrial Exclusivo",
    location: "Chamberí, Madrid",
    price: 420000,
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    features: ["Techos altos 4m", "Ladrillo visto", "Ventanales", "Domótica", "Terraza privada"],
    description: "Espectacular loft de estilo industrial con techos altos y acabados de diseño en zona prime.",
    vrVideo: "/models/apartment1.glb",
    vrVideoType: "model",
    thumbnailImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=250&fit=crop",
    agent: {
      name: "Laura Sánchez",
      phone: "+34 600 789 012",
      email: "laura@inmovr.com"
    }
  },
];
