import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import './App.css';
import "./SearchBox.css";
import WeatherApp from './WeatherApp';

export default function SearchBox({ updateInfo }) {

 let [city, setcity] = useState("");
 let [error, setError] = useState(false);
 const API_URL="https://api.openweathermap.org/data/2.5/weather";
 const API_KEY = "eb30ea2d7ea5417928c5639c37c2a58f";
   
   let getWeatherInfo = async () => {
       try{
        let Response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonResponse = await Response.json();
       console.log(jsonResponse);
       let result = {
          city: city,
          temp: jsonResponse.main.temp,
          tempMin: jsonResponse.main.temp_min,
          tempMax: jsonResponse.main.temp_max,
          humidity: jsonResponse.main.humidity,
          feelsLike: jsonResponse.main.feels_like,
          weather: jsonResponse.weather[0].description
       };
       console.log(result);
       return result;
       }catch(err) {
         throw err;
       }
    }

   
   let handleChange = (event) => {
    setcity(event.target.value);
   }

   let handleSubmit = async(event) => {
  try{
      event.preventDefault();
    console.log(city);
    setcity("");
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
  }catch(err){
   setError(true);
  }
   };


    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
             <TextField id="city" label="Search for City Name" variant="outlined" required value={city} onChange={handleChange}/> 
             <br /> <br />
              <Button variant="contained" type="submit"> Search </Button>  
            {error && <p style={{color: "red"}}>No such place exists!</p> }
            </form>
        </div>
    )
}