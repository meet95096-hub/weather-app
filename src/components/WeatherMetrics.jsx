import React from 'react';
import { formatTemp, formatWindSpeed, getWindDirection } from '../utils/weatherUtils';

/**
 * WeatherMetrics Component
 * Renders a grid of 6 weather indices (Wind, UV Index, Humidity, Real Feel, Pressure, Sunrise/Sunset)
 */
const WeatherMetrics = ({ metrics, unit }) => {
  if (!metrics) return null;

  const {
    humidity,
    uvIndex,
    windSpeed,
    windDirection,
    apparentTemp,
    precipitation,
    pressure,
    sunrise,
    sunset
  } = metrics;

  // Compute UV rating text
  const getUvLevel = (uv) => {
    if (uv <= 2) return 'Low';
    if (uv <= 5) return 'Moderate';
    if (uv <= 7) return 'High';
    if (uv <= 10) return 'Very High';
    return 'Extreme';
  };

  // Compute Humidity comfort level
  const getHumidityLevel = (h) => {
    if (h < 30) return 'Dry air';
    if (h <= 60) return 'Comfortable';
    if (h <= 80) return 'Sticky';
    return 'Very humid';
  };

  // Format sunrise/sunset times
  const formatHourMin = (isoString) => {
    if (!isoString) return '--:--';
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const metricItems = [
    {
      id: 'feels-like',
      label: 'Feels Like',
      value: formatTemp(apparentTemp, unit),
      desc: `Feels ${apparentTemp > metrics.temp ? 'warmer' : 'cooler'} than actual`,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
          <path d="M11.5 6.5h1" />
          <path d="M11.5 9.5h1" />
        </svg>
      )
    },
    {
      id: 'wind',
      label: 'Wind',
      value: formatWindSpeed(windSpeed, unit),
      desc: `Direction: ${getWindDirection(windDirection)} (${windDirection}°)`,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2M12.59 19.41A2 2 0 1 0 14 16H2M15.73 9.73A2.5 2.5 0 1 1 18 14H2" />
        </svg>
      )
    },
    {
      id: 'humidity',
      label: 'Humidity',
      value: `${Math.round(humidity)}%`,
      desc: getHumidityLevel(humidity),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
        </svg>
      )
    },
    {
      id: 'uv',
      label: 'UV Index',
      value: Math.round(uvIndex),
      desc: getUvLevel(uvIndex),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      )
    },
    {
      id: 'pressure',
      label: 'Pressure',
      value: `${Math.round(pressure)} hPa`,
      desc: pressure > 1013 ? 'High pressure area' : 'Low pressure area',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      )
    },
    {
      id: 'sun-times',
      label: 'Sunrise / Sunset',
      value: formatHourMin(sunrise),
      desc: `Sunset: ${formatHourMin(sunset)}`,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v2M12 10a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4z" />
          <path d="m12 2-2 2h4Z" />
          <path d="M2 22h20" />
          <path d="M19 16l-1.5-1.5M5 16l1.5-1.5" />
        </svg>
      )
    }
  ];

  return (
    <div 
      style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
        gap: '20px',
        width: '100%'
      }}
    >
      {metricItems.map((item) => (
        <div 
          key={item.id} 
          className="glass-panel" 
          style={{ 
            padding: '20px', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'flex-start',
            gap: '12px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle colored background highlight */}
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.03)',
            filter: 'blur(10px)',
            pointerEvents: 'none'
          }} />

          {/* Icon and Label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', opacity: 0.8 }}>{item.icon}</span>
            <span style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {item.label}
            </span>
          </div>

          {/* Metric Value */}
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {item.value}
          </div>

          {/* Secondary Details */}
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.3 }}>
            {item.desc}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherMetrics;
