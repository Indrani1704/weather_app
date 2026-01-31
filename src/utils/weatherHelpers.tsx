import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import CloudIcon from "@mui/icons-material/Cloud";
import GrainIcon from "@mui/icons-material/Grain";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import FoggyIcon from "@mui/icons-material/Foggy";
import AcUnitIcon from "@mui/icons-material/AcUnit";

export const getBackground = (condition: string, isNight: boolean) => {
  if (isNight) return "linear-gradient(135deg, #141E30, #243B55)";

  switch (condition) {
    case "Clear":
      return "linear-gradient(135deg, #fbc02d, #fff9c4)";
    case "Clouds":
      return "linear-gradient(135deg, #90a4ae, #eceff1)";
    case "Rain":
    case "Drizzle":
      return "linear-gradient(135deg, #4fc3f7, #e1f5fe)";
    case "Thunderstorm":
      return "linear-gradient(135deg, #5c6bc0, #9fa8da)";
    case "Mist":
    case "Fog":
    case "Haze":
      return "linear-gradient(135deg, #b0bec5, #eceff1)";
    case "Snow":
      return "linear-gradient(135deg, #e3f2fd, #ffffff)";
    default:
      return "#f4f6f8";
  }
};

export const getWeatherIcon = (condition: string, isNight: boolean) => {
  const style = {
    fontSize: 80,
    animation: "float 2.5s ease-in-out infinite",
  };

  if (condition === "Clear") {
    return isNight ? (
      <NightsStayIcon sx={{ ...style, color: "#fff" }} />
    ) : (
      <WbSunnyIcon sx={{ ...style, color: "#fbc02d" }} />
    );
  }

  if (condition === "Clouds")
    return <CloudIcon sx={{ ...style, color: "#90a4ae" }} />;

  if (condition === "Rain" || condition === "Drizzle")
    return <GrainIcon sx={{ ...style, color: "#4fc3f7" }} />;

  if (condition === "Thunderstorm")
    return <ThunderstormIcon sx={{ ...style, color: "#5c6bc0" }} />;

  if (condition === "Mist" || condition === "Fog" || condition === "Haze")
    return <FoggyIcon sx={{ ...style, color: "#b0bec5" }} />;

  if (condition === "Snow")
    return <AcUnitIcon sx={{ ...style, color: "#81d4fa" }} />;

  return <CloudIcon sx={style} />;
};
