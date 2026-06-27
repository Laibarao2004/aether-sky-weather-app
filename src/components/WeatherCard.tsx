import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudDrizzle, 
  CloudLightning, 
  Snowflake, 
  CloudFog, 
  MapPin, 
  ArrowUp, 
  ArrowDown, 
  Sunrise, 
  Sunset 
} from 'lucide-react';
import type { WeatherData, TemperatureUnit, WeatherConditionCategory } from '../types/weather';
import { getThemeForCondition } from '../utils/gradientMapper';

interface WeatherCardProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, unit }) => {
  const theme = getThemeForCondition(weather.condition);

  const convertTemp = (celsius: number): number => {
    return unit === 'F' ? Math.round((celsius * 9) / 5 + 32) : celsius;
  };

  const renderWeatherIcon = (condition: WeatherConditionCategory) => {
    const iconClass = "w-24 h-24 sm:w-28 sm:h-28 drop-shadow-2xl animate-float";
    switch (condition) {
      case 'clear':
        return <Sun className={`${iconClass} text-amber-300 animate-spin-slow`} />;
      case 'clouds':
        return <Cloud className={`${iconClass} text-slate-200`} />;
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
    <div className="w-full glass-panel rounded-3xl p-6 sm:p-8 shadow-glass-glow relative overflow-hidden group">
      {/* Dynamic ambient backlight inner reflection */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none group-hover:bg-white/15 transition-all duration-700"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Left column: City & Temperature */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 text-white/90 mb-1">
            <MapPin className={`w-5 h-5 ${theme.accentColor}`} />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{weather.city}</h2>
            <span className="text-sm font-medium px-2 py-0.5 rounded-md bg-white/15 text-white/80">
              {weather.country}
            </span>
          </div>

          <div className="my-3 flex items-baseline gap-2">
            <span className="text-6xl sm:text-7xl font-extrabold tracking-tighter text-white">
              {convertTemp(weather.temp)}°
            </span>
            <span className="text-2xl font-bold text-white/70">{unit}</span>
          </div>

          {/* High / Low & Feels like */}
          <div className="flex items-center gap-4 text-sm font-medium text-white/80">
            <div className="flex items-center gap-1">
              <ArrowUp className="w-4 h-4 text-emerald-400" />
              <span>H: {convertTemp(weather.tempMax)}°</span>
            </div>
            <div className="flex items-center gap-1">
              <ArrowDown className="w-4 h-4 text-sky-400" />
              <span>L: {convertTemp(weather.tempMin)}°</span>
            </div>
            <div className="border-l border-white/20 pl-4 text-white/70">
              Feels like <span className="font-semibold text-white">{convertTemp(weather.feelsLike)}°</span>
            </div>
          </div>
        </div>

        {/* Right column: Icon & Condition Badge */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="p-2">
            {renderWeatherIcon(weather.condition)}
          </div>
          
          <div className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold tracking-wide uppercase ${theme.badgeBg} backdrop-blur-md shadow-md`}>
            {weather.conditionDescription}
          </div>
        </div>
      </div>

      {/* Footer quick strip: Sunrise & Sunset */}
      <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-4 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-3 glass-card p-3 rounded-2xl">
          <Sunrise className="w-6 h-6 text-amber-300" />
          <div>
            <p className="text-xs text-white/60 font-medium">Sunrise</p>
            <p className="text-sm font-bold text-white">{weather.sunrise}</p>
          </div>
        </div>

        <div className="flex items-center justify-center sm:justify-start gap-3 glass-card p-3 rounded-2xl">
          <Sunset className="w-6 h-6 text-rose-300" />
          <div>
            <p className="text-xs text-white/60 font-medium">Sunset</p>
            <p className="text-sm font-bold text-white">{weather.sunset}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
