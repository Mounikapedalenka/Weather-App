import React from "react";
import { BackgroundLayout } from "./Components/BackgroundLayout";
import WeatherCard from "./Components/WeatherCard";
import MiniCard from "./Components/MiniCard";
import Search from "./Components/Search";
import { useStateContext } from "./Context";

export default function App() {
  const { weather, values, thisLocation, loading, error, refresh } = useStateContext();

  return (
    <div className="app-container">
      <BackgroundLayout />
      <header className="topbar">
        <h1 className="title">Weather App</h1>
        <Search />
      </header>

      <main className="content">
        <section>
          <WeatherCard
            temperature={weather.temp ?? "N/A"}
            windspeed={weather.wspd ?? "N/A"}
            humidity={weather.humidity ?? "N/A"}
            place={thisLocation || "Unknown"}
            heatIndex={weather.heatindex}
            iconString={weather.conditions}
            conditions={weather.conditions}
          />
        </section>

        <section className="forecast-grid">
          {loading && <div>Loading forecast...</div>}
          {error && <div className="error">Error: {String(error)}</div>}
          {!loading && values?.length > 0 ? (
            values.slice(0, 7).map((v, idx) => (
              <MiniCard key={idx} time={v.datetime} temp={v.temp} iconString={v.conditions} />
            ))
          ) : (
            <div>No forecast available</div>
          )}
        </section>
      </main>

      <footer className="footer">
        <button onClick={refresh} className="refresh-btn">Refresh</button>
      </footer>
    </div>
  );
}
