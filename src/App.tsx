import { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { WeatherDetailsGrid } from './components/WeatherDetailsGrid';
import { ForecastSection } from './components/ForecastSection';
import type { TemperatureUnit } from './types/weather';
import { getWeatherDataForCity } from './data/mockWeather';
import { getThemeForCondition } from './utils/gradientMapper';

export function App() {
  const [currentCity, setCurrentCity] = useState<string>('Tokyo');
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  
  const weather = getWeatherDataForCity(currentCity);
  const theme = getThemeForCondition(weather.condition);

  const handleSearch = (city: string) => {
    setCurrentCity(city);
  };

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Defaulting to user's current city or Paris in demo mode
          setCurrentCity('Paris');
        },
        () => {
          setCurrentCity('London');
        }
      );
    } else {
      setCurrentCity('London');
    }
  };

  return (
    <div className={`min-h-screen w-full ${theme.backgroundGradient} transition-all duration-1000 ease-in-out relative overflow-hidden flex flex-col items-center px-4 py-6 selection:bg-white/30 selection:text-white`}>
      {/* Animated Floating Ambient Glowing Orbs */}
      <div className={`absolute top-10 left-10 w-96 h-96 ${theme.ambientGlow1} rounded-full blur-3xl animate-pulse-slow pointer-events-none transition-all duration-1000`} />
      <div className={`absolute bottom-10 right-10 w-[30rem] h-[30rem] ${theme.ambientGlow2} rounded-full blur-3xl animate-float pointer-events-none transition-all duration-1000`} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Application Container */}
      <div className="w-full max-w-4xl relative z-10 flex flex-col items-center">
        {/* Header */}
        <Header 
          unit={unit} 
          onToggleUnit={(newUnit) => setUnit(newUnit)} 
          onUseLocation={handleUseLocation}
        />

        {/* Search Bar */}
        <SearchBar 
          onSearch={handleSearch} 
          currentCity={currentCity} 
        />

        {/* Hero Weather Card */}
        <WeatherCard 
          weather={weather} 
          unit={unit} 
        />

        {/* Key Weather Metrics Grid */}
        <WeatherDetailsGrid 
          weather={weather} 
        />

        {/* Tabbed Hourly & 5-Day Forecasts */}
        <ForecastSection 
          weather={weather} 
          unit={unit} 
        />

        {/* Footer */}
        <footer className="w-full text-center py-4 text-xs text-white/50 border-t border-white/10 mt-4">
          AetherSky Weather App &bull; Crafted with React, Tailwind CSS v3 &amp; Glassmorphism Design
        </footer>
      </div>
    </div>
  );
}

export default App;
