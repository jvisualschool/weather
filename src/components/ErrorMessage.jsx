import { AlertTriangle } from 'lucide-react'
import './ErrorMessage.css'

const ErrorMessage = ({ message }) => {
  const isApiKeyNotSet = message === 'API_KEY_NOT_SET'
  
  return (
    <div className="error-container">
      <div className="error-card">
        <div className="error-icon">
          <AlertTriangle size={64} />
        </div>
        <h2>오류 발생</h2>
        <p>{isApiKeyNotSet ? 'OpenWeatherMap API 키가 설정되지 않았습니다.' : message}</p>
        {isApiKeyNotSet && (
          <div className="error-instructions">
            <h3>설정 방법:</h3>
            <ol>
              <li>OpenWeatherMap에서 무료 API 키를 발급받으세요: <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">https://openweathermap.org/api</a></li>
              <li>프로젝트 루트에 <code>.env</code> 파일을 생성하세요</li>
              <li><code>.env</code> 파일에 다음을 추가하세요:<br />
                <code>VITE_WEATHER_API_KEY=your_api_key_here</code>
              </li>
              <li>개발 서버를 재시작하세요 (Ctrl+C로 중지 후 <code>npm run dev</code> 다시 실행)</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage

