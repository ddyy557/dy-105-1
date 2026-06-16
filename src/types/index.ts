export type BuildingUsage = 'commercial' | 'residential' | 'office' | 'public';

export interface BuildingData {
  id: string;
  name: string;
  position: [number, number, number];
  size: [number, number, number];
  usage: BuildingUsage;
  height: number;
  description: string;
  color: string;
  nightColor: string;
  delay: number;
}

export interface DayNightState {
  isNight: boolean;
  toggle: () => void;
  selectedBuilding: BuildingData | null;
  setSelectedBuilding: (building: BuildingData | null) => void;
  hoveredBuildingId: string | null;
  setHoveredBuildingId: (id: string | null) => void;
}

export const USAGE_COLORS: Record<BuildingUsage, { day: string; night: string; label: string }> = {
  commercial: { day: '#E8B86D', night: '#FFD700', label: '商业' },
  residential: { day: '#5B8FB9', night: '#87CEEB', label: '住宅' },
  office: { day: '#B0B0B0', night: '#F0F0F0', label: '办公' },
  public: { day: '#E07A5F', night: '#FF8C42', label: '公共' },
};

export const USAGE_NAMES: Record<BuildingUsage, string> = {
  commercial: '商业建筑',
  residential: '住宅区',
  office: '办公楼',
  public: '公共设施',
};
