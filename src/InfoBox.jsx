
import './SearchComponent.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

function InfoBox({info}){
    const INIT_URL = 
    "https://images.unsplash.com/photo-1673191898695-8252d409d82c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
    const HOT_URL =
    "https://images.unsplash.com/photo-1615066037299-7fd7fe32686b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN1bm55JTIwZGF5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
    const COLD_URL =
    "https://www.istockphoto.com/photo/morning-fog-over-a-beautiful-lake-surrounded-by-pine-forest-stock-photo-gm1306075353-396760090?utm_source=unsplash&utm_medium=affiliate&utm_campaign=srp_photos_bottom&utm_content=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fnature-cold&utm_term=nature+cold%3A%3Alayout-below-fold-units-2%3Aexperiment";
    const RAINY_URL =
    "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=hOE6L7f7OoSKUW1Q4tR27GoEkOU_ywKJGCvSO77SeZg=";
    return(
        <div className="InfoBox">
        <h1>Weather Info: {info.description}</h1>
        <div className='cardContainer'>
    <Card sx={{ maxWidth: 345 }}>
    <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80? RAINY_URL : info.temp>15? HOT_URL : COLD_URL}
        title="green iguana"
    />
    <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {info.city} {" "}
  {info.humidity > 80 ? (
    <ThunderstormIcon />
  ) : info.temp > 15 ? (
    <SunnyIcon />
  ) : (
    <AcUnitIcon />
  )}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
        <div>Tempreature:{info.temp}&deg;C</div>
        <div>Humidity:{info.humidity}</div>
        <p>Min Temp: {info.tempMin}</p>
        <p>Max Temp: {info.tempMax}</p>
        <p>The weather can be described as {info.description} and feels like {info.feelsLike}</p>
        </Typography>
    </CardContent>
    </Card>
    </div>
        </div>
    )
}

export default InfoBox;