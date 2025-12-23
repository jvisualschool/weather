import './LoadingSpinner.css'

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>날씨 정보를 불러오는 중...</p>
    </div>
  )
}

export default LoadingSpinner

