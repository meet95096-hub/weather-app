import React, { useState, useEffect, useRef } from 'react';

/**
 * SearchBar Component
 * Deals with location text input, autocomplete suggestions from Geocoding API,
 * and Geolocation search.
 */
const SearchBar = ({ onSelectLocation, onLocateMe }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  // Debouncing geocoding query
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            query
          )}&count=6&language=en&format=json`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch search suggestions');
        }
        const data = await response.json();
        setSuggestions(data.results || []);
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
        setError('Error fetching cities');
      } finally {
        setLoading(false);
      }
    }, 450); // 450ms debounce delay

    return () => clearTimeout(delayDebounce);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item) => {
    const locationName = `${item.name}${item.admin1 ? `, ${item.admin1}` : ''}, ${item.country}`;
    onSelectLocation({
      name: locationName,
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone
    });
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
  };

  const handleLocateMeClick = () => {
    onLocateMe();
  };

  return (
    <div className="search-container" ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            className="glass-input"
            style={{ width: '100%', paddingRight: loading ? '40px' : '20px' }}
            placeholder="Search for cities..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length >= 2 && setShowDropdown(true)}
          />
          {loading && (
            <div
              className="skeleton"
              style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '16px',
                height: '16px',
                borderRadius: '50%'
              }}
            />
          )}
        </div>
        <button
          className="glass-button"
          onClick={handleLocateMeClick}
          title="Use current location"
          style={{ width: '50px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
          </svg>
        </button>
      </div>

      {showDropdown && suggestions.length > 0 && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            zIndex: 100,
            overflow: 'hidden',
            maxHeight: '300px',
            overflowY: 'auto',
            padding: '5px'
          }}
        >
          {suggestions.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              style={{
                padding: '12px 16px',
                cursor: 'pointer',
                borderRadius: '12px',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'var(--text-primary)'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontWeight: 600, fontSize: '15px' }}>{item.name}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginLeft: '6px' }}>
                  {item.admin1 ? `${item.admin1}, ` : ''}
                  {item.country}
                </span>
              </div>
              {item.country_code && (
                <span style={{ fontSize: '12px', opacity: 0.8, fontWeight: 500, textTransform: 'uppercase' }}>
                  {item.country_code}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {showDropdown && query.trim().length >= 2 && suggestions.length === 0 && !loading && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            zIndex: 100,
            padding: '15px 20px',
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}
        >
          No cities found. Try another search.
        </div>
      )}
    </div>
  );
};

export default SearchBar;
