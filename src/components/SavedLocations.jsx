import React, { useState, useEffect } from 'react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, getWeatherInfo } from '../utils/weatherUtils';

/**
 * SavedLocationCard Component
 * Fetches and displays current temperature and weather icon for a single saved city.
 */
const SavedLocationCard = ({ location, isActive, onSelect, onDelete, unit }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const cityName = location.name.split(',')[0];
  const restName = location.name.split(',').slice(1).join(',').trim();

  useEffect(() => {
    let isMounted = true;
    const fetchMiniWeather = async () => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,is_day&timezone=auto`
        );
        if (!response.ok) throw new Error();
        const data = await response.json();
        
        if (isMounted && data.current) {
          setWeather({
            temp: data.current.temperature_2m,
            weatherInfo: getWeatherInfo(data.current.weather_code, data.current.is_day)
          });
        }
      } catch (err) {
        console.error('Error fetching mini weather', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMiniWeather();
    return () => {
      isMounted = false;
    };
  }, [location.latitude, location.longitude]);

  return (
    <div
      onClick={() => onSelect(location)}
      className={`glass-panel ${isActive ? 'active-location-card' : ''}`}
      style={{
        padding: '14px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        borderRadius: '16px',
        border: isActive ? '1.5px solid var(--accent-color)' : '1px solid var(--glass-border)',
        boxShadow: isActive ? '0 0 15px rgba(56, 239, 125, 0.25)' : 'none',
        background: isActive ? 'rgba(255, 255, 255, 0.15)' : 'var(--glass-bg)',
        transition: 'var(--transition-smooth)'
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = 'var(--glass-border)';
          e.currentTarget.style.background = 'var(--glass-bg)';
        }
      }}
    >
      <div style={{ textAlign: 'left', flex: 1, marginRight: '10px', overflow: 'hidden' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 700, margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          {cityName}
        </h4>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          {restName}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {loading ? (
          <div className="skeleton" style={{ width: '30px', height: '24px' }} />
        ) : weather ? (
          <>
            <span style={{ fontSize: '16px', fontWeight: 700 }}>
              {formatTemp(weather.temp, unit).replace('°' + unit, '°')}
            </span>
            <WeatherIcon iconKey={weather.weatherInfo.iconKey} size={28} />
          </>
        ) : (
          <span style={{ fontSize: '12px', opacity: 0.5 }}>--</span>
        )}

        {/* Delete button */}
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent card selection trigger
            onDelete(location);
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.35)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'color 0.2s, background 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#ff6b6b';
            e.currentTarget.style.backgroundColor = 'rgba(255, 107, 107, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.35)';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          title="Remove Location"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
};

/**
 * SavedLocations sidebar Component
 */
const SavedLocations = ({ savedLocations, activeLocation, onSelectLocation, onDeleteLocation, unit }) => {
  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '24px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px',
        width: '100%',
        height: '100%',
        minHeight: '200px'
      }}
    >
      <h3 style={{ fontSize: '18px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        Saved Locations
      </h3>

      {savedLocations.length === 0 ? (
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          textAlign: 'center', 
          color: 'var(--text-secondary)',
          fontSize: '14px',
          padding: '20px 10px',
          border: '1px dashed rgba(255, 255, 255, 0.1)',
          borderRadius: '16px'
        }}>
          No saved locations yet. Tap the star icon on any city to save it here.
        </div>
      ) : (
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '12px',
            overflowY: 'auto',
            maxHeight: '400px',
            paddingRight: '4px'
          }}
        >
          {savedLocations.map((location, index) => {
            const isActive = activeLocation && 
              activeLocation.latitude === location.latitude && 
              activeLocation.longitude === location.longitude;
            return (
              <SavedLocationCard
                key={index}
                location={location}
                isActive={isActive}
                onSelect={onSelectLocation}
                onDelete={onDeleteLocation}
                unit={unit}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedLocations;
