import React from 'react';

/**
 * WeatherIcon Component
 * Renders modern, animated SVG icons based on the icon key
 */
const WeatherIcon = ({ iconKey, size = 64, className = "" }) => {
  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    className: `weather-svg-icon ${className}`,
    style: { display: 'inline-block', verticalAlign: 'middle' }
  };

  switch (iconKey) {
    case 'sun':
      return (
        <svg {...svgProps}>
          <defs>
            <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffb00" stopOpacity="1" />
              <stop offset="100%" stopColor="#ff5100" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="32" cy="32" r="16" fill="url(#sun-glow)" opacity="0.6" className="svg-sun" />
          {/* Main sun body */}
          <circle cx="32" cy="32" r="12" fill="#ffb300" stroke="#ff6f00" strokeWidth="1.5" />
          {/* Sun Rays */}
          <g className="svg-sun" stroke="#ff8f00" strokeWidth="2.5" strokeLinecap="round">
            <line x1="32" y1="12" x2="32" y2="6" />
            <line x1="32" y1="52" x2="32" y2="58" />
            <line x1="12" y1="32" x2="6" y2="32" />
            <line x1="52" y1="32" x2="58" y2="32" />
            <line x1="18" y1="18" x2="13.5" y2="13.5" />
            <line x1="46" y1="46" x2="50.5" y2="50.5" />
            <line x1="18" y1="46" x2="13.5" y2="50.5" />
            <line x1="46" y1="18" x2="50.5" y2="13.5" />
          </g>
        </svg>
      );

    case 'moon':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="moon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e3f2fd" />
              <stop offset="100%" stopColor="#90caf9" />
            </linearGradient>
            <filter id="moon-glow-filter">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <path 
            d="M40,44 C27.8,44 18,34.2 18,22 C18,17.4 19.4,13.1 21.8,9.5 C13.5,12 8,19.9 8,29 C8,41.2 17.8,51 30,51 C38.1,51 45.1,46.6 48.7,40.1 C46.1,42.6 43.1,44 40,44 Z" 
            fill="url(#moon-grad)" 
            stroke="#64b5f6" 
            strokeWidth="1" 
            filter="url(#moon-glow-filter)"
            style={{ transform: 'rotate(-15deg)', transformOrigin: '32px 32px' }}
          />
          {/* Twinkling star details next to moon */}
          <path d="M48,15 L49,18 L52,19 L49,20 L48,23 L47,20 L44,19 L47,18 Z" fill="#fff" opacity="0.8" className="svg-sun" style={{ animationDuration: '3s' }} />
          <path d="M16,48 L17,50 L19,51 L17,52 L16,54 L15,52 L13,51 L15,50 Z" fill="#fff" opacity="0.6" className="svg-sun" style={{ animationDuration: '4s' }} />
        </svg>
      );

    case 'sun-cloud':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cfd8dc" />
            </linearGradient>
          </defs>
          {/* Animated Sun in background */}
          <g style={{ transform: 'translate(-8px, -8px)' }}>
            <circle cx="32" cy="32" r="9" fill="#ffb300" stroke="#ff6f00" strokeWidth="1" className="svg-sun" />
            <g className="svg-sun" stroke="#ff8f00" strokeWidth="1.5" strokeLinecap="round">
              <line x1="32" y1="18" x2="32" y2="14" />
              <line x1="32" y1="46" x2="32" y2="50" />
              <line x1="18" y1="32" x2="14" y2="32" />
              <line x1="46" y1="32" x2="50" y2="32" />
            </g>
          </g>
          {/* Animated Cloud in foreground */}
          <path 
            className="svg-cloud"
            d="M44,44 C48.4,44 52,40.4 52,36 C52,31.9 49,28.6 45,28.1 C43.8,22.4 38.8,18 32,18 C26.3,18 21.6,21.2 19.8,25.9 C15.9,26.7 13,30.1 13,34 C13,39.5 17.5,44 23,44 Z" 
            fill="url(#cloud-grad)" 
            stroke="#b0bec5" 
            strokeWidth="1.5" 
          />
        </svg>
      );

    case 'moon-cloud':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#b0bec5" />
            </linearGradient>
            <linearGradient id="moon-mini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e3f2fd" />
              <stop offset="100%" stopColor="#90caf9" />
            </linearGradient>
          </defs>
          {/* Moon in background */}
          <path 
            d="M36,26 C28.3,26 22,19.7 22,12 C22,9.1 22.9,6.4 24.4,4.1 C19.2,5.7 15.7,10.6 15.7,16.4 C15.7,24.1 21.9,30.3 29.6,30.3 C34.7,30.3 39.1,27.5 41.4,23.4 C39.8,25 38,26 36,26 Z" 
            fill="url(#moon-mini-grad)" 
            stroke="#64b5f6" 
            strokeWidth="0.8" 
            style={{ transform: 'translate(4px, 4px) rotate(-10deg)' }}
          />
          {/* Cloud in foreground */}
          <path 
            className="svg-cloud"
            d="M44,44 C48.4,44 52,40.4 52,36 C52,31.9 49,28.6 45,28.1 C43.8,22.4 38.8,18 32,18 C26.3,18 21.6,21.2 19.8,25.9 C15.9,26.7 13,30.1 13,34 C13,39.5 17.5,44 23,44 Z" 
            fill="url(#cloud-grad)" 
            stroke="#b0bec5" 
            strokeWidth="1.5" 
          />
        </svg>
      );

    case 'cloudy-part':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="cloud-part-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cfd8dc" />
            </linearGradient>
            <linearGradient id="sun-mini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb300" />
              <stop offset="100%" stopColor="#ff8f00" />
            </linearGradient>
          </defs>
          {/* Tiny sun peeking */}
          <circle cx="20" cy="20" r="7" fill="url(#sun-mini-grad)" className="svg-sun" />
          <path 
            className="svg-cloud"
            d="M44,46 C48.4,46 52,42.4 52,38 C52,33.9 49,30.6 45,30.1 C43.8,24.4 38.8,20 32,20 C26.3,20 21.6,23.2 19.8,27.9 C15.9,28.7 13,32.1 13,36 C13,41.5 17.5,46 23,46 Z" 
            fill="url(#cloud-part-grad)" 
            stroke="#b0bec5" 
            strokeWidth="1.5" 
          />
        </svg>
      );

    case 'cloudy':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="back-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cfd8dc" />
              <stop offset="100%" stopColor="#90a4ae" />
            </linearGradient>
            <linearGradient id="front-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#eceff1" />
            </linearGradient>
          </defs>
          {/* Back Cloud */}
          <path 
            className="svg-cloud"
            style={{ animationDuration: '6s', transform: 'scale(0.85) translate(8px, 2px)' }}
            d="M44,44 C48.4,44 52,40.4 52,36 C52,31.9 49,28.6 45,28.1 C43.8,22.4 38.8,18 32,18 C26.3,18 21.6,21.2 19.8,25.9 C15.9,26.7 13,30.1 13,34 C13,39.5 17.5,44 23,44 Z" 
            fill="url(#back-cloud)" 
            stroke="#78909c" 
            strokeWidth="1" 
          />
          {/* Front Cloud */}
          <path 
            className="svg-cloud"
            d="M40,48 C44,48 47.3,44.7 47.3,40.7 C47.3,37 44.5,33.9 40.8,33.5 C39.7,28.3 35.1,24.3 28.9,24.3 C23.7,24.3 19.4,27.2 17.8,31.5 C14.2,32.2 11.5,35.3 11.5,38.9 C11.5,43.9 15.6,48 20.6,48 Z" 
            fill="url(#front-cloud)" 
            stroke="#b0bec5" 
            strokeWidth="1.5" 
          />
        </svg>
      );

    case 'fog':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="fog-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#eceff1" />
              <stop offset="100%" stopColor="#b0bec5" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#fog-cloud)" 
            stroke="#90a4ae" 
            strokeWidth="1.2" 
          />
          {/* Fog lines */}
          <g stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8">
            <line x1="16" y1="44" x2="48" y2="44" className="svg-cloud" style={{ animationDuration: '3s' }} />
            <line x1="12" y1="49" x2="44" y2="49" className="svg-cloud" style={{ animationDuration: '4.5s', animationDirection: 'reverse' }} />
            <line x1="20" y1="54" x2="52" y2="54" className="svg-cloud" style={{ animationDuration: '3.5s' }} />
          </g>
        </svg>
      );

    case 'drizzle':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="drizzle-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cfd8dc" />
              <stop offset="100%" stopColor="#78909c" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,40 C48.4,40 52,36.4 52,32 C52,27.9 49,24.6 45,24.1 C43.8,18.4 38.8,14 32,14 C26.3,14 21.6,17.2 19.8,21.9 C15.9,22.7 13,26.1 13,30 C13,35.5 17.5,40 23,40 Z" 
            fill="url(#drizzle-cloud)" 
            stroke="#607d8b" 
            strokeWidth="1.5" 
          />
          {/* Light rain drops */}
          <g fill="#80deea" className="svg-rain-drop" stroke="none">
            <ellipse cx="22" cy="46" rx="1.5" ry="3" />
            <ellipse cx="32" cy="49" rx="1.5" ry="3" style={{ animationDelay: '0.4s' }} />
            <ellipse cx="42" cy="46" rx="1.5" ry="3" style={{ animationDelay: '0.8s' }} />
          </g>
        </svg>
      );

    case 'rain':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="rain-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#90a4ae" />
              <stop offset="100%" stopColor="#546e7a" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#rain-cloud)" 
            stroke="#455a64" 
            strokeWidth="1.5" 
          />
          {/* Dripping Rain Drops */}
          <g stroke="#00b0ff" strokeWidth="2" strokeLinecap="round" className="svg-rain-drop">
            <line x1="22" y1="42" x2="19" y2="49" />
            <line x1="32" y1="45" x2="29" y2="52" style={{ animationDelay: '0.5s' }} />
            <line x1="42" y1="42" x2="39" y2="49" style={{ animationDelay: '0.2s' }} />
          </g>
        </svg>
      );

    case 'rain-heavy':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="rain-heavy-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#607d8b" />
              <stop offset="100%" stopColor="#37474f" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#rain-heavy-cloud)" 
            stroke="#263238" 
            strokeWidth="1.5" 
          />
          {/* Heavy slanted rain lines */}
          <g stroke="#29b6f6" strokeWidth="2.5" strokeLinecap="round" className="svg-rain-drop" style={{ animationDuration: '0.8s' }}>
            <line x1="20" y1="42" x2="15" y2="52" />
            <line x1="28" y1="44" x2="23" y2="54" style={{ animationDelay: '0.3s' }} />
            <line x1="36" y1="44" x2="31" y2="54" style={{ animationDelay: '0.1s' }} />
            <line x1="44" y1="42" x2="39" y2="52" style={{ animationDelay: '0.5s' }} />
          </g>
        </svg>
      );

    case 'snow':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="snow-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#eceff1" />
              <stop offset="100%" stopColor="#b0bec5" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#snow-cloud)" 
            stroke="#90a4ae" 
            strokeWidth="1.5" 
          />
          {/* Snow flakes */}
          <g fill="#e0f7fa" className="svg-snow-flake">
            {/* Flake 1 */}
            <circle cx="22" cy="45" r="2.5" />
            {/* Flake 2 */}
            <circle cx="32" cy="48" r="2" style={{ animationDelay: '1.5s', animationDuration: '4s' }} />
            {/* Flake 3 */}
            <circle cx="42" cy="45" r="2.5" style={{ animationDelay: '0.8s', animationDuration: '6s' }} />
          </g>
        </svg>
      );

    case 'snow-heavy':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="snow-heavy-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cfd8dc" />
              <stop offset="100%" stopColor="#90a4ae" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#snow-heavy-cloud)" 
            stroke="#78909c" 
            strokeWidth="1.5" 
          />
          {/* Heavy Snow particles */}
          <g fill="#ffffff" className="svg-snow-flake" style={{ animationDuration: '3s' }}>
            <circle cx="20" cy="44" r="3.2" />
            <circle cx="28" cy="48" r="2.2" style={{ animationDelay: '0.5s' }} />
            <circle cx="36" cy="43" r="3.2" style={{ animationDelay: '1.2s' }} />
            <circle cx="44" cy="47" r="2.2" style={{ animationDelay: '0.8s' }} />
          </g>
        </svg>
      );

    case 'thunderstorm':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="storm-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#455a64" />
              <stop offset="100%" stopColor="#1c313a" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#storm-cloud)" 
            stroke="#1c313a" 
            strokeWidth="1.5" 
          />
          {/* Lightning Bolt */}
          <polygon 
            points="30,36 24,47 29,47 27,56 36,44 30,44" 
            fill="#ffd600" 
            stroke="#ffab00" 
            strokeWidth="1"
            className="svg-sun"
            style={{ 
              animationName: 'twinkle', 
              animationDuration: '1.5s', 
              transformOrigin: '30px 46px' 
            }} 
          />
          {/* Light rain drops alongside */}
          <g stroke="#00b0ff" strokeWidth="1.5" strokeLinecap="round" className="svg-rain-drop">
            <line x1="19" y1="44" x2="17" y2="49" />
            <line x1="43" y1="44" x2="41" y2="49" style={{ animationDelay: '0.5s' }} />
          </g>
        </svg>
      );

    case 'thunderstorm-hail':
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id="storm-hail-cloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#37474f" />
              <stop offset="100%" stopColor="#102027" />
            </linearGradient>
          </defs>
          <path 
            className="svg-cloud"
            d="M44,38 C48.4,38 52,34.4 52,30 C52,25.9 49,22.6 45,22.1 C43.8,16.4 38.8,12 32,12 C26.3,12 21.6,15.2 19.8,19.9 C15.9,20.7 13,24.1 13,28 C13,33.5 17.5,38 23,38 Z" 
            fill="url(#storm-hail-cloud)" 
            stroke="#102027" 
            strokeWidth="1.5" 
          />
          {/* Lightning Bolt */}
          <polygon 
            points="28,36 23,45 27,45 25,53 33,42 28,42" 
            fill="#ffd600" 
            stroke="#ffab00" 
            strokeWidth="0.8"
            className="svg-sun"
            style={{ 
              animationName: 'twinkle', 
              animationDuration: '1.2s', 
              transformOrigin: '28px 44px' 
            }} 
          />
          {/* Falling Hail elements (small white dots) and Rain */}
          <g fill="#ffffff" className="svg-snow-flake" style={{ animationDuration: '3s' }}>
            <circle cx="17" cy="46" r="1.5" />
            <circle cx="39" cy="47" r="1.5" style={{ animationDelay: '0.6s' }} />
          </g>
          <g stroke="#00b0ff" strokeWidth="2" strokeLinecap="round" className="svg-rain-drop" style={{ animationDuration: '0.9s' }}>
            <line x1="33" y1="47" x2="31" y2="52" style={{ animationDelay: '0.3s' }} />
          </g>
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <circle cx="32" cy="32" r="12" fill="#ffb300" />
        </svg>
      );
  }
};

export default WeatherIcon;
