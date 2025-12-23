import { ThemeProvider } from './contexts/ThemeContext'
import WeatherDashboard from './components/WeatherDashboard'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <WeatherDashboard />
      </div>
    </ThemeProvider>
  )
}

export default App

