import React, { useMemo } from 'react';

/**
 * BackgroundEffects Component
 * Generates ambient particle animations in the background depending on current weather.
 */
const BackgroundEffects = ({ bgClass }) => {
  // Memoize random positions so they don't shift on every state update (e.g. unit toggle)
  const effects = useMemo(() => {
    const starCount = 30;
    const rainCount = 25;
    const snowCount = 20;
    const cloudCount = 3;

    return {
      stars: Array.from({ length: starCount }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 80}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 2 + 1}px`,
        delay: `${Math.random() * 3}s`,
        duration: `${Math.random() * 3 + 2}s`
      })),
      rain: Array.from({ length: rainCount }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `-${Math.random() * 20}%`,
        delay: `${Math.random() * 1.5}s`,
        duration: `${Math.random() * 0.8 + 0.8}s`,
        opacity: Math.random() * 0.4 + 0.3
      })),
      snow: Array.from({ length: snowCount }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `-${Math.random() * 10}%`,
        size: `${Math.random() * 4 + 2}px`,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 4 + 4}s`
      })),
      clouds: Array.from({ length: cloudCount }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 30 + 5}%`,
        width: `${Math.random() * 150 + 150}px`,
        height: `${Math.random() * 60 + 60}px`,
        delay: `${i * -20}s`,
        opacity: Math.random() * 0.12 + 0.08
      }))
    };
  }, []);

  const isNight = bgClass.includes('night');
  const isRain = bgClass === 'rainy';
  const isStorm = bgClass === 'stormy';
  const isSnow = bgClass === 'snowy';
  const isCloudy = bgClass.includes('cloudy');

  return (
    <div className="ambient-overlay">
      {/* 1. Starry Night */}
      {isNight && (
        <div className="star-container">
          {effects.stars.map((star) => (
            <div
              key={star.id}
              className="star"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </div>
      )}

      {/* 2. Floating Clouds */}
      {(isCloudy || isRain || isStorm || isSnow) && (
        <>
          {effects.clouds.map((cloud) => (
            <div
              key={cloud.id}
              className="cloud-particle"
              style={{
                top: cloud.top,
                width: cloud.width,
                height: cloud.height,
                animationDelay: cloud.delay,
                opacity: cloud.opacity
              }}
            />
          ))}
        </>
      )}

      {/* 3. Raindrops */}
      {(isRain || isStorm) && (
        <div className="rain-container">
          {effects.rain.map((drop) => (
            <div
              key={drop.id}
              className="rain-drop"
              style={{
                left: drop.left,
                top: drop.top,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
                opacity: drop.opacity
              }}
            />
          ))}
        </div>
      )}

      {/* 4. Snowflakes */}
      {isSnow && (
        <div className="snow-container">
          {effects.snow.map((flake) => (
            <div
              key={flake.id}
              className="snow-flake"
              style={{
                left: flake.left,
                top: flake.top,
                width: flake.size,
                height: flake.size,
                animationDelay: flake.delay,
                animationDuration: flake.duration
              }}
            />
          ))}
        </div>
      )}

      {/* 5. Lightning Flash (for Storms) */}
      {isStorm && <div className="lightning-flash" />}
    </div>
  );
};

export default BackgroundEffects;
