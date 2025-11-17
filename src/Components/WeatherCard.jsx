import React, { useEffect, useState } from "react";
import sun from "../assets/icons/sun.png";
import cloud from "../assets/icons/cloud.png";
import fog from "../assets/icons/fog.png";
import rain from "../assets/icons/rain.png";
import snow from "../assets/icons/snow.png";
import storm from "../assets/icons/storm.png";
import wind from "../assets/icons/windy.png";
import "../index.css";

const WeatherCard = ({ temperature, windspeed, humidity, place, heatIndex, iconString, conditions }) => {
  const [icon, setIcon] = useState(sun);
  useEffect(() => {
    const s = (iconString || "").toLowerCase();
    if (s.includes("cloud")) setIcon(cloud);
    else if (s.includes("rain")) setIcon(rain);
    else if (s.includes("clear")) setIcon(sun);
    else if (s.includes("thunder")) setIcon(storm);
    else if (s.includes("fog")) setIcon(fog);
    else if (s.includes("snow")) setIcon(snow);
    else if (s.includes("wind")) setIcon(wind);
  }, [iconString]);

  return (
    <div className="w-[22rem] min-w-[22rem] h-[30rem] glassCard p-4 weather-card">
      <div className="top">
        <img src={icon} alt="icon" className="main-icon" />
        <p className="temp">{temperature} °C</p>
      </div>

      <div className="place">{place}</div>

      <div className="meta">
        <p>{new Date().toDateString()}</p>
        <p>{new Date().toLocaleTimeString()}</p>
      </div>

      <div className="stats">
        <div className="stat">Wind Speed <div className="stat-value">{windspeed} km/h</div></div>
        <div className="stat">Humidity <div className="stat-value">{humidity} %</div></div>
      </div>

      <div className="heat">
        <div>Heat Index</div>
        <div>{heatIndex ?? "N/A"}</div>
      </div>

      <hr/>

      <div className="conditions">{conditions}</div>
    </div>
  );
};

export default WeatherCard;
