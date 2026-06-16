import { Sun, Moon } from 'lucide-react';
import { useCityStore } from '../store/useCityStore';

export function DayNightToggle() {
  const isNight = useCityStore((state) => state.isNight);
  const toggle = useCityStore((state) => state.toggle);

  return (
    <button
      onClick={toggle}
      className={`fixed top-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ease-out transform hover:scale-110 active:scale-95 ${
        isNight
          ? 'bg-gradient-to-br from-indigo-900/80 to-slate-900/80 border border-indigo-500/30 shadow-lg shadow-indigo-500/20'
          : 'bg-gradient-to-br from-amber-100/90 to-orange-100/90 border border-amber-300/50 shadow-lg shadow-amber-400/30'
      }`}
      aria-label={isNight ? '切换到日间模式' : '切换到夜间模式'}
    >
      <div className="relative w-6 h-6">
        <Sun
          className={`absolute inset-0 transition-all duration-500 ${
            isNight
              ? 'opacity-0 rotate-90 scale-0'
              : 'opacity-100 rotate-0 scale-100 text-amber-500'
          }`}
          size={24}
        />
        <Moon
          className={`absolute inset-0 transition-all duration-500 ${
            isNight
              ? 'opacity-100 rotate-0 scale-100 text-indigo-300'
              : 'opacity-0 -rotate-90 scale-0'
          }`}
          size={24}
        />
      </div>
      <div
        className={`absolute inset-0 rounded-full transition-all duration-700 ${
          isNight
            ? 'bg-indigo-400/10 animate-pulse'
            : 'bg-amber-400/10 animate-pulse'
        }`}
      />
    </button>
  );
}
