import { useState, useEffect } from 'react';
import { MousePointer2, Move, ZoomIn, ZoomOut } from 'lucide-react';
import { useCityStore } from '../store/useCityStore';

export function ControlsHint() {
  const isNight = useCityStore((state) => state.isNight);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const controls = [
    { icon: MousePointer2, label: '拖拽旋转' },
    { icon: Move, label: '右键平移' },
    { icon: ZoomIn, label: '滚轮放大' },
    { icon: ZoomOut, label: '滚轮缩小' },
  ];

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div
        className={`flex items-center gap-4 px-5 py-3 rounded-2xl backdrop-blur-xl border transition-all duration-500 ${
          isNight
            ? 'bg-slate-900/60 border-slate-700/40'
            : 'bg-white/60 border-slate-200/40'
        }`}
      >
        {controls.map((control, index) => (
          <div key={index} className="flex items-center gap-2">
            <control.icon
              size={16}
              className={isNight ? 'text-slate-400' : 'text-slate-500'}
            />
            <span
              className={`text-xs ${
                isNight ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {control.label}
            </span>
            {index < controls.length - 1 && (
              <div
                className={`w-px h-4 ${
                  isNight ? 'bg-slate-700' : 'bg-slate-200'
                }`}
              />
            )}
          </div>
        ))}
        <div
          className={`w-px h-4 ${
            isNight ? 'bg-slate-700' : 'bg-slate-200'
          }`}
        />
        <div className="flex items-center gap-2">
          <span
            className={`text-xs ${
              isNight ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            点击建筑查看详情
          </span>
        </div>
      </div>
    </div>
  );
}
