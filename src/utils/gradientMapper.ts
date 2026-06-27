import type { WeatherConditionCategory } from '../types/weather';

export interface ThemeConfig {
  backgroundGradient: string;
  ambientGlow1: string;
  ambientGlow2: string;
  accentColor: string;
  badgeBg: string;
}

export const getThemeForCondition = (condition: WeatherConditionCategory): ThemeConfig => {
  switch (condition) {
    case 'clear':
      return {
        backgroundGradient: 'bg-gradient-to-br from-amber-500 via-orange-600 to-rose-700',
        ambientGlow1: 'bg-yellow-400/30',
        ambientGlow2: 'bg-orange-500/30',
        accentColor: 'text-amber-300',
        badgeBg: 'bg-amber-500/30 text-amber-100 border-amber-400/40',
      };
    case 'clouds':
      return {
        backgroundGradient: 'bg-gradient-to-br from-slate-700 via-indigo-900 to-slate-900',
        ambientGlow1: 'bg-indigo-500/25',
        ambientGlow2: 'bg-sky-400/20',
        accentColor: 'text-sky-300',
        badgeBg: 'bg-slate-500/30 text-slate-100 border-slate-400/40',
      };
    case 'rain':
    case 'drizzle':
      return {
        backgroundGradient: 'bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-950',
        ambientGlow1: 'bg-blue-600/30',
        ambientGlow2: 'bg-teal-500/20',
        accentColor: 'text-cyan-300',
        badgeBg: 'bg-blue-500/30 text-cyan-100 border-cyan-400/40',
      };
    case 'thunderstorm':
      return {
        backgroundGradient: 'bg-gradient-to-br from-purple-950 via-slate-950 to-neutral-950',
        ambientGlow1: 'bg-purple-600/35',
        ambientGlow2: 'bg-indigo-500/30',
        accentColor: 'text-purple-300',
        badgeBg: 'bg-purple-500/30 text-purple-100 border-purple-400/40',
      };
    case 'snow':
      return {
        backgroundGradient: 'bg-gradient-to-br from-slate-800 via-sky-900 to-indigo-950',
        ambientGlow1: 'bg-sky-300/30',
        ambientGlow2: 'bg-blue-400/20',
        accentColor: 'text-sky-200',
        badgeBg: 'bg-sky-400/30 text-sky-100 border-sky-300/40',
      };
    case 'mist':
    case 'fog':
      return {
        backgroundGradient: 'bg-gradient-to-br from-teal-950 via-slate-900 to-gray-900',
        ambientGlow1: 'bg-emerald-500/20',
        ambientGlow2: 'bg-teal-400/20',
        accentColor: 'text-emerald-300',
        badgeBg: 'bg-teal-500/30 text-emerald-100 border-teal-400/40',
      };
    default:
      return {
        backgroundGradient: 'bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-900',
        ambientGlow1: 'bg-blue-400/20',
        ambientGlow2: 'bg-purple-500/20',
        accentColor: 'text-blue-300',
        badgeBg: 'bg-blue-500/30 text-blue-100 border-blue-400/40',
      };
  }
};
