import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import type { WeatherData } from "../types/weather";
import {
  getBackground,
  getWeatherIcon,
} from "../utils/weatherHelpers";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async (): Promise<void> => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        const errData: { message?: string } = await res.json();
        throw new Error(
          errData.message || "Failed to fetch weather data"
        );
      }

      const data: WeatherData = await res.json();
      setWeather(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const condition = weather?.weather[0]?.main ?? "";
  const isNight =
    weather?.weather[0]?.icon?.includes("n") ?? false;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: getBackground(condition, isNight),
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "background 0.6s ease",
      }}
    >
      <Card
        sx={{
          width: 360,
          p: 2,
          borderRadius: 3,
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          animation: "float 3s ease-in-out infinite",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            textAlign="center"
            fontWeight={600}
            gutterBottom
          >
            🌤️ Weather App
          </Typography>

          <Box display="flex" gap={1} mb={2}>
            <TextField
              fullWidth
              label="City"
              size="small"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && fetchWeather()
              }
            />
            <Button
              variant="contained"
              onClick={fetchWeather}
              disabled={loading}
            >
              <SearchIcon />
            </Button>
          </Box>

          {loading && (
            <Box display="flex" justifyContent="center" mt={2}>
              <CircularProgress />
            </Box>
          )}

          {error && (
            <Typography
              color="error"
              textAlign="center"
              mt={2}
            >
              {error}
            </Typography>
          )}

          {weather && (
            <Box textAlign="center" mt={3}>
              <Typography variant="h6">
                {weather.name}
              </Typography>

              {getWeatherIcon(condition, isNight)}

              <Typography
                variant="h3"
                fontWeight={700}
              >
                {Math.round(weather.main.temp)}°C
              </Typography>

              <Typography
                sx={{
                  textTransform: "capitalize",
                  color: "text.secondary",
                }}
              >
                {weather.weather[0].description}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

  
    </Box>
  );
};

export default WeatherApp;
