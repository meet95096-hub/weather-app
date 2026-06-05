import React from 'react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatFullDate } from '../utils/weatherUtils';

/**
 * CurrentWeather Component
 * Displays city name, current temp, low/high, icon, and short description.
 */
const CurrentWeather = ({ weatherData, locationName, unit, onSaveLocation, isSaved }) => {
  if (!weatherData) return null;

  const { temp, tempMax, tempMin, weatherInfo, time } = weatherData;

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '30px', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        textAlign: 'center',
        position: 'relative',
        width: '100%',
        minHeight: '320px'
      }}
    >
      {/* Save to Favorites Star */}
      <button 
        onClick={onSaveLocation}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: isSaved ? '#ffd600' : 'rgba(255,255,255,0.4)',
          transition: 'transform 0.2s, color 0.2s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        title={isSaved ? "Remove from Favorites" : "Save to Favorites"}
      >
        <svg 
          width="26" 
          height="26" 
          viewBox="0 0 24 24" 
          fill={isSaved ? "currentColor" : "none"} 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </button>

      {/* Date */}
      <span style={{ 
        fontSize: '14px', 
        fontWeight: 500, 
        color: 'var(--text-secondary)', 
        textTransform: 'uppercase', 
        letterSpacing: '1.5px',
        marginBottom: '8px'
      }}>
        {formatFullDate(time)}
      </span>

      {/* Location */}
      <h2 style={{ 
        fontSize: '28px', 
        fontWeight: 700, 
        color: 'var(--text-primary)', 
        marginBottom: '20px',
        maxWidth: '90%',
        lineHeight: 1.2
      }}>
        {locationName}
      </h2>

      {/* Weather Icon and Temperature Grid */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '24px',
        flexWrap: 'wrap',
        marginBottom: '15px'
      }}>
        <WeatherIcon iconKey={weatherInfo.iconKey} size={110} />
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span style={{ 
            fontSize: '72px', 
            fontWeight: 800, 
            lineHeight: 1, 
            letterSpacing: '-2px',
            fontFamily: 'var(--font-heading)'
          }}>
            {formatTemp(temp, unit)}
          </span>
          <span style={{ 
            fontSize: '18px', 
            fontWeight: 600, 
            color: 'var(--text-primary)',
            marginTop: '4px'
          }}>
            {weatherInfo.label}
          </span>
        </div>
      </div>

      {/* High/Low bounds */}
      <div style={{ 
        display: 'flex', 
        gap: '16px', 
        fontSize: '15px', 
        fontWeight: 500, 
        color: 'var(--text-secondary)',
        background: 'rgba(255, 255, 255, 0.05)',
        padding: '8px 18px',
        borderRadius: '30px',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <span>High: <strong style={{ color: '#fff' }}>{formatTemp(tempMax, unit)}</strong></span>
        <span style={{ opacity: 0.3 }}>|</span>
        <span>Low: <strong style={{ color: '#fff' }}>{formatTemp(tempMin, unit)}</strong></span>
      </div>
    </div>
  );
};

export default CurrentWeather;
