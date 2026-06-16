import { MapPin } from 'lucide-react';
import { useCityStore } from '../store/useCityStore';

export function Header() {
  const isNight = useCityStore((state) => state.isNight);

  return (
    <div className="fixed top-6 left-6 z-50">
      <div
        className={`flex items-center gap-3 px-5 py-3 rounded-2xl backdrop-blur-xl border transition-all duration-500 ${
          isNight
            ? 'bg-slate-900/60 border-slate-700/40'
            : 'bg-white/60 border-slate-200/40'
        }`}
      >
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            isNight
              ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
              : 'bg-gradient-to-br from-cyan-100 to-blue-100'
          }`}
        >
          <MapPin
            size={20}
            className={isNight ? 'text-cyan-400' : 'text-cyan-600'}
          />
        </div>
        <div>
          <h1
            className={`text-lg font-bold leading-tight ${
              isNight ? 'text-white' : 'text-slate-800'
            }`}
          >
            城市天际线浏览器
          </h1>
          <p
            className={`text-xs ${
              isNight ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            三维城市微缩模型
          </p>
        </div>
      </div>
    </div>
  );
}
