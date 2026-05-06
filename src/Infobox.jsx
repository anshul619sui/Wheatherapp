import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./Infobox.css";
export default function Infobox({infoboxinfo}){
   let img_url="https://images.unsplash.com/photo-1532936991818-d0611467fbee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9nfGVufDB8fDB8fHww"
    return(
        <div className='Ibox'>
                <Card sx={{ maxWidth: 400 }}>
      <CardMedia
        sx={{ height: 250 }}
        image={img_url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {infoboxinfo.city}
        </Typography>
        <Typography variant="body2"  sx={{ color: 'text.secondary' }} component={"span"} >
     <div>
    <  p>  Temp-{infoboxinfo.temp} </p> 
          <p> Temp_min-{infoboxinfo.temp_min} </p> 
          <p>   humidity-{infoboxinfo.humidity}</p>
          <p>weather-{infoboxinfo.weather}</p>
          
</div>  
        </Typography>
      </CardContent>
      <CardActions>
        
      </CardActions>
    </Card>
        </div>
    )
}
