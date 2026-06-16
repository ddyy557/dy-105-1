import { create } from 'zustand';
import { BuildingData, DayNightState } from '../types';

export const useCityStore = create<DayNightState>((set) => ({
  isNight: false,
  selectedBuilding: null,
  hoveredBuildingId: null,

  toggle: () => set((state) => ({ isNight: !state.isNight })),

  setSelectedBuilding: (building: BuildingData | null) =>
    set({ selectedBuilding: building }),

  setHoveredBuildingId: (id: string | null) =>
    set({ hoveredBuildingId: id }),
}));
