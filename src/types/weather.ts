export type WeatherConditionCategory = 
  | 'clear' 
  | 'clouds' 
  | 'rain' 
  | 'drizzle' 
  | 'thunderstorm' 
  | 'snow' 
  | 'mist' 
  | 'fog' 
  | 'extreme';

export interface WeatherCondition {
  id: number;
  main: WeatherConditionCategory;
  description: string;
  icon: string;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: WeatherConditionCategory;
  pop: number; // probability of precipitation (0 - 100%)
}

export interface DailyForecast {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  condition: WeatherConditionCategory;
  description: string;
}

export interface WeatherData {
  city: string;
  country: string;
  temp: number; // in Celsius by default
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number; // %
  windSpeed: number; // km/h
  windDirection: string; // e.g. "NW", "ESE"
  pressure: number; // hPa
  uvIndex: number;
  visibility: number; // km
  sunrise: string;
  sunset: string;
  condition: WeatherConditionCategory;
  conditionDescription: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export type TemperatureUnit = 'C' | 'F';
