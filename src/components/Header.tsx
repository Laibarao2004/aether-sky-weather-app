import React from 'react';
import { CloudSun, Navigation } from 'lucide-react';
import type { TemperatureUnit } from '../types/weather';

interface HeaderProps {
  unit: TemperatureUnit;
  onToggleUnit: (unit: TemperatureUnit) => void;
  onUseLocation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ unit, onToggleUnit, onUseLocation }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-2 mb-2">
      {/* Brand logo & title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center text-amber-300 shadow-lg shadow-amber-500/10">
          <CloudSun className="w-6 h-6 animate-pulse-slow" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Aether<span className="text-amber-400 font-extrabold">Sky</span>
          </h1>
          <p className="text-xs text-white/70 font-medium">Glassmorphism Weather Experience</p>
        </div>
      </div>

      {/* Quick Action Controls */}
      <div className="flex items-center gap-3">
        {/* Geolocation Button */}
        <button
          onClick={onUseLocation}
          title="Use current location"
          className="glass-card px-3 py-2 rounded-xl text-xs font-semibold text-white/90 hover:text-white flex items-center gap-2 transition-all active:scale-95"
        >
          <Navigation className="w-3.5 h-3.5 text-sky-300" />
          <span className="hidden xs:inline">My Location</span>
        </button>

        {/* Current Date Badge */}
        <div className="glass-pill px-3 py-1.5 rounded-xl text-xs font-medium text-white/80 hidden sm:block">
          {currentDate}
        </div>

        {/* Temperature Unit Switcher */}
        <div className="glass-panel p-1 rounded-xl flex items-center gap-1">
          <button
            onClick={() => onToggleUnit('C')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              unit === 'C' ? 'glass-pill-active text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            °C
          </button>
          <button
            onClick={() => onToggleUnit('F')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              unit === 'F' ? 'glass-pill-active text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            °F
          </button>
        </div>
      </div>
    </header>
  );
};
