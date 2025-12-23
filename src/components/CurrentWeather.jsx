import { MapPin } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import './CurrentWeather.css'

const CurrentWeather = ({ data }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="current-weather card">
      <div className="current-weather-header">
        <h2>현재 날씨</h2>
        <div className="location">
          <MapPin className="location-icon" size={16} />
          서울특별시
        </div>
      </div>

      <div className="current-weather-main">
        <div className="temperature-section">
          <div className="temperature">
            {Math.round(data.main.temp)}°
          </div>
          <div className="weather-info">
            <div className="weather-description">
              {data.weather[0].description}
            </div>
            <div className="feels-like">
              체감온도 {Math.round(data.main.feels_like)}°
            </div>
          </div>
        </div>

        <div className="weather-icon">
          <WeatherIcon
            code={data.weather[0].icon}
            size={120}
            className="main-icon"
          />
        </div>
      </div>

      <div className="current-weather-footer">
        <div className="temp-range">
          <span className="temp-high">최고 {Math.round(data.main.temp_max)}°</span>
          <span className="temp-low">최저 {Math.round(data.main.temp_min)}°</span>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather

