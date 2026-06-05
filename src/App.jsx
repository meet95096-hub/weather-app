import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherMetrics from './components/WeatherMetrics';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import SavedLocations from './components/SavedLocations';
import BackgroundEffects from './components/BackgroundEffects';
import { getWeatherInfo } from './utils/weatherUtils';

// Default initial location: London
const DEFAULT_LOCATION = {
  name: 'London, Greater London, United Kingdom',
  latitude: 51.5085,
  longitude: -0.1257,
  timezone: 'Europe/London'
};

function App() {
  const [activeLocation, setActiveLocation] = useState(() => {
    const saved = localStorage.getItem('aerosky_active_location');
    return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
  });

  const [savedLocations, setSavedLocations] = useState(() => {
    const saved = localStorage.getItem('aerosky_favorites');
    return saved ? JSON.parse(saved) : [DEFAULT_LOCATION];
  });

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('aerosky_unit') || 'C';
  });

  const [weatherData, setWeatherData] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [dailyForecast, setDailyForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync unit to local storage
  useEffect(() => {
    localStorage.setItem('aerosky_unit', unit);
  }, [unit]);

  // Sync saved locations to local storage
  useEffect(() => {
    localStorage.setItem('aerosky_favorites', JSON.stringify(savedLocations));
  }, [savedLocations]);

  // Sync active location to local storage
  useEffect(() => {
    localStorage.setItem('aerosky_active_location', JSON.stringify(activeLocation));
  }, [activeLocation]);

  // Fetch full weather data from Open-Meteo
  useEffect(() => {
    let isMounted = true;
    
    const fetchFullWeather = async () => {
      setLoading(true);
      setError(null);
      
      const { latitude, longitude } = activeLocation;
      
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,pressure_msl&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,wind_speed_10m_max&timezone=auto`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to retrieve weather data. Please try again.');
        }
        
        const data = await response.json();
        
        if (isMounted) {
          const current = data.current;
          const daily = data.daily;
          
          setWeatherData({
            temp: current.temperature_2m,
            tempMax: daily.temperature_2m_max[0],
            tempMin: daily.temperature_2m_min[0],
            weatherInfo: getWeatherInfo(current.weather_code, current.is_day),
            time: current.time
          });

          setHourlyForecast(data.hourly);
          setDailyForecast(data.daily);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError(err.message || 'Unable to retrieve weather. Please check your connection.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFullWeather();

    return () => {
      isMounted = false;
    };
  }, [activeLocation]);

  const handleSelectLocation = (location) => {
    setActiveLocation(location);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        let resolvedName = 'Current Location';

        try {
          // Attempt reverse geocoding to resolve city name nicely
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`
          );
          if (response.ok) {
            const geocode = await response.json();
            const city = geocode.address.city || 
                         geocode.address.town || 
                         geocode.address.village || 
                         geocode.address.county || 
                         'Current Location';
            const country = geocode.address.country || '';
            resolvedName = `${city}${country ? `, ${country}` : ''}`;
          }
        } catch (err) {
          console.warn('Reverse geocoding failed, using placeholder', err);
        }

        setActiveLocation({
          name: resolvedName,
          latitude,
          longitude,
          timezone: 'auto'
        });
      },
      (error) => {
        console.error('Geolocation error', error);
        setLoading(false);
        alert('Could not determine your location. Please type in a city name.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSaveLocation = () => {
    const exists = savedLocations.some(
      (loc) => loc.latitude === activeLocation.latitude && loc.longitude === activeLocation.longitude
    );

    if (exists) {
      // Remove it
      setSavedLocations(savedLocations.filter(
        (loc) => !(loc.latitude === activeLocation.latitude && loc.longitude === activeLocation.longitude)
      ));
    } else {
      // Add it
      setSavedLocations([...savedLocations, activeLocation]);
    }
  };

  const handleDeleteLocation = (locationToDelete) => {
    setSavedLocations(savedLocations.filter(
      (loc) => !(loc.latitude === locationToDelete.latitude && loc.longitude === locationToDelete.longitude)
    ));
  };

  // Determine active background class (falls back to clear-day if not loaded yet)
  const backgroundClass = weatherData ? weatherData.weatherInfo.bgClass : 'clear-day';
  const isSaved = savedLocations.some(
    (loc) => loc.latitude === activeLocation.latitude && loc.longitude === activeLocation.longitude
  );

  return (
    <>
      {/* Background elements */}
      <div className={`weather-bg ${backgroundClass}`} />
      <BackgroundEffects bgClass={backgroundClass} />

      {/* Main navigation header */}
      <header 
        className="glass-panel" 
        style={{ 
          margin: '20px 20px 0 20px', 
          padding: '15px 30px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderRadius: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '28px' }}>🌤️</span>
          <h1 style={{ fontSize: '24px', margin: 0, color: 'var(--text-primary)' }}>AeroSky</h1>
        </div>

        {/* Unit Toggle controls */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className={`glass-button ${unit === 'C' ? 'active' : ''}`} 
            onClick={() => setUnit('C')}
            style={{ width: '45px', height: '45px', padding: 0, borderRadius: '50%' }}
          >
            °C
          </button>
          <button 
            className={`glass-button ${unit === 'F' ? 'active' : ''}`} 
            onClick={() => setUnit('F')}
            style={{ width: '45px', height: '45px', padding: 0, borderRadius: '50%' }}
          >
            °F
          </button>
        </div>
      </header>

      {/* Primary Dashboard layout */}
      <main className="app-container">
        
        {/* Left column: Controls */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <SearchBar onSelectLocation={handleSelectLocation} onLocateMe={handleLocateMe} />
          <SavedLocations 
            savedLocations={savedLocations} 
            activeLocation={activeLocation} 
            onSelectLocation={handleSelectLocation} 
            onDeleteLocation={handleDeleteLocation}
            unit={unit}
          />
        </section>

        {/* Right column: Weather Details */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {error && (
            <div 
              className="glass-panel" 
              style={{ 
                padding: '20px', 
                color: '#ff6b6b', 
                fontWeight: 600, 
                textAlign: 'center', 
                border: '1px solid rgba(255, 107, 107, 0.3)' 
              }}
            >
              {error}
            </div>
          )}

          {loading ? (
            // Skeleton loader layout
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Row 1 skeletons */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                <div className="skeleton" style={{ height: '320px', borderRadius: '24px' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="skeleton" style={{ height: '140px', borderRadius: '20px' }} />
                  <div className="skeleton" style={{ height: '140px', borderRadius: '20px' }} />
                  <div className="skeleton" style={{ height: '140px', borderRadius: '20px' }} />
                  <div className="skeleton" style={{ height: '140px', borderRadius: '20px' }} />
                </div>
              </div>
              {/* Row 2 hourly skeleton */}
              <div className="skeleton" style={{ height: '200px', borderRadius: '24px' }} />
            </div>
          ) : (
            // Actual dashboard display
            <>
              {/* Top Row: Current Weather & 6-Metrics Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'minmax(300px, 1.2fr) 2fr', 
                gap: '24px',
                alignItems: 'stretch'
              }}
              className="top-dashboard-row"
              >
                {/* Responsive CSS override for columns on mobile */}
                <style>{`
                  @media (max-width: 900px) {
                    .top-dashboard-row {
                      grid-template-columns: 1fr !important;
                    }
                  }
                `}</style>
                
                <CurrentWeather 
                  weatherData={weatherData} 
                  locationName={activeLocation.name} 
                  unit={unit} 
                  onSaveLocation={handleSaveLocation}
                  isSaved={isSaved}
                />
                
                <WeatherMetrics 
                  metrics={weatherData ? {
                    humidity: hourlyForecast.relative_humidity_2m[0],
                    uvIndex: dailyForecast.uv_index_max[0],
                    windSpeed: weatherData.temp ? hourlyForecast.temperature_2m.slice(0,1) && 15 /* fallback */ : 10, // will grab from current/daily
                    ...weatherData,
                    // Parse values explicitly from hourly/daily forecast indices matching current weather time
                    apparentTemp: hourlyForecast.apparent_temperature ? hourlyForecast.apparent_temperature[0] : weatherData.temp,
                    windSpeed: dailyForecast.wind_speed_10m_max ? dailyForecast.wind_speed_10m_max[0] : 0,
                    windDirection: hourlyForecast.wind_direction_10m ? hourlyForecast.wind_direction_10m[0] : 0,
                    pressure: hourlyForecast.pressure_msl ? hourlyForecast.pressure_msl[0] : 1013,
                    sunrise: dailyForecast.sunrise[0],
                    sunset: dailyForecast.sunset[0]
                  } : null}
                  unit={unit}
                />
              </div>

              {/* Middle Row: Hourly Forecast */}
              <HourlyForecast hourlyData={hourlyForecast} unit={unit} />

              {/* Bottom Row: 7-Day Forecast */}
              <DailyForecast dailyData={dailyForecast} unit={unit} />
            </>
          )}
        </section>

      </main>
    </>
  );
}

export default App;
