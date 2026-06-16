import { useEffect, useState } from 'react';
import { X, Building2, Ruler, Tag, FileText } from 'lucide-react';
import { useCityStore } from '../store/useCityStore';
import { USAGE_NAMES, USAGE_COLORS } from '../types';

export function InfoPopup() {
  const selectedBuilding = useCityStore((state) => state.selectedBuilding);
  const setSelectedBuilding = useCityStore((state) => state.setSelectedBuilding);
  const isNight = useCityStore((state) => state.isNight);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (selectedBuilding) {
      requestAnimationFrame(() => setIsVisible(true));
    } else {
      setIsVisible(false);
    }
  }, [selectedBuilding]);

  if (!selectedBuilding) return null;

  const usageInfo = USAGE_COLORS[selectedBuilding.usage];

  return (
    <div
      className={`fixed top-24 right-6 z-50 transition-all duration-500 ease-out transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div
        className={`w-80 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all duration-500 ${
          isNight
            ? 'bg-slate-900/80 border-slate-700/50'
            : 'bg-white/80 border-slate-200/50'
        }`}
      >
        <div className="relative p-6">
          <button
            onClick={() => setSelectedBuilding(null)}
            className={`absolute top-4 right-4 p-1.5 rounded-full transition-all duration-200 ${
              isNight
                ? 'hover:bg-slate-700/50 text-slate-400 hover:text-white'
                : 'hover:bg-slate-100 text-slate-400 hover:text-slate-700'
            }`}
          >
            <X size={18} />
          </button>

          <div className="flex items-start gap-4 mb-6">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: `${usageInfo.night}20`,
                boxShadow: `0 0 30px ${usageInfo.night}40`,
              }}
            >
              <Building2 size={28} style={{ color: usageInfo.night }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={`text-xl font-bold mb-1 truncate ${
                  isNight ? 'text-white' : 'text-slate-800'
                }`}
              >
                {selectedBuilding.name}
              </h3>
              <div
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: `${usageInfo.night}20`,
                  color: usageInfo.night,
                }}
              >
                <Tag size={10} className="mr-1" />
                {USAGE_NAMES[selectedBuilding.usage]}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isNight ? 'bg-slate-800/50' : 'bg-slate-100'
                }`}
              >
                <Ruler
                  size={18}
                  className={isNight ? 'text-slate-400' : 'text-slate-500'}
                />
              </div>
              <div>
                <p
                  className={`text-xs ${
                    isNight ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  建筑高度
                </p>
                <p
                  className={`text-lg font-semibold ${
                    isNight ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  {selectedBuilding.height} <span className="text-sm font-normal">米</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isNight ? 'bg-slate-800/50' : 'bg-slate-100'
                }`}
              >
                <FileText
                  size={18}
                  className={isNight ? 'text-slate-400' : 'text-slate-500'}
                />
              </div>
              <div>
                <p
                  className={`text-xs mb-1 ${
                    isNight ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  建筑描述
                </p>
                <p
                  className={`text-sm leading-relaxed ${
                    isNight ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {selectedBuilding.description}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`absolute -left-2 top-8 w-4 h-4 rotate-45 ${
              isNight ? 'bg-slate-900/80 border-l border-b border-slate-700/50' : 'bg-white/80 border-l border-b border-slate-200/50'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
