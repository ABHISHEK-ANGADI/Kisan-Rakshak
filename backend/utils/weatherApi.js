const axios = require('axios');

/**
 * Get weather data for given coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Object} Weather data
 */
const getWeatherData = async (lat, lon) => {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    
    if (!apiKey || apiKey === 'your_openweather_api_key_here') {
      console.log('⚠️ OpenWeather API key not found, using mock data');
      return getMockWeatherData('Unknown');
    }

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const weather = response.data;
    
    // Check if it rained (rain in last 3 hours or weather condition is rain)
    const hasRain = weather.weather?.some(w => 
      w.main === 'Rain' || w.main === 'Drizzle' || w.main === 'Thunderstorm'
    );
    
    const rainfall = weather.rain ? weather.rain['3h'] || weather.rain['1h'] || 0 : 0;

    return {
      verified: hasRain || rainfall > 0,
      temperature: weather.main?.temp,
      rainfall: rainfall,
      humidity: weather.main?.humidity,
      condition: weather.weather?.[0]?.description,
      timestamp: new Date()
    };
  } catch (error) {
    console.error('❌ Weather API Error:', error.message);
    return getMockWeatherData('Unknown');
  }
};

/**
 * Get mock weather data (for development without API key)
 */
const getMockWeatherData = (damageReason) => {
  const hasRain = ['Flood', 'Heavy Rain', 'Hailstorm'].includes(damageReason);
  
  return {
    verified: hasRain,
    temperature: hasRain ? 28 : 32,
    rainfall: hasRain ? 25 : 0,
    humidity: hasRain ? 85 : 45,
    condition: hasRain ? 'heavy rain' : 'clear sky',
    timestamp: new Date()
  };
};

module.exports = { getWeatherData, getMockWeatherData };