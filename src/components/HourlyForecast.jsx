import { useState } from 'react'
import { Droplet, Wind } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import './HourlyForecast.css'

const HourlyForecast = ({ data }) => {
  const [showAll, setShowAll] = useState(false)

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000)
    const hours = date.getHours()
    return `${hours}시`
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return '오늘'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '내일'
    } else {
      return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
    }
  }

  // 24시간 예보 (3시간 간격, 8개)
  const hourlyData = data.list.slice(0, showAll ? 24 : 8).map((item, index) => ({
    time: formatTime(item.dt),
    date: formatDate(item.dt),
    temp: Math.round(item.main.temp),
    icon: item.weather[0].icon,
    description: item.weather[0].description,
    pop: Math.round(item.pop * 100), // 강수 확률
    humidity: item.main.humidity,
    windSpeed: item.wind?.speed || 0
  }))

  return (
    <div className="hourly-forecast card">
      <div className="forecast-header">
        <h2>시간별 예보</h2>
        <button
          className="toggle-button"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? '간략히 보기' : '전체 보기'}
        </button>
      </div>

      <div className="hourly-scroll">
        {hourlyData.map((hour, index) => (
          <div key={index} className="hourly-item">
            <div className="hourly-time">
              {index === 0 ? '지금' : hour.time}
            </div>
            {index === 0 && (
              <div className="hourly-date">{hour.date}</div>
            )}
            {index > 0 && hourlyData[index - 1].date !== hour.date && (
              <div className="hourly-date">{hour.date}</div>
            )}
            <div className="hourly-icon">
              <WeatherIcon code={hour.icon} size={40} />
            </div>
            <div className="hourly-temp">{hour.temp}°</div>
            <div className="hourly-details">
              {hour.pop > 0 && (
                <div className="hourly-pop">
                  <Droplet size={12} />
                  <span>{hour.pop}%</span>
                </div>
              )}
              <div className="hourly-wind">
                <Wind size={12} />
                <span>{hour.windSpeed.toFixed(1)}m/s</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HourlyForecast

