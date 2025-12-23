import { Droplet } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import './DailyForecast.css'

const DailyForecast = ({ data }) => {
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
      return date.toLocaleDateString('ko-KR', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      })
    }
  }

  // 일별 예보 그룹화 (같은 날짜의 데이터를 합침)
  const groupedByDate = {}
  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString()
    if (!groupedByDate[date]) {
      groupedByDate[date] = []
    }
    groupedByDate[date].push(item)
  })

  // 각 날짜별로 최고/최저 온도 및 날씨 정보 추출
  const dailyData = Object.entries(groupedByDate)
    .slice(0, 7)
    .map(([date, items]) => {
      const temps = items.map(item => item.main.temp)
      const maxTemp = Math.max(...temps)
      const minTemp = Math.min(...temps)

      // 가장 빈번한 날씨 상태 선택
      const weatherCounts = {}
      items.forEach(item => {
        const desc = item.weather[0].description
        weatherCounts[desc] = (weatherCounts[desc] || 0) + 1
      })
      const mostCommonWeather = Object.entries(weatherCounts)
        .sort((a, b) => b[1] - a[1])[0][0]

      const weatherItem = items.find(item => item.weather[0].description === mostCommonWeather)

      // 강수 확률 평균
      const avgPop = items.reduce((sum, item) => sum + (item.pop || 0), 0) / items.length

      return {
        date: new Date(date),
        timestamp: items[0].dt,
        maxTemp: Math.round(maxTemp),
        minTemp: Math.round(minTemp),
        icon: weatherItem.weather[0].icon,
        description: mostCommonWeather,
        pop: Math.round(avgPop * 100),
        humidity: Math.round(items.reduce((sum, item) => sum + item.main.humidity, 0) / items.length)
      }
    })
    .sort((a, b) => a.date - b.date)

  return (
    <div className="daily-forecast card">
      <h2>일주일 예보</h2>
      <div className="daily-list">
        {dailyData.map((day, index) => (
          <div key={index} className="daily-item">
            <div className="daily-date">
              {formatDate(day.timestamp)}
            </div>
            <div className="daily-weather">
              <WeatherIcon code={day.icon} size={40} className="daily-icon" />
              <div className="daily-description">
                {day.description}
              </div>
            </div>
            <div className="daily-temps">
              <span className="daily-max">{day.maxTemp}°</span>
              <span className="daily-min">{day.minTemp}°</span>
            </div>
            <div className="daily-info">
              {day.pop > 0 && (
                <span className="daily-pop">
                  <Droplet size={12} />
                  <span>{day.pop}%</span>
                </span>
              )}
              <span className="daily-humidity">
                <Droplet size={12} />
                <span>{day.humidity}%</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DailyForecast

