import { create } from "zustand";
import type { Property } from "../properties-data";

export type ViewMode = "catalog" | "3d" | "vr";

interface PropertyState {
  selectedProperty: Property | null;
  viewMode: ViewMode;
  
  // Actions
  setSelectedProperty: (property: Property | null) => void;
  setViewMode: (mode: ViewMode) => void;
}

export const useProperty = create<PropertyState>((set) => ({
  selectedProperty: null,
  viewMode: "catalog",
  
  setSelectedProperty: (property) => {
    set({ 
      selectedProperty: property,
      viewMode: property ? "3d" : "catalog"
    });
  },
  
  setViewMode: (mode) => set({ viewMode: mode }),
}));
