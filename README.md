# SkyCast AI 🌤️

SkyCast AI is a full-stack weather forecasting web application built using React.js, Node.js, Express.js, and OpenWeather API.
It allows users to search for any city and get real-time weather information including temperature, humidity, and weather conditions.

## Features

* 🌍 Search weather by city name
* 🌡️ Real-time temperature updates
* 💧 Humidity information
* ☁️ Weather condition display
* ⚡ Fast and responsive UI
* 🔗 API integration with OpenWeather

## Tech Stack

### Frontend

* React.js
* HTML
* CSS
* Axios

### Backend

* Node.js
* Express.js
* CORS

### API

* OpenWeather API

## Project Structure

```bash
SkyCast-AI/
│
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │
│   ├── public/
│   ├── package.json
│
├── README.md
```

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/siriyeripilli/SkyCast-AI.git
```

### Backend Setup

```bash
cd backend
npm install
node server.js
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

## API Endpoint

```bash
GET /weather/:city
```

Example:

```bash
http://localhost:5000/weather/hyderabad
```

## Output

The application displays:

<img width="1327" height="921" alt="Screenshot 2026-06-22 144022" src="https://github.com/user-attachments/assets/31dc1f90-348f-4f7a-ac90-df3d98182f08" />

* City Name
* Temperature
* Weather Description
* Humidity

## Future Enhancements

* 🌙 Dark Mode
* 📍 Current Location Weather
* 📅 5-Day Forecast
* 🎨 Improved UI Design
* 📱 Mobile Responsive Layout

## Author

Developed by Siri Yeripilli
