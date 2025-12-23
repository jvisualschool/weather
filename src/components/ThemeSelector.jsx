import { useTheme } from '../contexts/ThemeContext'
import './ThemeSelector.css'

const ThemeSelector = () => {
  const { theme, setTheme } = useTheme()

  const themes = [
    { id: 'pixel-gui', name: '픽셀 GUI', year: '1984' },
    { id: '16color', name: '16색 데스크톱', year: '1986' },
    { id: 'platinum', name: '플래티넘 3D', year: '1997' },
    { id: 'aqua', name: '아쿠아 UI', year: '2001' },
    { id: 'skeuomorphism', name: '스큐어모피즘', year: '2007' },
    { id: 'flat', name: '플랫 디자인', year: '2012' },
    { id: 'material', name: '메터리얼 디자인', year: '2014' },
    { id: 'dark-monoline', name: '다크 모노라인', year: '2019' },
    { id: 'glassmorphism', name: '글래스모피즘', year: '2020' },
    { id: 'neubrutalism', name: '뉴브루탈리즘', year: '2021' },
    { id: 'liquid-glass', name: '리퀴드 글래스', year: '2025' }
  ]

  return (
    <div className="theme-selector">
      <div className="theme-tabs">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`theme-tab ${theme === t.id ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setTheme(t.id);
            }}
            title={`${t.name} (${t.year})`}
          >
            <span className="theme-name">{t.name}</span>
            <span className="theme-year">{t.year}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ThemeSelector

