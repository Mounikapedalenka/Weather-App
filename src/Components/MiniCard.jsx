import React, { useEffect, useState } from "react";
import sun from "../assets/icons/sun.png";
import cloud from "../assets/icons/cloud.png";
import fog from "../assets/icons/fog.png";
import rain from "../assets/icons/rain.png";
import snow from "../assets/icons/snow.png";
import storm from "../assets/icons/storm.png";
import wind from "../assets/icons/windy.png";

const MiniCard = ({ time, temp, iconString }) => {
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
    <div className="glassCard mini-card">
      <p className="mini-day">{new Date(time).toLocaleDateString(undefined, { weekday: "short" })}</p>
      <hr />
      <div className="mini-image">
        <img src={icon} alt="forecast" />
      </div>
      <p className="mini-temp">{temp}°C</p>
    </div>
  );
};

export default MiniCard;
