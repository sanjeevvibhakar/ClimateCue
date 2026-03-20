# ClimateCue 🌤️

ClimateCue is a modern, responsive weather forecast web application. It provides real-time current weather metrics, hourly forecasts, and an extended 7-day daily forecast for any city globally. The application features a stunning glassmorphism UI with dynamic backgrounds that change based on current weather conditions.

## 🚀 Tech Stack

### Frontend
- **React.js (via Vite)**: Fast and modern frontend framework.
- **Vanilla CSS**: Custom styling featuring rich aesthetics, glassmorphism, and smooth micro-animations.
- **Lucide React**: Clean, modern SVG icons for weather conditions and UI elements.
- **Axios**: Promise-based HTTP client for making API requests to the backend.

### Backend
- **Java 21**: The latest LTS release of Java for robust backend logic.
- **Spring Boot 3.x**: Framework for creating production-grade Spring-based applications.
  - **Spring Web**: Builds RESTful web services.
  - **Spring Cache**: Implements caching to optimize external API calls and prevent rate limiting.
- **Maven**: Dependency management and build automation.

### Integrations
- **Open-Meteo API**: Completely free, open-source weather API requiring no API keys. Used for Geocoding and Weather Forecasting.

## 🛠️ How to Run Locally

### Prerequisites
- Node.js (v18+)
- Java 21+

### Setup the Backend
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the Spring Boot application:
   ```bash
   .\mvnw.cmd spring-boot:run
   ```
   *The backend server will start on `http://localhost:8080`.*

### Setup the Frontend
1. Open a new terminal window and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend application will run on `http://localhost:5173`.*

## 🌟 Features
- **Global City Search**: Find accurate weather data for any location.
- **Real-time Metrics**: View Temperature, Humidity, Wind Speed, and Cloud Cover.
- **Hourly Forecast**: Scrollable 24-hour horizontal timeline.
- **Glassmorphism Design**: Sleek, modern, frosted-glass UI panels.
- **Dynamic Backgrounds**: Background gradients automatically shift depending on the weather conditions (Sunny, Rain, Snow, etc.).
