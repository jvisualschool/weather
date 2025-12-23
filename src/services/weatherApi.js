import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export const CITIES = [
  { name: '고양', lat: 37.6584, lon: 126.8320 },
  { name: '광주', lat: 35.1595, lon: 126.8526 },
  { name: '구미', lat: 36.1194, lon: 128.3441 },
  { name: '김해', lat: 35.2335, lon: 128.8810 },
  { name: '김포', lat: 37.6152, lon: 126.7156 },
  { name: '남양주', lat: 37.6360, lon: 127.2165 },
  { name: '대구', lat: 35.8714, lon: 128.6014 },
  { name: '대전', lat: 36.3504, lon: 127.3845 },
  { name: '부천', lat: 37.4841, lon: 126.7828 },
  { name: '부산', lat: 35.1796, lon: 129.0756 },
  { name: '성남', lat: 37.4200, lon: 127.1267 },
  { name: '서울', lat: 37.5665, lon: 126.9780 },
  { name: '수원', lat: 37.2636, lon: 127.0286 },
  { name: '시흥', lat: 37.3801, lon: 126.8029 },
  { name: '안산', lat: 37.3219, lon: 126.8308 },
  { name: '안양', lat: 37.3943, lon: 126.9568 },
  { name: '양산', lat: 35.3385, lon: 129.0264 },
  { name: '용인', lat: 37.2411, lon: 127.1776 },
  { name: '울산', lat: 35.5384, lon: 129.3114 },
  { name: '의정부', lat: 37.7381, lon: 127.0337 },
  { name: '인천', lat: 37.4563, lon: 126.7052 },
  { name: '전주', lat: 35.8242, lon: 127.1480 },
  { name: '제주', lat: 33.4996, lon: 126.5312 },
  { name: '창원', lat: 35.2280, lon: 128.6811 },
  { name: '천안', lat: 36.8151, lon: 127.1139 },
  { name: '파주', lat: 37.7600, lon: 126.7798 },
  { name: '평택', lat: 36.9921, lon: 127.1129 },
  { name: '포항', lat: 36.0190, lon: 129.3435 },
  { name: '화성', lat: 37.1995, lon: 126.8312 },
  { name: '청주', lat: 36.6358, lon: 127.4912 }
]

const checkApiKey = () => {
  if (!API_KEY || API_KEY === 'your_openweathermap_api_key_here') {
    throw new Error('API_KEY_NOT_SET')
  }
}

export const getCurrentWeather = async (lat = CITIES[0].lat, lon = CITIES[0].lon) => {
  try {
    checkApiKey()
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr'
      }
    })
    return response.data
  } catch (error) {
    if (error.message === 'API_KEY_NOT_SET') {
      throw error
    }
    console.error('현재 날씨 데이터를 가져오는 중 오류 발생:', error)
    throw error
  }
}

export const getHourlyForecast = async (lat = CITIES[0].lat, lon = CITIES[0].lon) => {
  try {
    checkApiKey()
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr'
      }
    })
    return response.data
  } catch (error) {
    if (error.message === 'API_KEY_NOT_SET') {
      throw error
    }
    console.error('시간별 예보 데이터를 가져오는 중 오류 발생:', error)
    throw error
  }
}

export const getDailyForecast = async (lat = CITIES[0].lat, lon = CITIES[0].lon) => {
  try {
    checkApiKey()
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
        cnt: 40
      }
    })
    return response.data
  } catch (error) {
    if (error.message === 'API_KEY_NOT_SET') {
      throw error
    }
    console.error('일별 예보 데이터를 가져오는 중 오류 발생:', error)
    throw error
  }
}

