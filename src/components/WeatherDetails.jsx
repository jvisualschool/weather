import { Droplet, Gauge, Wind, Compass, Eye, Sunrise, Sunset, Cloud } from 'lucide-react'
import './WeatherDetails.css'

const WeatherDetails = ({ data }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getWindDirection = (degrees) => {
    const directions = ['북', '북동', '동', '남동', '남', '남서', '서', '북서']
    return directions[Math.round(degrees / 45) % 8]
  }

  const details = [
    {
      label: '습도',
      value: `${data.main.humidity}%`,
      icon: Droplet
    },
    {
      label: '기압',
      value: `${data.main.pressure} hPa`,
      icon: Gauge
    },
    {
      label: '풍속',
      value: `${data.wind?.speed || 0} m/s`,
      icon: Wind
    },
    {
      label: '풍향',
      value: data.wind?.deg ? getWindDirection(data.wind.deg) : '정보 없음',
      icon: Compass
    },
    {
      label: '가시거리',
      value: `${(data.visibility / 1000).toFixed(1)} km`,
      icon: Eye
    },
    {
      label: '일출',
      value: formatTime(data.sys.sunrise),
      icon: Sunrise
    },
    {
      label: '일몰',
      value: formatTime(data.sys.sunset),
      icon: Sunset
    },
    {
      label: '구름',
      value: `${data.clouds?.all || 0}%`,
      icon: Cloud
    }
  ]

  return (
    <div className="weather-details card">
      <h2>상세 정보</h2>
      <div className="details-grid">
        {details.map((detail, index) => {
          const IconComponent = detail.icon
          return (
            <div key={index} className="detail-item">
              <div className="detail-icon">
                <IconComponent size={24} />
              </div>
              <div className="detail-content">
                <div className="detail-label">{detail.label}</div>
                <div className="detail-value">{detail.value}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WeatherDetails

