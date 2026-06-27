import React, { useState, useRef, useEffect } from 'react';
import { Search, X, MapPin } from 'lucide-react';
import { POPULAR_CITIES, CITY_WEATHER_DATABASE } from '../data/mockWeather';

interface SearchBarProps {
  onSearch: (city: string) => void;
  currentCity: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, currentCity }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allKnownCities = Object.values(CITY_WEATHER_DATABASE).map(c => c.city);
  const filteredSuggestions = query.trim() === '' 
    ? [] 
    : allKnownCities.filter(c => c.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (cityName: string) => {
    onSearch(cityName);
    setQuery('');
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mb-6 flex flex-col items-center gap-3" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="relative w-full">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-white/60 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search city (e.g. Tokyo, London, New York)..."
            className="w-full glass-input py-3.5 pl-12 pr-10 rounded-2xl text-base placeholder:text-white/50 shadow-lg"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 p-1 hover:bg-white/20 rounded-full text-white/70 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Autocomplete Suggestions Dropdown */}
        {isOpen && filteredSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-2xl p-2 z-50 shadow-2xl backdrop-blur-2xl animate-fadeIn">
            {filteredSuggestions.map((cityName) => (
              <button
                key={cityName}
                type="button"
                onClick={() => handleSelect(cityName)}
                className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-white/20 text-white/90 font-medium text-sm flex items-center gap-2 transition-all"
              >
                <MapPin className="w-4 h-4 text-sky-300" />
                <span>{cityName}</span>
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Quick Access Popular Cities */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-full">
        <span className="text-xs font-semibold text-white/60 uppercase tracking-wider mr-1">Popular:</span>
        {POPULAR_CITIES.map((city) => {
          const isActive = currentCity.toLowerCase() === city.toLowerCase();
          return (
            <button
              key={city}
              onClick={() => onSearch(city)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 active:scale-95 ${
                isActive 
                  ? 'glass-pill-active text-white font-semibold shadow-md' 
                  : 'glass-pill text-white/80 hover:text-white hover:bg-white/25'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>
    </div>
  );
};
