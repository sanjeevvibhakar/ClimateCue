package com.climatecue.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.Map;

@Service
public class WeatherService {

    @Autowired
    private RestTemplate restTemplate;

    private final String GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
    private final String FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

    @Cacheable("locations")
    public Map<String, Object> searchCity(String name) {
        String url = GEOCODING_URL + "?name=" + name + "&count=5&language=en&format=json";
        return restTemplate.getForObject(url, Map.class);
    }

    @Cacheable("weather")
    public Map<String, Object> getWeather(double lat, double lon) {
        String url = FORECAST_URL + "?latitude=" + lat + "&longitude=" + lon + 
                     "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m" +
                     "&hourly=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +
                     "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max" +
                     "&timezone=auto";
        return restTemplate.getForObject(url, Map.class);
    }
}
