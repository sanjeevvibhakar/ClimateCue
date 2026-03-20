package com.climatecue.backend.controller;

import com.climatecue.backend.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchCity(@RequestParam String city) {
        Map<String, Object> result = weatherService.searchCity(city);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/forecast")
    public ResponseEntity<Map<String, Object>> getForecast(@RequestParam double lat, @RequestParam double lon) {
        Map<String, Object> result = weatherService.getWeather(lat, lon);
        return ResponseEntity.ok(result);
    }
}
