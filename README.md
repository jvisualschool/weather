# 🌤️ 테마 날씨 대시보드

11가지 디자인 테마로 즐기는 인터랙티브 날씨 대시보드

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![OpenWeather](https://img.shields.io/badge/OpenWeather-E96E50?style=for-the-badge&logo=openweather&logoColor=white)](https://openweathermap.org)

## 🚀 라이브 데모

**[👉 지금 바로 체험하기](https://jvibeschool.org/WEATHER/)**

## 🎨 주요 기능

### 🎭 11가지 디자인 테마
각 테마는 디자인 역사의 중요한 순간을 재현합니다:

1. **픽셀 GUI (1984)** - 매킨토시 스타일의 레트로 픽셀 디자인
2. **16색 데스크톱 (1986)** - 애플 IIgs의 비비드한 16색 팔레트
3. **플래티넘 3D (1997)** - 맥 OS 8의 입체적인 그라데이션
4. **아쿠아 UI (2001)** - 맥 OS X의 투명하고 유려한 디자인
5. **스큐어모피즘 (2007)** - iOS 6의 현실적인 질감 표현
6. **플랫 디자인 (2012)** - 윈도우 8의 미니멀한 접근
7. **메터리얼 디자인 (2014)** - 구글의 종이 은유 디자인
8. **다크 모노라인 (2019)** - 모던 다크모드의 정수
9. **글래스모피즘 (2020)** - 맥OS 빅서의 블러 효과
10. **뉴브루탈리즘 (2021)** - 피그마의 대담한 디자인
11. **리퀴드 글래스 (2025)** - 미래지향적 유동적 디자인

### 🌍 30개 주요 도시 지원
대한민국의 인구 기준 상위 30개 도시의 실시간 날씨 정보를 제공합니다.

### 📊 상세한 날씨 정보
- **현재 날씨**: 온도, 체감온도, 날씨 상태, 최고/최저 기온
- **상세 정보**: 습도, 기압, 풍속, 가시거리
- **시간별 예보**: 24시간 예보 (3시간 간격)
- **주간 예보**: 7일간의 날씨 예측

### 🎯 테마별 맞춤 아이콘
각 테마에 어울리는 날씨 아이콘 스타일:
- 픽셀/16색: 두꺼운 테두리와 강한 그림자
- 아쿠아/글래스: 부드러운 글로우 효과
- 뉴브루탈리즘: 강렬한 오프셋 그림자
- 리퀴드 글래스: 몽환적인 블러 효과

### 📱 완벽한 반응형 디자인
- 데스크톱, 태블릿, 모바일 모두 최적화
- 모바일 Safe Area 지원 (노치 대응)
- 터치 친화적인 인터페이스

## 🚀 시작하기

### 필수 요구사항
- Node.js 16.0 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 저장소 클론
git clone [repository-url]

# 디렉토리 이동
cd 7.\ WEATHER_서울날씨\ 11스타일

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

### 환경 설정

`.env` 파일을 생성하고 OpenWeatherMap API 키를 설정하세요:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

API 키는 [OpenWeatherMap](https://openweathermap.org/api)에서 무료로 발급받을 수 있습니다.

## 🏗️ 기술 스택

- **Frontend Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **HTTP Client**: Axios 1.6
- **Icons**: Lucide React
- **API**: OpenWeatherMap API
- **Styling**: Vanilla CSS with CSS Variables

## 📁 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── CurrentWeather.jsx
│   ├── WeatherDetails.jsx
│   ├── HourlyForecast.jsx
│   ├── DailyForecast.jsx
│   ├── ThemeSelector.jsx
│   └── WeatherIcon.jsx
├── contexts/           # React Context
│   └── ThemeContext.jsx
├── services/           # API 서비스
│   └── weatherApi.js
├── styles/            # 글로벌 스타일
│   └── themes.css
└── App.jsx            # 메인 앱 컴포넌트
```

## 🎨 테마 시스템

테마는 CSS Variables를 활용하여 구현되었습니다:

```css
[data-theme="theme-name"] {
  --bg-primary: #color;
  --text-primary: #color;
  --card-bg: #color;
  --border-color: #color;
  --shadow: shadow-value;
  /* ... */
}
```

각 테마는 독립적인 색상 팔레트, 그림자, 테두리 스타일을 가지고 있습니다.

## 🌐 배포

이 프로젝트는 다음 주소에서 확인할 수 있습니다:
**[https://jvibeschool.org/WEATHER/](https://jvibeschool.org/WEATHER/)**

## 📝 라이선스

이 프로젝트는 개인 포트폴리오 목적으로 제작되었습니다.

## 👨‍💻 제작자

**Jinho Jung**
- Website: [https://jvibeschool.com/](https://jvibeschool.com/)
- 제작 시기: 2026.1

## 🙏 감사의 말

- [OpenWeatherMap](https://openweathermap.org/) - 날씨 데이터 API 제공
- [Lucide](https://lucide.dev/) - 아름다운 아이콘 라이브러리
- [Shields.io](https://shields.io/) - 멋진 배지 생성 도구

---

⭐ 이 프로젝트가 마음에 드셨다면 Star를 눌러주세요!
