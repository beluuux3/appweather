"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Container from "./components/Container";
import { weatherApi } from "./hooks/apiInfo";
import axios from "axios";

export default function App() {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const [city, setCity] = useState("Tokyo");
  const [weatherData, setWeatherData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [unit, setUnit] = useState("C");
  const [searchQuery, setSearchQuery] = useState("");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  const toggleUnit = (newUnit) => setUnit(newUnit);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Guardar API key en localStorage para que apiInfo lo use
  useEffect(() => {
    // Limpiar cualquier token anterior
    localStorage.removeItem("openweather_token");
    if (apiKey) {
      localStorage.setItem("openweather_token", apiKey);
    }
  }, [apiKey]);

  // Obtener datos del clima usando weatherApi
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await weatherApi.get("forecast", {
          params: {
            q: city,
            units: "metric",
          },
        });
        setWeatherData(response.data);
      } catch (error) {
        console.error("Error al obtener datos del clima:", error);
        if (error.response?.status === 404) {
          alert(
            `Ciudad "${city}" no encontrada. Por favor intenta con otro nombre.`
          );
        }
      }
    };

    if (city) {
      fetchWeather();
    }
  }, [city]);

  // Manejar búsqueda de ciudades
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 2) {
      try {
        const response = await axios.get(
          `http://api.openweathermap.org/geo/1.0/direct`,
          {
            params: {
              q: query,
              limit: 5,
              appid: apiKey,
            },
          }
        );
        setCitySuggestions(response.data);
      } catch (error) {
        console.error("Error al buscar ciudades:", error);
        setCitySuggestions([]);
      }
    } else {
      setCitySuggestions([]);
    }
  };

  // Encontrar ciudad por coordenadas usando weatherApi
  const findCityByCoordinates = async (lat, lon) => {
    try {
      const response = await weatherApi.get("weather", {
        params: {
          lat: lat,
          lon: lon,
          units: "metric",
        },
      });
      return response.data.name;
    } catch (error) {
      console.error("Error al buscar ciudad por coordenadas:", error);
      return null;
    }
  };

  const getLocationAndFetchWeather = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Coordenadas obtenidas:", latitude, longitude);

          const cityName = await findCityByCoordinates(latitude, longitude);
          console.log("Ciudad encontrada:", cityName);

          if (cityName) {
            setCity(cityName);
          } else {
            alert("No se encontró ninguna ciudad en esa ubicación.");
          }
        },
        (error) => {
          console.error("Error al obtener la ubicación:", error);
          alert("No se pudo obtener la ubicación.");
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert("La geolocalización no es soportada por este navegador.");
    }
  };

  const selectCity = (cityName) => {
    setCity(cityName);
    setShowModal(false);
    setSearchQuery("");
    setCitySuggestions([]);
  };

  return (
    <div
      className={`h-svh w-full md:flex ${
        darkMode ? "bg-[#100E1D]" : "bg-gray-100"
      }`}
    >
      <Sidebar
        weatherData={weatherData}
        city={city}
        showModal={showModal}
        setShowModal={setShowModal}
        searchQuery={searchQuery}
        handleSearch={handleSearch}
        citySuggestions={citySuggestions}
        selectCity={selectCity}
        getLocationAndFetchWeather={getLocationAndFetchWeather}
        unit={unit}
        darkMode={darkMode}
      />
      <Container
        weatherData={weatherData}
        unit={unit}
        toggleUnit={toggleUnit}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
    </div>
  );
}
