
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchComponent.css';
import {useState} from 'react';

function SearchComponent({updateInfo}){
    let[city, setCity] = useState("");
    let[err, setErr] = useState(false);

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

const getWeatherInfo = async () => {
  try {
    const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    const jsonResponse = await response.json();

    console.log(jsonResponse);
    const result = {
      city: jsonResponse.name,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      description: jsonResponse.weather[0].description,
    };

    console.log(result);
    return result;
  } catch (err) {
    throw err;
  }
};

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async(event) => {
try{
          event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
} catch (err){
setErr(true);
}
    }
    return(
        <div className='SearchComponent'>
        <form onSubmit={handleSubmit}>
<TextField id="City" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
<br></br>
<br></br>
<Button variant="contained" type="submit" color="primary">Submit</Button>
{err && <p>No such place is available on this API!</p>}
        </form>
        </div>
    )
}

export default SearchComponent;