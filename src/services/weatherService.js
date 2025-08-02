const axios = require('axios');

const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getTodayWeather(city = 'Tokyo') {
  try {
    const response = await axios.get(`${WEATHER_API_BASE_URL}/weather`, {
      params: {
        q: city,
        appid: process.env.WEATHER_API_KEY,
        units: 'metric',
        lang: 'ja'
      }
    });
    
    const forecastResponse = await axios.get(`${WEATHER_API_BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: process.env.WEATHER_API_KEY,
        units: 'metric',
        lang: 'ja'
      }
    });
    
    const current = response.data;
    const forecast = forecastResponse.data.list.slice(0, 8);
    
    return {
      current: {
        temperature: current.main.temp,
        humidity: current.main.humidity,
        description: current.weather[0].description,
        windSpeed: current.wind.speed
      },
      forecast: forecast.map(item => ({
        time: new Date(item.dt * 1000).toLocaleString('ja-JP'),
        temperature: item.main.temp,
        description: item.weather[0].description,
        precipitation: item.rain ? item.rain['3h'] || 0 : 0
      }))
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

module.exports = {
  getTodayWeather
};