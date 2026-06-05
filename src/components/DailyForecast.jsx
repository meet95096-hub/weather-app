import React, { useMemo } from 'react';
import WeatherIcon from './WeatherIcon';
import { formatDay, formatTemp, getWeatherInfo } from '../utils/weatherUtils';

/**
 * DailyForecast Component
 * Displays 7-day weather list with custom temperature range bars.
 */
const DailyForecast = ({ dailyData, unit }) => {
  if (!dailyData || !dailyData.time || dailyData.time.length === 0) return null;

  // Calculate overall weekly min/max to scale range bars
  const temperatureSpan = useMemo(() => {
    const maxes = dailyData.temperature_2m_max;
    const mins = dailyData.temperature_2m_min;
    
    return {
      weekMax: Math.max(...maxes),
      weekMin: Math.min(...mins)
    };
  }, [dailyData]);

  const { weekMin, weekMax } = temperatureSpan;
  const weekRange = weekMax - weekMin || 1;

  const days = dailyData.time.map((time, idx) => {
    const code = dailyData.weather_code[idx];
    const tempMax = dailyData.temperature_2m_max[idx];
    const tempMin = dailyData.temperature_2m_min[idx];
    const weatherInfo = getWeatherInfo(code, 1); // standard day info

    // Calculate percent positions for range bars
    const leftPercent = ((tempMin - weekMin) / weekRange) * 100;
    const widthPercent = ((tempMax - tempMin) / weekRange) * 100;

    return {
      date: time,
      dayName: formatDay(time),
      weatherInfo,
      tempMin,
      tempMax,
      barStyle: {
        left: `${leftPercent}%`,
        width: `${widthPercent}%`
      }
    };
  });

  return (
    <div className="glass-panel" style={{ padding: '24px', width: '100%' }}>
      <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        7-Day Forecast
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {days.map((day, idx) => (
          <div 
            key={idx} 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '80px 40px 110px 1fr', 
              alignItems: 'center', 
              gap: '16px',
              padding: '8px 0',
              borderBottom: idx < days.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
            }}
          >
            {/* Day Name */}
            <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', textAlign: 'left' }}>
              {day.dayName}
            </span>

            {/* Icon */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <WeatherIcon iconKey={day.weatherInfo.iconKey} size={30} />
            </div>

            {/* Weather label */}
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'left', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {day.weatherInfo.label}
            </span>

            {/* Range Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Min Temp Label */}
              <span style={{ fontSize: '13px', width: '32px', textAlign: 'right', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {formatTemp(day.tempMin, unit).replace('°' + unit, '°')}
              </span>

              {/* Progress Slider Track */}
              <div 
                style={{ 
                  flex: 1, 
                  height: '6px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  borderRadius: '10px', 
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div 
                  style={{ 
                    position: 'absolute', 
                    height: '100%', 
                    background: 'linear-gradient(90deg, #38ef7d, #11998e)', 
                    borderRadius: '10px',
                    ...day.barStyle
                  }} 
                />
              </div>

              {/* Max Temp Label */}
              <span style={{ fontSize: '13px', width: '32px', textAlign: 'left', color: 'var(--text-primary)', fontWeight: 700 }}>
                {formatTemp(day.tempMax, unit).replace('°' + unit, '°')}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
