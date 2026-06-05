import React, { useMemo } from 'react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatTime, getWeatherInfo } from '../utils/weatherUtils';

/**
 * HourlyForecast Component
 * Renders a horizontally scrollable container with 24 hours of forecast,
 * overlaying a custom SVG temperature trend area chart.
 */
const HourlyForecast = ({ hourlyData, unit }) => {
  if (!hourlyData || !hourlyData.time || hourlyData.time.length === 0) return null;

  // Filter or take the first 24 hours from the current hour onwards
  const hoursToDisplay = useMemo(() => {
    const currentHourStr = new Date().toISOString().substring(0, 13) + ':00';
    let startIndex = hourlyData.time.findIndex(t => t.startsWith(currentHourStr));
    
    // If not found, default to index 0
    if (startIndex === -1) {
      startIndex = 0;
    }
    
    // Take 24 hours
    const end = Math.min(startIndex + 24, hourlyData.time.length);
    const indices = [];
    for (let i = startIndex; i < end; i++) {
      indices.push(i);
    }
    
    return indices.map(idx => {
      const code = hourlyData.weather_code[idx];
      const isDay = hourlyData.is_day ? hourlyData.is_day[idx] : 1;
      return {
        time: hourlyData.time[idx],
        temp: hourlyData.temperature_2m[idx],
        humidity: hourlyData.relative_humidity_2m[idx],
        weatherInfo: getWeatherInfo(code, isDay),
        precipProb: hourlyData.precipitation_probability ? hourlyData.precipitation_probability[idx] : 0
      };
    });
  }, [hourlyData]);

  // Dimensions for SVG chart
  const colWidth = 85;
  const svgHeight = 90;
  const padding = 20;

  // Calculate chart path coordinates
  const chartDetails = useMemo(() => {
    if (hoursToDisplay.length === 0) return null;

    const temps = hoursToDisplay.map(h => h.temp);
    const maxT = Math.max(...temps);
    const minT = Math.min(...temps);
    const range = maxT - minT || 1;

    const points = hoursToDisplay.map((h, i) => {
      const x = i * colWidth + colWidth / 2;
      // Map temp to Y coordinate (inverted because Y=0 is top)
      const y = padding + ((maxT - h.temp) / range) * (svgHeight - 2 * padding);
      return { x, y, tempVal: h.temp };
    });

    // Create line path string
    let linePath = '';
    let areaPath = '';

    if (points.length > 0) {
      // Build line path
      linePath = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        // Use quadratic curve for smoothing
        const xc = (points[i - 1].x + points[i].x) / 2;
        const yc = (points[i - 1].y + points[i].y) / 2;
        linePath += ` Q ${points[i - 1].x} ${points[i - 1].y}, ${xc} ${yc}`;
      }
      // Line to the last point
      const last = points[points.length - 1];
      linePath += ` L ${last.x} ${last.y}`;

      // Build closed area path
      areaPath = `M ${points[0].x} ${svgHeight} L ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const xc = (points[i - 1].x + points[i].x) / 2;
        const yc = (points[i - 1].y + points[i].y) / 2;
        areaPath += ` Q ${points[i - 1].x} ${points[i - 1].y}, ${xc} ${yc}`;
      }
      areaPath += ` L ${last.x} ${last.y} L ${last.x} ${svgHeight} Z`;
    }

    return { points, linePath, areaPath, svgWidth: hoursToDisplay.length * colWidth };
  }, [hoursToDisplay]);

  return (
    <div className="glass-panel" style={{ padding: '24px', width: '100%' }}>
      <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        Hourly Forecast (24h)
      </h3>

      {/* Horizontal Scrollable Wrapper */}
      <div style={{ width: '100%', overflowX: 'auto', position: 'relative', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', minWidth: chartDetails ? `${chartDetails.svgWidth}px` : '100%', flexDirection: 'column' }}>
          
          {/* Time row */}
          <div style={{ display: 'flex', height: '30px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
            {hoursToDisplay.map((h, i) => (
              <div 
                key={i} 
                style={{ 
                  width: `${colWidth}px`, 
                  textAlign: 'center', 
                  fontSize: '12px', 
                  fontWeight: 600, 
                  color: 'var(--text-secondary)' 
                }}
              >
                {i === 0 ? 'Now' : formatTime(h.time)}
              </div>
            ))}
          </div>

          {/* Icons row */}
          <div style={{ display: 'flex', padding: '15px 0 5px 0', alignItems: 'center' }}>
            {hoursToDisplay.map((h, i) => (
              <div 
                key={i} 
                style={{ 
                  width: `${colWidth}px`, 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center' 
                }}
              >
                <WeatherIcon iconKey={h.weatherInfo.iconKey} size={36} />
              </div>
            ))}
          </div>

          {/* Inline SVG Chart */}
          {chartDetails && (
            <div style={{ height: `${svgHeight}px`, position: 'relative' }}>
              <svg 
                width={chartDetails.svgWidth} 
                height={svgHeight} 
                style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}
              >
                <defs>
                  {/* Chart Fill Gradient */}
                  <linearGradient id="temp-chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(56, 239, 125, 0.3)" />
                    <stop offset="100%" stopColor="rgba(56, 239, 125, 0)" />
                  </linearGradient>
                </defs>

                {/* Shaded Area Under Curve */}
                <path d={chartDetails.areaPath} fill="url(#temp-chart-grad)" />

                {/* Top Stroke Line */}
                <path d={chartDetails.linePath} fill="none" stroke="var(--accent-color)" strokeWidth="3" strokeLinecap="round" />

                {/* Temperature Value Text and Marker Circles */}
                {chartDetails.points.map((p, i) => (
                  <g key={i}>
                    {/* Glowing outer circle on hover (simulated simple styling) */}
                    <circle cx={p.x} cy={p.y} r="6" fill="rgba(255, 255, 255, 0.2)" />
                    <circle cx={p.x} cy={p.y} r="3.5" fill="#ffffff" />
                    
                    {/* Temperature value text */}
                    <text 
                      x={p.x} 
                      y={p.y - 10} 
                      textAnchor="middle" 
                      fill="#ffffff" 
                      fontSize="11" 
                      fontWeight="700"
                    >
                      {formatTemp(p.tempVal, unit).replace('°' + unit, '°')}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}

          {/* Precipitation row */}
          <div style={{ display: 'flex', marginTop: '5px' }}>
            {hoursToDisplay.map((h, i) => (
              <div 
                key={i} 
                style={{ 
                  width: `${colWidth}px`, 
                  textAlign: 'center', 
                  fontSize: '11px', 
                  fontWeight: 500, 
                  color: h.precipProb > 10 ? '#38bdf8' : 'var(--text-muted)' 
                }}
              >
                {h.precipProb > 0 ? `💧${h.precipProb}%` : '-'}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
