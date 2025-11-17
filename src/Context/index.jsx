// // src/Context/index.jsx
// import React, { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";

// const StateContext = createContext();

// const MOCK = {
//   address: "Jaipur, RJ, India",
//   values: [
//     { datetime: new Date().toISOString(), temp: 36.1, conditions: "Partially cloudy", wspd: 14, humidity: 38.3, heatindex: 41.1 },
//     ...Array.from({ length: 6 }).map((_, i) => ({
//       datetime: new Date(Date.now() + (i + 1) * 24 * 3600 * 1000).toISOString(),
//       temp: 30 + i,
//       conditions: i % 2 ? "Light rain" : "Cloudy",
//       wspd: 8 + i,
//       humidity: 40 + i,
//     })),
//   ],
// };

// export const StateContextProvider = ({ children }) => {
//   const [weather, setWeather] = useState({});
//   const [values, setValues] = useState([]);
//   const [place, setPlace] = useState("Jaipur");
//   const [thisLocation, setLocation] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Helper: convert Open-Meteo weather codes to text
//   const weatherCodeToDesc = (code) => {
//     const map = {
//       0: "Clear",
//       1: "Mainly clear",
//       2: "Partly cloudy",
//       3: "Overcast",
//       45: "Fog",
//       48: "Depositing rime fog",
//       51: "Light drizzle",
//       53: "Moderate drizzle",
//       55: "Dense drizzle",
//       61: "Slight rain",
//       63: "Moderate rain",
//       65: "Heavy rain",
//       71: "Slight snow",
//       73: "Moderate snow",
//       75: "Heavy snow",
//       77: "Snow grains",
//       80: "Rain showers",
//       81: "Moderate showers",
//       82: "Violent showers",
//       95: "Thunderstorm",
//       96: "Thunderstorm with slight hail",
//       99: "Thunderstorm with heavy hail",
//     };
//     return map[code] || "Unknown";
//   };

//   const fetchWeather = async (locationToFetch) => {
//     setLoading(true);
//     setError(null);

//     try {
//       console.log("fetchWeather (Open-Meteo) called for:", locationToFetch);

//       // 1) Geocoding via Open-Meteo geocoding API (no API key)
//       const geoResp = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
//         params: { name: locationToFetch, count: 1, language: "en", format: "json" },
//       });

//       if (!geoResp?.data?.results || geoResp.data.results.length === 0) {
//         throw new Error("Location not found");
//       }

//       const loc = geoResp.data.results[0];
//       const lat = loc.latitude;
//       const lon = loc.longitude;
//       const prettyName = [loc.name, loc.admin1, loc.country].filter(Boolean).join(", ");

//       // 2) Fetch 7-day daily forecast (daily temps + weathercode)
//       const forecastResp = await axios.get("https://api.open-meteo.com/v1/forecast", {
//         params: {
//           latitude: lat,
//           longitude: lon,
//           daily: "temperature_2m_max,temperature_2m_min,weathercode",
//           timezone: "auto",
//           forecast_days: 7,
//         },
//       });

//       const daily = forecastResp.data?.daily || {};
//       const dates = daily.time || [];

//       // Build values array to match your UI shape: datetime, temp, conditions, wspd, humidity, heatindex
//       const valuesArr = dates.map((dateStr, idx) => {
//         const maxT = daily.temperature_2m_max?.[idx];
//         const minT = daily.temperature_2m_min?.[idx];
//         const temp = typeof maxT === "number" ? Math.round(maxT) : (typeof minT === "number" ? Math.round(minT) : null);
//         const code = daily.weathercode?.[idx];
//         const conditions = weatherCodeToDesc(code);
//         return {
//           datetime: new Date(dateStr).toISOString(),
//           temp,
//           conditions,
//           wspd: null,
//           humidity: null,
//           heatindex: null,
//         };
//       });

//       // Optionally place today's 'current' approximation first:
//       // If forecast includes today, we use its entry as current; otherwise use first entry.
//       const first = valuesArr.length > 0 ? valuesArr[0] : null;

//       setLocation(prettyName || locationToFetch);
//       setValues(valuesArr);
//       setWeather(first || {});
//     } catch (e) {
//       console.error("fetchWeather error (Open-Meteo):", e);
//       setError(e.message || String(e));
//       // fallback to mock
//       setLocation(MOCK.address);
//       setValues(MOCK.values);
//       setWeather(MOCK.values[0]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // fetch when 'place' changes
//   useEffect(() => {
//     fetchWeather(place);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [place]);

//   // auto-refresh every 10 minutes
//   useEffect(() => {
//     const id = setInterval(() => fetchWeather(place), 600_000);
//     return () => clearInterval(id);
//   }, [place]);

//   return (
//     <StateContext.Provider
//       value={{
//         weather,
//         setPlace,
//         values,
//         thisLocation,
//         place,
//         loading,
//         error,
//         refresh: () => fetchWeather(place),
//       }}
//     >
//       {children}
//     </StateContext.Provider>
//   );
// };

// export const useStateContext = () => useContext(StateContext);
// export default StateContext;

// src/Context/index.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const StateContext = createContext();

// Mock fallback (keeps UI working if anything fails)
const MOCK = {
  address: "Jaipur, RJ, India",
  values: [
    { datetime: new Date().toISOString(), temp: 36.1, conditions: "Partially cloudy", wspd: 14, humidity: 38.3, heatindex: 41.1 },
    ...Array.from({ length: 6 }).map((_, i) => ({
      datetime: new Date(Date.now() + (i + 1) * 24 * 3600 * 1000).toISOString(),
      temp: 30 + i,
      conditions: i % 2 ? "Light rain" : "Cloudy",
      wspd: 8 + i,
      humidity: 40 + i,
    })),
  ],
};

// Small synonyms / fallback list (add more as needed)
const CITY_SYNONYMS = {
  vizag: "Visakhapatnam",
  vishakapatnam: "Visakhapatnam",
  tagarapuvalasa: "Tagarapuvalasa",
  thagarapuvalasa: "Tagarapuvalasa",
  bengaluru: "Bengaluru",
  bangalore: "Bengaluru",
  bombay: "Mumbai",
};

const COORD_FALLBACKS = {
  Tagarapuvalasa: { lat: 17.93013, lon: 83.42566 },
  Visakhapatnam: { lat: 17.6868, lon: 83.2185 },
  Mumbai: { lat: 19.0760, lon: 72.8777 },
};

export const StateContextProvider = ({ children }) => {
  const [weather, setWeather] = useState({});
  const [values, setValues] = useState([]);
  const [place, setPlace] = useState("Jaipur");
  const [thisLocation, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // convert Open-Meteo weather codes to simple descriptions
  const weatherCodeToDesc = (code) => {
    const map = {
      0: "Clear",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      77: "Snow grains",
      80: "Rain showers",
      81: "Moderate showers",
      82: "Violent showers",
      95: "Thunderstorm",
      96: "Thunderstorm with slight hail",
      99: "Thunderstorm with heavy hail",
    };
    return map[code] || "Unknown";
  };

  // Try geocoding with synonyms and coordinate fallback
  const tryGeocodeWithFallback = async (rawQuery) => {
    const q = (rawQuery || "").trim();
    if (!q) throw new Error("Empty location");

    const normalized = q.toLowerCase();
    const mapped = CITY_SYNONYMS[normalized] || q;

    // Attempt geocode with mapped name first
    try {
      const geoResp = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: mapped, count: 1, language: "en" },
      });
      if (geoResp?.data?.results?.length) return geoResp.data.results[0];
    } catch (e) {
      // ignore and continue to alternative attempts
    }

    // Try original query
    try {
      const alt = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: q, count: 1, language: "en" },
      });
      if (alt?.data?.results?.length) return alt.data.results[0];
    } catch (e) {
      // ignore
    }

    // Fallback to known coords for some cities
    const fallbackKey = CITY_SYNONYMS[normalized] || mapped;
    if (COORD_FALLBACKS[fallbackKey]) {
      const { lat, lon } = COORD_FALLBACKS[fallbackKey];
      return { name: fallbackKey, admin1: "", country: "", latitude: lat, longitude: lon };
    }

    // Nothing found
    return null;
  };

  // compute heat index (NOAA formula) — input temp in °C and RH in %
  const computeHeatIndexC = (tempC, rhPercent) => {
    if (tempC == null || rhPercent == null) return null;
    // convert to Fahrenheit for the NOAA regression
    const T = (tempC * 9) / 5 + 32;
    const R = rhPercent;
    const HI =
      -42.379 +
      2.04901523 * T +
      10.14333127 * R -
      0.22475541 * T * R -
      6.83783e-3 * T * T -
      5.481717e-2 * R * R +
      1.22874e-3 * T * T * R +
      8.5282e-4 * T * R * R -
      1.99e-6 * T * T * R * R;
    // Convert back to Celsius
    const c = ((HI - 32) * 5) / 9;
    return Math.round(c * 10) / 10; // one decimal
  };

  const fetchWeather = async (locationToFetch) => {
    setLoading(true);
    setError(null);

    try {
      console.log("fetchWeather (Open-Meteo) called for:", locationToFetch);

      // Geocode (with fallback/synonyms)
      const locObj = await tryGeocodeWithFallback(locationToFetch);
      if (!locObj) throw new Error("Location not found");

      const lat = locObj.latitude;
      const lon = locObj.longitude;
      const prettyName = [locObj.name, locObj.admin1, locObj.country].filter(Boolean).join(", ");

      // Request current weather + daily forecast + hourly humidity/wind
      const resp = await axios.get("https://api.open-meteo.com/v1/forecast", {
        params: {
          latitude: lat,
          longitude: lon,
          timezone: "auto",
          current_weather: true,
          daily: "temperature_2m_max,temperature_2m_min,weathercode",
          hourly: "relativehumidity_2m,windspeed_10m",
          forecast_days: 7,
        },
      });

      const current = resp.data.current_weather || null;
      const daily = resp.data.daily || {};
      const dates = daily.time || [];

      // Build daily values array (date-based)
      const valuesArr = dates.map((dateStr, idx) => {
        const maxT = daily.temperature_2m_max?.[idx];
        const minT = daily.temperature_2m_min?.[idx];
        const temp = typeof maxT === "number" ? Math.round(maxT) : (typeof minT === "number" ? Math.round(minT) : null);
        const code = daily.weathercode?.[idx];
        const conditions = weatherCodeToDesc(code);
        return {
          datetime: new Date(dateStr).toISOString(),
          temp,
          conditions,
          wspd: null,
          humidity: null,
          heatindex: null,
        };
      });

      // Extract humidity and wind for current time by matching hourly.time
      let humidity = null;
      let windForCurrent = null;
      if (current && resp.data.hourly && Array.isArray(resp.data.hourly.time)) {
        const hr = resp.data.hourly;
        const idx = hr.time.indexOf(current.time);
        if (idx !== -1) {
          humidity = hr.relativehumidity_2m && hr.relativehumidity_2m[idx] != null ? Math.round(hr.relativehumidity_2m[idx]) : null;
          windForCurrent = hr.windspeed_10m && hr.windspeed_10m[idx] != null ? Number(hr.windspeed_10m[idx]) : current.windspeed;
        } else {
          // fallback: pick nearest index (e.g., 0)
          humidity = hr.relativehumidity_2m && hr.relativehumidity_2m.length ? Math.round(hr.relativehumidity_2m[0]) : null;
          windForCurrent = hr.windspeed_10m && hr.windspeed_10m.length ? Number(hr.windspeed_10m[0]) : current.windspeed;
        }
      } else if (current) {
        windForCurrent = current.windspeed;
      }

      // Build first/current object (more accurate current snapshot)
      let firstObj = null;
      if (current) {
        const curTemp = typeof current.temperature === "number" ? Math.round(current.temperature) : null;
        const curWspd = windForCurrent != null ? Math.round(windForCurrent) : null;
        const curHumidity = humidity != null ? Math.round(humidity) : null;
        const curHeat = computeHeatIndexC(curTemp, curHumidity);

        firstObj = {
          datetime: new Date(current.time).toISOString(),
          temp: curTemp,
          conditions: weatherCodeToDesc(current.weathercode),
          wspd: curWspd,
          humidity: curHumidity,
          heatindex: curHeat,
        };
      }

      // Merge current into values (replace today's entry if present)
      let finalValues = valuesArr;
      if (firstObj) {
        if (finalValues.length > 0) {
          finalValues[0] = { ...finalValues[0], ...firstObj };
        } else {
          finalValues = [firstObj, ...finalValues];
        }
      }

      setLocation(prettyName || locationToFetch);
      setValues(finalValues);
      setWeather(finalValues[0] || {});
    } catch (e) {
      console.error("fetchWeather error (Open-Meteo):", e);
      setError(e?.message || String(e));
      // fallback to mock
      setLocation(MOCK.address);
      setValues(MOCK.values);
      setWeather(MOCK.values[0]);
    } finally {
      setLoading(false);
    }
  };

  // fetch when 'place' changes
  useEffect(() => {
    fetchWeather(place);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place]);

  // auto-refresh every 10 minutes
  useEffect(() => {
    const id = setInterval(() => fetchWeather(place), 600_000);
    return () => clearInterval(id);
  }, [place]);

  return (
    <StateContext.Provider
      value={{
        weather,
        setPlace,
        values,
        thisLocation,
        place,
        loading,
        error,
        refresh: () => fetchWeather(place),
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
export default StateContext;
