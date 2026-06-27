import React, { useState } from 'react';
import { 
  Clock, 
  Calendar, 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudDrizzle, 
  CloudLightning, 
  Snowflake, 
  CloudFog, 
  Umbrella 
} from 'lucide-react';
import type { WeatherData, TemperatureUnit, WeatherConditionCategory } from '../types/weather';

interface ForecastSectionProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export const ForecastSection: React.FC<ForecastSectionProps> = ({ weather, unit }) => {
  const [activeTab, setActiveTab] = useState<'hourly' | 'daily'>('hourly');

  const convertTemp = (celsius: number): number => {
    return unit === 'F' ? Math.round((celsius * 9) / 5 + 32) : celsius;
  };

  const renderMiniIcon = (condition: WeatherConditionCategory) => {
    const iconClass = "w-6 h-6";
    switch (condition) {
      case 'clear':
        return <Sun className={`${iconClass} text-amber-300`} />;
      case 'clouds':
        return <Cloud className={`${iconClass} text-slate-300`} />;
      case 'rain':
        return <CloudRain className={`${iconClass} text-cyan-300`} />;
      case 'drizzle':
        return <CloudDrizzle className={`${iconClass} text-sky-200`} />;
      case 'thunderstorm':
        return <CloudLightning className={`${iconClass} text-yellow-300`} />;
      case 'snow':
        return <Snowflake className={`${iconClass} text-blue-100`} />;
      case 'mist':
      case 'fog':
        return <CloudFog className={`${iconClass} text-emerald-200`} />;
      default:
        return <Sun className={`${iconClass} text-amber-300`} />;
    }
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 shadow-lg mb-8">
      {/* Tab Header Selector */}
      <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('hourly')}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold transition-all duration-300 ${
              activeTab === 'hourly'
                ? 'glass-pill-active text-white shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>24-Hour Forecast</span>
          </button>

          <button
            onClick={() => setActiveTab('daily')}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold transition-all duration-300 ${
              activeTab === 'daily'
                ? 'glass-pill-active text-white shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>5-Day Forecast</span>
          </button>
        </div>
      </div>

      {/* Hourly Tab Content */}
      {activeTab === 'hourly' && (
        <div className="overflow-x-auto pb-2">
          <div className="flex items-center gap-3 min-w-max">
            {weather.hourly.map((item, idx) => (
              <div
                key={idx}
                className="glass-card px-4 py-4 rounded-2xl flex flex-col items-center justify-between gap-3 w-24 text-center hover:scale-105 transition-all duration-300"
              >
                <span className="text-xs font-semibold text-white/70">{item.time}</span>
                <div className="p-1">
                  {renderMiniIcon(item.condition)}
                </div>
                <span className="text-lg font-bold text-white">{convertTemp(item.temp)}°</span>
                
                {item.pop > 0 ? (
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-cyan-300">
                    <Umbrella className="w-3 h-3" />
                    <span>{item.pop}%</span>
                  </div>
                ) : (
                  <span className="text-[11px] text-white/40">-</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Tab Content */}
      {activeTab === 'daily' && (
        <div className="flex flex-col gap-3">
          {weather.daily.map((item, idx) => (
            <div
              key={idx}
              className="glass-card px-5 py-3.5 rounded-2xl flex items-center justify-between gap-4 hover:bg-white/20 transition-all duration-300"
            >
              <div className="w-28 flex flex-col sm:flex-row sm:items-baseline gap-1">
                <span className="font-bold text-white text-base">{item.day}</span>
                <span className="text-xs text-white/60">{item.date}</span>
              </div>

              <div className="flex items-center gap-3 flex-1">
                {renderMiniIcon(item.condition)}
                <span className="text-sm font-medium text-white/90 hidden md:inline">{item.description}</span>
              </div>

              <div className="flex items-center gap-4 text-sm font-bold">
                <span className="text-white">{convertTemp(item.tempMax)}°</span>
                <div className="w-20 bg-white/15 rounded-full h-1.5 overflow-hidden hidden sm:block">
                  <div className="bg-gradient-to-r from-sky-400 to-amber-400 h-full rounded-full w-3/4 mx-auto" />
                </div>
                <span className="text-white/60">{convertTemp(item.tempMin)}°</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
