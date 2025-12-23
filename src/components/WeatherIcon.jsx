import React from 'react';
import {
    Sun,
    Cloud,
    CloudRain,
    CloudLightning,
    CloudSnow,
    CloudDrizzle,
    CloudFog,
    Moon,
    CloudSun,
    CloudMoon
} from 'lucide-react';

const WeatherIcon = ({ code, size = 24, className = "" }) => {
    // Map OpenWeather codes to Lucide icons
    const getIcon = () => {
        if (!code) return <Cloud size={size} className={className} />;

        const id = code;

        // Clear sky
        if (id === '01d') return <Sun size={size} className={className} />;
        if (id === '01n') return <Moon size={size} className={className} />;

        // Few clouds
        if (id === '02d') return <CloudSun size={size} className={className} />;
        if (id === '02n') return <CloudMoon size={size} className={className} />;

        // Scattered/Broken clouds
        if (id === '03d' || id === '03n' || id === '04d' || id === '04n') {
            return <Cloud size={size} className={className} />;
        }

        // Shower rain
        if (id === '09d' || id === '09n') return <CloudDrizzle size={size} className={className} />;

        // Rain
        if (id === '10d' || id === '10n') return <CloudRain size={size} className={className} />;

        // Thunderstorm
        if (id === '11d' || id === '11n') return <CloudLightning size={size} className={className} />;

        // Snow
        if (id === '13d' || id === '13n') return <CloudSnow size={size} className={className} />;

        // Mist/Fog
        if (id === '50d' || id === '50n') return <CloudFog size={size} className={className} />;

        return <Cloud size={size} className={className} />;
    };

    return <div className={`weather-icon-wrapper ${className}`}>{getIcon()}</div>;
};

export default WeatherIcon;
