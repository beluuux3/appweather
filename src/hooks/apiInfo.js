import axios from "axios";

// 1. INSTANCIA DE AXIOS PARA IPINFO.IO (Ubicación por IP)

export const apiInfo = axios.create({
  baseURL: "https://ipinfo.io/",
  headers: { "Content-Type": `application/json` },
});

// 2. INSTANCIA DE AXIOS PARA OPENWEATHERMAP (Datos Meteorológicos)

export const weatherApi = axios.create({
  // URL base para los endpoints de OpenWeatherMap (ej: /data/2.5/weather)
  baseURL: "https://api.openweathermap.org/data/2.5/",
  headers: { "Content-Type": `application/json` },
});

// CONFIGURACIÓN DE INTERCEPTORES COMUNES

const requestInterceptor = (config) => {
  // Manejo del token de OpenWeatherMap (debe ser pasado como 'appid' en los params)
  // ¡DEBES REEMPLAZAR 'YOUR_OPENWEATHER_API_KEY' con tu clave real!
  if (config.baseURL === "https://api.openweathermap.org/data/2.5/") {
    const weatherToken = localStorage.getItem("openweather_token");
    if (weatherToken) {
      config.params = {
        ...config.params,
        appid: weatherToken, // OpenWeather requiere 'appid'
      };
    }
  }

  // Manejo del token de IPinfo (si lo usas y lo guardas en localStorage)
  if (config.baseURL === "https://ipinfo.io/") {
    const ipInfoToken = localStorage.getItem("ipinfo_token");
    if (ipInfoToken) {
      // Si el token de ipinfo se pasa como un header Bearer (menos común para ipinfo)
      // config.headers.Authorization = `Bearer ${ipInfoToken}`;

      // O si el token de ipinfo se pasa como parámetro de consulta 'token' (más común)
      config.params = {
        ...config.params,
        token: ipInfoToken, // IPinfo requiere 'token'
      };
    }
  }

  return config;
};

// Interceptor de respuesta genérico para manejar el 401
const responseInterceptor = (error) => {
  if (error.response && error.response.status === 401) {
    console.log(
      `[Error 401] Sesión/Token expirado en ${error.config.baseURL}.`
    );
    // **Lógica de re-dirección o refresco del token iría aquí**
  }
  return Promise.reject(error);
};

// Aplicar interceptores a la instancia de IPinfo
apiInfo.interceptors.request.use(requestInterceptor);
apiInfo.interceptors.response.use((response) => response, responseInterceptor);

// Aplicar interceptores a la instancia de OpenWeatherMap
weatherApi.interceptors.request.use(requestInterceptor);
weatherApi.interceptors.response.use(
  (response) => response,
  responseInterceptor
);
