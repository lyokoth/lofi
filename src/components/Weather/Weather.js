'use client'
import * as React from "react";
import { useState, useEffect } from "react";
import { styled, useTheme } from '@mui/material/styles';
import styles from './Weather.module.css';
import { IconButton} from "@mui/material";
import Draggable from "react-draggable";

// Styled components for Weather Widget
const WeatherWidget = styled('div')(({ theme }) => ({
    display: 'grid',
    padding: 16,
    borderRadius: 16,
    width: 343,
    maxWidth: '100%',
    margin: 'auto',
    position: 'relative',
    zIndex: 1,
    minHeight: 140, 
   
    backgroundColor:
         'var(--background-primary)',
    backdropFilter: 'blur(40px)',
}));    

const TinyText = styled('div')(({ theme }) => ({
    fontSize: '0.75rem',
    opacity: 0.38,
    fontWeight: 500,
    letterSpacing: 0.2,
}));

//current time and date 


function Weather() {
    const [weatherData, setWeatherData] = useState(null);
    const theme = useTheme();
    const [location, setLocation] = useState(null);
    const [open, setOpen] = useState(false);
    const [temperatureUnit, setTemperatureUnit] = useState('C'); // 'C' for Celsius, 'F' for Fahrenheit

    const getWeather = async (latitude, longitude) => {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=f0ccc6f6a70ebbfb8c22be550e5c0f76`);
        const data = await response.json();
        setWeatherData(data);
    };

    const getLocation = async () => {
        const response = await fetch('https://ipapi.co/json');
        const data = await response.json();
        setLocation(data);
        getWeather(data.latitude, data.longitude);
    };
    const convertToF = (kelvin) => {
        return Math.round((kelvin - 273.15) * 9/5 + 32);
    }

    const convertToC = (fahrenheit) => {
        return Math.round((fahrenheit - 32) * 5/9);
    }

    

   const nodeRef = React.useRef<HTMLDivElement>(null);
    useEffect(() => {
        getLocation();
    }, []);

    const WeatherDetails = ({weatherData}) => {
        if (!weatherData || !weatherData.weather || !weatherData.weather[0] ) return <div>Loading...</div>
        return (
            <div style={{ height: "50px", width: "50px" }}>
               <TinyText>{weatherData.weather[0].description}</TinyText>
            </div>
        )
    }


    const handleOpen = () => setOpen(!open);

    const toF = (k) => Math.round((k - 273.15) * 9 / 5 + 32);

  

    return (
      <Draggable nodeRef={nodeRef}>
    <WeatherWidget className={styles.weatherCard}>
      {weatherData ? (
        <div className={styles.weatherCard_inner}>   
            <div
              className={styles.location}
            
            >
              <IconButton
                style={{ verticalAlign: "middle", fontSize: "20px" }}
                icon="mdi:location"
              />{" "}
              {weatherData.name}
            </div>
           
            <div className={styles.weatherDetails}>
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              style={{ height: "50px" }}
              alt="weather icon"
            />
               <div>{toF(weatherData.main.temp)}°F</div>
            <div style={{ fontSize: "16px", opacity: 0.8, textTransform: 'capitalize', marginTop: "4px" }}>
              {weatherData.weather[0].description}
            </div>
            </div>
        </div>
      ) : (
        <TinyText>loading...</TinyText>
      )}
      {/* <Dialog open={open} onClose={()=>setOpen(false)}>
          <WeatherDetails weatherData={weatherData}/>
      </Dialog> */}
    </WeatherWidget>
    </Draggable>
   
  );
}

export default Weather;