import type { WeatherData, WeatherConditionCategory } from '../types/weather';

export const CITY_WEATHER_DATABASE: Record<string, WeatherData> = {
  "tokyo": {
    city: "Tokyo",
    country: "Japan",
    temp: 22,
    feelsLike: 23,
    tempMin: 18,
    tempMax: 25,
    humidity: 62,
    windSpeed: 14,
    windDirection: "ENE",
    pressure: 1014,
    uvIndex: 6,
    visibility: 10,
    sunrise: "04:32 AM",
    sunset: "07:01 PM",
    condition: "clear",
    conditionDescription: "Sunny & Clear Skies",
    hourly: [
      { time: "Now", temp: 22, condition: "clear", pop: 0 },
      { time: "1:00 PM", temp: 24, condition: "clear", pop: 0 },
      { time: "2:00 PM", temp: 25, condition: "clear", pop: 0 },
      { time: "3:00 PM", temp: 24, condition: "clouds", pop: 10 },
      { time: "4:00 PM", temp: 23, condition: "clouds", pop: 15 },
      { time: "5:00 PM", temp: 21, condition: "clear", pop: 5 },
      { time: "6:00 PM", temp: 20, condition: "clear", pop: 0 },
      { time: "7:00 PM", temp: 19, condition: "clear", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 25, tempMin: 18, condition: "clear", description: "Clear and sunny" },
      { day: "Sun", date: "Jun 28", tempMax: 26, tempMin: 19, condition: "clouds", description: "Partly cloudy" },
      { day: "Mon", date: "Jun 29", tempMax: 23, tempMin: 17, condition: "rain", description: "Light showers" },
      { day: "Tue", date: "Jun 30", tempMax: 21, tempMin: 16, condition: "thunderstorm", description: "Thunderstorms" },
      { day: "Wed", date: "Jul 01", tempMax: 24, tempMin: 18, condition: "clear", description: "Sunny interval" },
    ]
  },
  "london": {
    city: "London",
    country: "United Kingdom",
    temp: 16,
    feelsLike: 15,
    tempMin: 12,
    tempMax: 18,
    humidity: 78,
    windSpeed: 22,
    windDirection: "SW",
    pressure: 1008,
    uvIndex: 3,
    visibility: 8,
    sunrise: "04:45 AM",
    sunset: "09:21 PM",
    condition: "rain",
    conditionDescription: "Moderate Rain & Breezy",
    hourly: [
      { time: "Now", temp: 16, condition: "rain", pop: 85 },
      { time: "1:00 PM", temp: 17, condition: "rain", pop: 90 },
      { time: "2:00 PM", temp: 18, condition: "drizzle", pop: 60 },
      { time: "3:00 PM", temp: 17, condition: "clouds", pop: 30 },
      { time: "4:00 PM", temp: 16, condition: "clouds", pop: 20 },
      { time: "5:00 PM", temp: 15, condition: "rain", pop: 70 },
      { time: "6:00 PM", temp: 14, condition: "rain", pop: 80 },
      { time: "7:00 PM", temp: 13, condition: "drizzle", pop: 40 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 18, tempMin: 12, condition: "rain", description: "Rainy & overcast" },
      { day: "Sun", date: "Jun 28", tempMax: 19, tempMin: 13, condition: "clouds", description: "Mostly cloudy" },
      { day: "Mon", date: "Jun 29", tempMax: 20, tempMin: 14, condition: "clear", description: "Sunny spells" },
      { day: "Tue", date: "Jun 30", tempMax: 17, tempMin: 11, condition: "drizzle", description: "Passing drizzle" },
      { day: "Wed", date: "Jul 01", tempMax: 18, tempMin: 12, condition: "clouds", description: "Overcast" },
    ]
  },
  "new york": {
    city: "New York",
    country: "United States",
    temp: 28,
    feelsLike: 30,
    tempMin: 23,
    tempMax: 31,
    humidity: 55,
    windSpeed: 12,
    windDirection: "WNW",
    pressure: 1018,
    uvIndex: 8,
    visibility: 10,
    sunrise: "05:28 AM",
    sunset: "08:31 PM",
    condition: "clear",
    conditionDescription: "Warm & Clear Sky",
    hourly: [
      { time: "Now", temp: 28, condition: "clear", pop: 0 },
      { time: "1:00 PM", temp: 30, condition: "clear", pop: 0 },
      { time: "2:00 PM", temp: 31, condition: "clear", pop: 5 },
      { time: "3:00 PM", temp: 30, condition: "clouds", pop: 15 },
      { time: "4:00 PM", temp: 29, condition: "clear", pop: 10 },
      { time: "5:00 PM", temp: 28, condition: "clear", pop: 0 },
      { time: "6:00 PM", temp: 27, condition: "clear", pop: 0 },
      { time: "7:00 PM", temp: 25, condition: "clear", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 31, tempMin: 23, condition: "clear", description: "Hot and sunny" },
      { day: "Sun", date: "Jun 28", tempMax: 32, tempMin: 24, condition: "clear", description: "Sunny & humid" },
      { day: "Mon", date: "Jun 29", tempMax: 29, tempMin: 22, condition: "thunderstorm", description: "Scattered t-storms" },
      { day: "Tue", date: "Jun 30", tempMax: 27, tempMin: 20, condition: "clouds", description: "Partly cloudy" },
      { day: "Wed", date: "Jul 01", tempMax: 28, tempMin: 21, condition: "clear", description: "Pleasant & clear" },
    ]
  },
  "paris": {
    city: "Paris",
    country: "France",
    temp: 20,
    feelsLike: 20,
    tempMin: 15,
    tempMax: 22,
    humidity: 65,
    windSpeed: 16,
    windDirection: "N",
    pressure: 1016,
    uvIndex: 5,
    visibility: 10,
    sunrise: "05:48 AM",
    sunset: "09:58 PM",
    condition: "clouds",
    conditionDescription: "Scattered Clouds",
    hourly: [
      { time: "Now", temp: 20, condition: "clouds", pop: 20 },
      { time: "1:00 PM", temp: 21, condition: "clouds", pop: 20 },
      { time: "2:00 PM", temp: 22, condition: "clear", pop: 10 },
      { time: "3:00 PM", temp: 21, condition: "clear", pop: 10 },
      { time: "4:00 PM", temp: 20, condition: "clouds", pop: 15 },
      { time: "5:00 PM", temp: 19, condition: "clouds", pop: 25 },
      { time: "6:00 PM", temp: 18, condition: "clouds", pop: 20 },
      { time: "7:00 PM", temp: 17, condition: "clear", pop: 10 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 22, tempMin: 15, condition: "clouds", description: "Partly cloudy" },
      { day: "Sun", date: "Jun 28", tempMax: 24, tempMin: 16, condition: "clear", description: "Sunny and warm" },
      { day: "Mon", date: "Jun 29", tempMax: 22, tempMin: 14, condition: "rain", description: "Light rain showers" },
      { day: "Tue", date: "Jun 30", tempMax: 20, tempMin: 13, condition: "clouds", description: "Mild & cloudy" },
      { day: "Wed", date: "Jul 01", tempMax: 23, tempMin: 15, condition: "clear", description: "Clear skies" },
    ]
  },
  "reykjavik": {
    city: "Reykjavik",
    country: "Iceland",
    temp: 4,
    feelsLike: 0,
    tempMin: 1,
    tempMax: 6,
    humidity: 85,
    windSpeed: 28,
    windDirection: "NE",
    pressure: 998,
    uvIndex: 1,
    visibility: 6,
    sunrise: "03:02 AM",
    sunset: "11:56 PM",
    condition: "snow",
    conditionDescription: "Light Snow Flurries",
    hourly: [
      { time: "Now", temp: 4, condition: "snow", pop: 75 },
      { time: "1:00 PM", temp: 5, condition: "snow", pop: 80 },
      { time: "2:00 PM", temp: 6, condition: "snow", pop: 70 },
      { time: "3:00 PM", temp: 5, condition: "mist", pop: 50 },
      { time: "4:00 PM", temp: 4, condition: "mist", pop: 40 },
      { time: "5:00 PM", temp: 3, condition: "snow", pop: 65 },
      { time: "6:00 PM", temp: 2, condition: "snow", pop: 80 },
      { time: "7:00 PM", temp: 1, condition: "snow", pop: 85 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 6, tempMin: 1, condition: "snow", description: "Snow flurries" },
      { day: "Sun", date: "Jun 28", tempMax: 7, tempMin: 2, condition: "mist", description: "Misty & cold" },
      { day: "Mon", date: "Jun 29", tempMax: 5, tempMin: 0, condition: "snow", description: "Cold with snow" },
      { day: "Tue", date: "Jun 30", tempMax: 8, tempMin: 3, condition: "clouds", description: "Overcast" },
      { day: "Wed", date: "Jul 01", tempMax: 9, tempMin: 4, condition: "clear", description: "Chilly sunshine" },
    ]
  },
  "sydney": {
    city: "Sydney",
    country: "Australia",
    temp: 18,
    feelsLike: 17,
    tempMin: 12,
    tempMax: 20,
    humidity: 70,
    windSpeed: 18,
    windDirection: "SSE",
    pressure: 1022,
    uvIndex: 4,
    visibility: 10,
    sunrise: "06:59 AM",
    sunset: "04:54 PM",
    condition: "clouds",
    conditionDescription: "Passing Clouds",
    hourly: [
      { time: "Now", temp: 18, condition: "clouds", pop: 15 },
      { time: "1:00 PM", temp: 19, condition: "clear", pop: 10 },
      { time: "2:00 PM", temp: 20, condition: "clear", pop: 5 },
      { time: "3:00 PM", temp: 19, condition: "clouds", pop: 10 },
      { time: "4:00 PM", temp: 18, condition: "clouds", pop: 20 },
      { time: "5:00 PM", temp: 16, condition: "clouds", pop: 15 },
      { time: "6:00 PM", temp: 15, condition: "clear", pop: 5 },
      { time: "7:00 PM", temp: 14, condition: "clear", pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: 20, tempMin: 12, condition: "clouds", description: "Mild with clouds" },
      { day: "Sun", date: "Jun 28", tempMax: 21, tempMin: 13, condition: "clear", description: "Sunny day" },
      { day: "Mon", date: "Jun 29", tempMax: 19, tempMin: 11, condition: "drizzle", description: "Coastal drizzle" },
      { day: "Tue", date: "Jun 30", tempMax: 18, tempMin: 10, condition: "clear", description: "Crisp & clear" },
      { day: "Wed", date: "Jul 01", tempMax: 20, tempMin: 12, condition: "clear", description: "Pleasant" },
    ]
  }
};

export const POPULAR_CITIES = [
  "New York", "Tokyo", "London", "Paris", "Sydney", "Reykjavik"
];

// Helper to generate dynamic realistic weather if user searches for an unlisted city
export const getWeatherDataForCity = (searchQuery: string): WeatherData => {
  const normalized = searchQuery.trim().toLowerCase();
  
  if (CITY_WEATHER_DATABASE[normalized]) {
    return CITY_WEATHER_DATABASE[normalized];
  }

  // Find partial match
  const matchedKey = Object.keys(CITY_WEATHER_DATABASE).find(k => k.includes(normalized) || normalized.includes(k));
  if (matchedKey) {
    return CITY_WEATHER_DATABASE[matchedKey];
  }

  // Deterministic generator based on string hash so searching same city always returns consistent data
  let hash = 0;
  for (let i = 0; i < searchQuery.length; i++) {
    hash = searchQuery.charCodeAt(i) + ((hash << 5) - hash);
  }
  const positiveHash = Math.abs(hash);

  const conditions: WeatherConditionCategory[] = ['clear', 'clouds', 'rain', 'thunderstorm', 'mist'];
  const condition = conditions[positiveHash % conditions.length];
  
  const baseTemp = 15 + (positiveHash % 18); // 15C to 32C
  const formattedCityName = searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1);

  const conditionDescriptions: Record<WeatherConditionCategory, string> = {
    clear: "Clear Sunny Skies",
    clouds: "Overcast & Cloudy",
    rain: "Light Rain Showers",
    drizzle: "Gentle Drizzle",
    thunderstorm: "Heavy Thunderstorm",
    snow: "Snow Flurries",
    mist: "Misty Atmosphere",
    fog: "Dense Fog",
    extreme: "Severe Weather Alert"
  };

  return {
    city: formattedCityName,
    country: "Global Destination",
    temp: baseTemp,
    feelsLike: baseTemp + (positiveHash % 3 === 0 ? 2 : -1),
    tempMin: baseTemp - 4,
    tempMax: baseTemp + 4,
    humidity: 45 + (positiveHash % 45),
    windSpeed: 8 + (positiveHash % 20),
    windDirection: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][positiveHash % 8],
    pressure: 1005 + (positiveHash % 20),
    uvIndex: 1 + (positiveHash % 9),
    visibility: 6 + (positiveHash % 5),
    sunrise: "05:40 AM",
    sunset: "08:15 PM",
    condition: condition,
    conditionDescription: conditionDescriptions[condition],
    hourly: [
      { time: "Now", temp: baseTemp, condition: condition, pop: condition === 'rain' ? 80 : 10 },
      { time: "1:00 PM", temp: baseTemp + 1, condition: condition, pop: condition === 'rain' ? 75 : 10 },
      { time: "2:00 PM", temp: baseTemp + 2, condition: condition, pop: condition === 'rain' ? 60 : 15 },
      { time: "3:00 PM", temp: baseTemp + 1, condition: 'clouds', pop: 20 },
      { time: "4:00 PM", temp: baseTemp, condition: 'clouds', pop: 20 },
      { time: "5:00 PM", temp: baseTemp - 1, condition: condition, pop: 15 },
      { time: "6:00 PM", temp: baseTemp - 2, condition: condition, pop: 5 },
      { time: "7:00 PM", temp: baseTemp - 3, condition: 'clear', pop: 0 },
    ],
    daily: [
      { day: "Today", date: "Jun 27", tempMax: baseTemp + 3, tempMin: baseTemp - 3, condition: condition, description: conditionDescriptions[condition] },
      { day: "Sun", date: "Jun 28", tempMax: baseTemp + 4, tempMin: baseTemp - 2, condition: "clear", description: "Clear and pleasant" },
      { day: "Mon", date: "Jun 29", tempMax: baseTemp + 2, tempMin: baseTemp - 4, condition: "clouds", description: "Partly cloudy" },
      { day: "Tue", date: "Jun 30", tempMax: baseTemp, tempMin: baseTemp - 5, condition: "rain", description: "Scattered showers" },
      { day: "Wed", date: "Jul 01", tempMax: baseTemp + 3, tempMin: baseTemp - 3, condition: "clear", description: "Bright sunshine" },
    ]
  };
};
