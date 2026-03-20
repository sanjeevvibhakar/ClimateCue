import React from 'react';
import { Cloud, Droplets, Wind, Sun } from 'lucide-react';
import './WeatherDashboard.css';

const WeatherDashboard = ({ location, weather }) => {
  const { current, daily, hourly } = weather;

  const currentTemp = current.temperature_2m;
  const feelsLike = current.apparent_temperature;
  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;
  
  const minTemp = daily.temperature_2m_min[0];
  const maxTemp = daily.temperature_2m_max[0];

  return (
    <div className="weather-dashboard">
      <div className="current-weather glass-panel hover-effect">
        <div className="main-info">
          <h2>{location}</h2>
          <div className="temp-display">
            <h1>{Math.round(currentTemp)}°C</h1>
          </div>
          <p className="condition">Feels like {Math.round(feelsLike)}°C</p>
        </div>
        
        <div className="details-grid">
          <div className="detail-item">
            <Droplets size={24} />
            <div>
              <p className="label">Humidity</p>
              <p className="value">{humidity}%</p>
            </div>
          </div>
          <div className="detail-item">
            <Wind size={24} />
            <div>
              <p className="label">Wind Speed</p>
              <p className="value">{windSpeed} km/h</p>
            </div>
          </div>
          <div className="detail-item">
            <Sun size={24} />
            <div>
              <p className="label">High / Low</p>
              <p className="value">{Math.round(maxTemp)}° / {Math.round(minTemp)}°</p>
            </div>
          </div>
          <div className="detail-item">
            <Cloud size={24} />
            <div>
              <p className="label">Cloud Cover</p>
              <p className="value">{current.cloud_cover}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hourly-forecast glass-panel">
        <h3>Today's Forecast</h3>
        <div className="hourly-scroller">
          {hourly.time.slice(0, 24).map((timeStr, index) => {
            const date = new Date(timeStr);
            if (date.getTime() < new Date().getTime() - 3600000) return null;
            
            return (
              <div key={index} className="hourly-item">
                <p className="time">{date.getHours()}:00</p>
                <p className="temp">{Math.round(hourly.temperature_2m[index])}°</p>
                <div className="hourly-detail">
                  <Wind size={12} /> {Math.round(hourly.wind_speed_10m[index])} km/h
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
