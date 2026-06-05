/**
 * Maps WMO weather interpretation codes to readable descriptions, 
 * background classes, and icons.
 * Reference: https://open-meteo.com/en/docs
 */
export const getWeatherInfo = (code, isDay = 1) => {
  const dayOrNight = isDay ? 'day' : 'night';

  const wmoMap = {
    0: {
      label: isDay ? 'Sunny' : 'Clear Sky',
      bgClass: isDay ? 'clear-day' : 'clear-night',
      iconKey: isDay ? 'sun' : 'moon'
    },
    1: {
      label: isDay ? 'Mostly Sunny' : 'Mostly Clear',
      bgClass: isDay ? 'clear-day' : 'clear-night',
      iconKey: isDay ? 'sun-cloud' : 'moon-cloud'
    },
    2: {
      label: 'Partly Cloudy',
      bgClass: isDay ? 'cloudy-day' : 'cloudy-night',
      iconKey: 'cloudy-part'
    },
    3: {
      label: 'Overcast',
      bgClass: isDay ? 'cloudy-day' : 'cloudy-night',
      iconKey: 'cloudy'
    },
    45: {
      label: 'Foggy',
      bgClass: 'foggy',
      iconKey: 'fog'
    },
    48: {
      label: 'Depositing Rime Fog',
      bgClass: 'foggy',
      iconKey: 'fog'
    },
    51: {
      label: 'Light Drizzle',
      bgClass: 'rainy',
      iconKey: 'drizzle'
    },
    53: {
      label: 'Moderate Drizzle',
      bgClass: 'rainy',
      iconKey: 'drizzle'
    },
    55: {
      label: 'Dense Drizzle',
      bgClass: 'rainy',
      iconKey: 'drizzle'
    },
    56: {
      label: 'Light Freezing Drizzle',
      bgClass: 'rainy',
      iconKey: 'drizzle'
    },
    57: {
      label: 'Dense Freezing Drizzle',
      bgClass: 'rainy',
      iconKey: 'drizzle'
    },
    61: {
      label: 'Slight Rain',
      bgClass: 'rainy',
      iconKey: 'rain'
    },
    63: {
      label: 'Moderate Rain',
      bgClass: 'rainy',
      iconKey: 'rain'
    },
    65: {
      label: 'Heavy Rain',
      bgClass: 'rainy',
      iconKey: 'rain-heavy'
    },
    66: {
      label: 'Light Freezing Rain',
      bgClass: 'rainy',
      iconKey: 'rain'
    },
    67: {
      label: 'Heavy Freezing Rain',
      bgClass: 'rainy',
      iconKey: 'rain-heavy'
    },
    71: {
      label: 'Light Snowfall',
      bgClass: 'snowy',
      iconKey: 'snow'
    },
    73: {
      label: 'Moderate Snowfall',
      bgClass: 'snowy',
      iconKey: 'snow'
    },
    75: {
      label: 'Heavy Snowfall',
      bgClass: 'snowy',
      iconKey: 'snow-heavy'
    },
    77: {
      label: 'Snow Grains',
      bgClass: 'snowy',
      iconKey: 'snow'
    },
    80: {
      label: 'Light Rain Showers',
      bgClass: 'rainy',
      iconKey: 'rain'
    },
    81: {
      label: 'Moderate Rain Showers',
      bgClass: 'rainy',
      iconKey: 'rain'
    },
    82: {
      label: 'Violent Rain Showers',
      bgClass: 'rainy',
      iconKey: 'rain-heavy'
    },
    85: {
      label: 'Light Snow Showers',
      bgClass: 'snowy',
      iconKey: 'snow'
    },
    86: {
      label: 'Heavy Snow Showers',
      bgClass: 'snowy',
      iconKey: 'snow-heavy'
    },
    95: {
      label: 'Thunderstorm',
      bgClass: 'stormy',
      iconKey: 'thunderstorm'
    },
    96: {
      label: 'Thunderstorm with Hail',
      bgClass: 'stormy',
      iconKey: 'thunderstorm-hail'
    },
    99: {
      label: 'Severe Thunderstorm',
      bgClass: 'stormy',
      iconKey: 'thunderstorm-hail'
    }
  };

  return wmoMap[code] || {
    label: 'Unknown Weather',
    bgClass: isDay ? 'clear-day' : 'clear-night',
    iconKey: isDay ? 'sun' : 'moon'
  };
};

/**
 * Converts Celsius to Fahrenheit
 */
export const formatTemp = (celsius, unit = 'C') => {
  if (celsius === undefined || celsius === null) return '--';
  const val = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(val)}°${unit}`;
};

/**
 * Converts wind speed from km/h to mph if needed
 */
export const formatWindSpeed = (kmh, unit = 'C') => {
  if (kmh === undefined || kmh === null) return '--';
  if (unit === 'F') {
    const mph = kmh * 0.621371;
    return `${Math.round(mph)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
};

/**
 * Formats ISO string or hours number into time (e.g. "09:00 AM" or "9 AM")
 */
export const formatTime = (isoString) => {
  if (!isoString) return '--';
  const date = new Date(isoString);
  let hours = date.getHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  return `${hours} ${ampm}`;
};

/**
 * Get weekday name from ISO string
 */
export const formatDay = (dateStr) => {
  if (!dateStr) return '--';
  const date = new Date(dateStr);
  const today = new Date();
  
  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Formats full date (e.g. "Thursday, May 28")
 */
export const formatFullDate = (dateStr) => {
  if (!dateStr) return '--';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Calculates Wind Direction Cardinal String (N, NE, E, etc.)
 */
export const getWindDirection = (degree) => {
  if (degree === undefined || degree === null) return '--';
  const index = Math.round(((degree % 360) / 45)) % 8;
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[index];
};
