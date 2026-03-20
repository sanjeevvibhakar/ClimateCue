import React, { useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherDashboard from './components/WeatherDashboard';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      // 1. Search for city to get lat/lon
      const geoRes = await axios.get(`http://localhost:8080/api/weather/search?city=${city}`);
      const results = geoRes.data.results;
      if (!results || results.length === 0) {
        setError('City not found. Please try again.');
        setLoading(false);
        return;
      }
      
      const { latitude, longitude, name, country } = results[0];
      
      // 2. Get Weather Forecast
      const weatherRes = await axios.get(`http://localhost:8080/api/weather/forecast?lat=${latitude}&lon=${longitude}`);
      
      setWeatherData({
        location: `${name}, ${country}`,
        data: weatherRes.data
      });
      
      // Update background based on weather code
      updateBackground(weatherRes.data.current.weather_code);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data.');
    } finally {
      setLoading(false);
    }
  };

  const updateBackground = (code) => {
    // Basic mapping for Open-Meteo WMO weather codes to colors
    let bg = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'; // Default
    if (code >= 51 && code <= 67) {
      bg = 'linear-gradient(135deg, #616161 0%, #9bc5c3 100%)'; // Rain
    } else if (code >= 71 && code <= 86) {
      bg = 'linear-gradient(135deg, #E6DADA 0%, #274046 100%)'; // Snow
    } else if (code >= 95) {
      bg = 'linear-gradient(135deg, #373B44 0%, #4286f4 100%)'; // Thunderstorm
    }
    document.body.style.background = bg;
  };

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>ClimateCue</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Accurate weather, anywhere.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <div className="loading" style={{textAlign: 'center', fontSize: '1.5rem'}}>Loading...</div>}
      {error && <div className="error glass-panel" style={{padding: '1rem', color: '#ffb3b3', textAlign: 'center'}}>{error}</div>}
      
      {weatherData && !loading && !error && (
        <WeatherDashboard location={weatherData.location} weather={weatherData.data} />
      )}
    </div>
  );
}

export default App;
