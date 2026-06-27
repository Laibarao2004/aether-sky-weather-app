import React from 'react';
import { Droplets, Wind, Sun, Compass, Gauge, Eye } from 'lucide-react';
import type { WeatherData } from '../types/weather';

interface WeatherDetailsGridProps {
  weather: WeatherData;
}

export const WeatherDetailsGrid: React.FC<WeatherDetailsGridProps> = ({ weather }) => {
  const getUVStatus = (uv: number) => {
    if (uv <= 2) return { text: 'Low', color: 'text-emerald-300' };
    if (uv <= 5) return { text: 'Moderate', color: 'text-amber-300' };
    if (uv <= 7) return { text: 'High', color: 'text-orange-300' };
    return { text: 'Very High', color: 'text-rose-400' };
  };

  const uvStatus = getUVStatus(weather.uvIndex);

  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      {/* Humidity Card */}
      <div className="glass-card p-5 rounded-3xl flex flex-col justify-between gap-3 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">Humidity</span>
          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
            <Droplets className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="text-3xl font-extrabold text-white">{weather.humidity}%</div>
          <p className="text-xs text-white/60 mt-1">
            {weather.humidity > 60 ? 'Humid conditions' : 'Comfortable air'}
          </p>
        </div>
        {/* Progress gauge bar */}
        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden mt-1">
          <div 
            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-1000"
            style={{ width: `${weather.humidity}%` }}
          />
        </div>
      </div>

      {/* Wind Speed Card */}
      <div className="glass-card p-5 rounded-3xl flex flex-col justify-between gap-3 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">Wind Speed</span>
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-300">
            <Wind className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="text-3xl font-extrabold text-white flex items-baseline gap-1">
            {weather.windSpeed} <span className="text-sm font-medium text-white/70">km/h</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-sky-200 mt-1 font-medium">
            <Compass className="w-3.5 h-3.5" />
            <span>Direction: {weather.windDirection}</span>
          </div>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden mt-1">
          <div 
            className="bg-gradient-to-r from-sky-400 to-indigo-500 h-full rounded-full transition-all duration-1000"
            style={{ width: `${Math.min(100, (weather.windSpeed / 50) * 100)}%` }}
          />
        </div>
      </div>

      {/* UV Index Card */}
      <div className="glass-card p-5 rounded-3xl flex flex-col justify-between gap-3 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">UV Index</span>
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300">
            <Sun className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="text-3xl font-extrabold text-white flex items-baseline gap-2">
            {weather.uvIndex} <span className={`text-sm font-bold ${uvStatus.color}`}>{uvStatus.text}</span>
          </div>
          <p className="text-xs text-white/60 mt-1">
            {weather.uvIndex > 5 ? 'Sun protection advised' : 'Minimal risk'}
          </p>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden mt-1">
          <div 
            className="bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 h-full rounded-full transition-all duration-1000"
            style={{ width: `${(weather.uvIndex / 11) * 100}%` }}
          />
        </div>
      </div>

      {/* Pressure & Visibility Card */}
      <div className="glass-card p-5 rounded-3xl flex flex-col justify-between gap-3 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/70">Air & Vis</span>
          <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
            <Gauge className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white flex items-baseline gap-1">
            {weather.pressure} <span className="text-xs font-medium text-white/70">hPa</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-indigo-200 mt-1.5 font-medium">
            <Eye className="w-3.5 h-3.5 text-indigo-300" />
            <span>Visibility: {weather.visibility} km</span>
          </div>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden mt-1">
          <div 
            className="bg-gradient-to-r from-indigo-400 to-purple-500 h-full rounded-full transition-all duration-1000"
            style={{ width: `${Math.min(100, ((weather.pressure - 980) / 40) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
