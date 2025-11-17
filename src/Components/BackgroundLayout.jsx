import React, { useEffect, useState } from "react";
import { useStateContext } from "../Context";
import Clear from "../assets/images/Clear.jpg";
import Fog from "../assets/images/fog.webp";
import Cloudy from "../assets/images/Cloudy.webp";
import Rainy from "../assets/images/Rainy.webp";
import Snow from "../assets/images/snow.jpeg";
import Stormy from "../assets/images/Stormy.avif";
import Sunny from "../assets/images/Sunny.jpg";

const BackgroundLayout = () => {
  const { weather } = useStateContext();
  const [image, setImage] = useState(Clear);

  useEffect(() => {
    const imageString = (weather?.conditions || "").toLowerCase();
    if (imageString.includes("clear")) setImage(Clear);
    else if (imageString.includes("cloud")) setImage(Cloudy);
    else if (imageString.includes("rain") || imageString.includes("shower")) setImage(Rainy);
    else if (imageString.includes("snow")) setImage(Snow);
    else if (imageString.includes("fog")) setImage(Fog);
    else if (imageString.includes("sun")) setImage(Sunny);
    else if (imageString.includes("thunder") || imageString.includes("storm")) setImage(Stormy);
  }, [weather]);

  return <img src={image} alt="weather_image" className="bg-image" />;
};

export default BackgroundLayout;
export { default as BackgroundLayout } from "./BackgroundLayout";
