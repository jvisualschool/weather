import { useState, useEffect } from 'react'
import { getCurrentWeather, getHourlyForecast, getDailyForecast, CITIES } from '../services/weatherApi'
import CurrentWeather from './CurrentWeather'
import HourlyForecast from './HourlyForecast'
import DailyForecast from './DailyForecast'
import WeatherDetails from './WeatherDetails'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import ThemeSelector from './ThemeSelector'
import './WeatherDashboard.css'

const WeatherDashboard = () => {
  const [currentWeather, setCurrentWeather] = useState(null)
  const [hourlyForecast, setHourlyForecast] = useState(null)
  const [dailyForecast, setDailyForecast] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCity, setSelectedCity] = useState(CITIES[0])

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true)
        setError(null)

        const [current, hourly, daily] = await Promise.all([
          getCurrentWeather(selectedCity.lat, selectedCity.lon),
          getHourlyForecast(selectedCity.lat, selectedCity.lon),
          getDailyForecast(selectedCity.lat, selectedCity.lon)
        ])

        setCurrentWeather(current)
        setHourlyForecast(hourly)
        setDailyForecast(daily)
      } catch (err) {
        if (err.message === 'API_KEY_NOT_SET') {
          setError('API_KEY_NOT_SET')
        } else if (err.response?.status === 401) {
          setError('API 키가 유효하지 않습니다. OpenWeatherMap에서 발급받은 API 키를 확인해주세요.')
        } else if (err.response?.status === 429) {
          setError('API 호출 한도를 초과했습니다. 잠시 후 다시 시도해주세요.')
        } else {
          setError('날씨 데이터를 불러오는 중 오류가 발생했습니다. 네트워크 연결을 확인해주세요.')
        }
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchWeatherData()

    // 10분마다 데이터 갱신
    const interval = setInterval(fetchWeatherData, 600000)

    return () => clearInterval(interval)
  }, [selectedCity])

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (!currentWeather || !hourlyForecast || !dailyForecast) {
    return <ErrorMessage message="날씨 데이터를 불러올 수 없습니다." />
  }

  const handleCityChange = (e) => {
    const city = CITIES.find(c => c.name === e.target.value)
    if (city) setSelectedCity(city)
  }

  return (
    <div className="weather-dashboard">
      <ThemeSelector />
      <header className="dashboard-header">
        <div className="title-section">
          <div className="city-select-wrapper">
            <select
              value={selectedCity.name}
              onChange={handleCityChange}
              className="city-select"
            >
              {CITIES.map(city => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
          <h1>날씨 대시보드</h1>
        </div>
        <p className="last-updated">
          마지막 업데이트: {new Date().toLocaleString('ko-KR')}
        </p>
      </header>

      <div className="dashboard-content">
        <div className="main-section">
          <CurrentWeather data={currentWeather} />
          <WeatherDetails data={currentWeather} />
        </div>

        <div className="forecast-section">
          <HourlyForecast data={hourlyForecast} />
          <DailyForecast data={dailyForecast} />
        </div>
      </div>

      <footer className="dashboard-footer">
        <div className="footer-content">
          <div className="tech-stack">
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
              <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
            </a>
            <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
              <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
            </a>
            <a href="https://axios-http.com" target="_blank" rel="noopener noreferrer">
              <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios" />
            </a>
            <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">
              <img src="https://img.shields.io/badge/OpenWeather-E96E50?style=for-the-badge&logo=openweather&logoColor=white" alt="OpenWeather" />
            </a>
          </div>
          <div className="footer-info">
            <p>
              사용 API: <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">OpenWeatherMap API</a>
              <span className="separator">|</span>
              제작자: <a href="https://jvibeschool.com/" target="_blank" rel="noopener noreferrer">Jinho Jung</a>
              <span className="separator">|</span>
              2026.1
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default WeatherDashboard

