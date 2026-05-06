
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from "react";
import "./Searchbox.css";

const weatherApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

export default function Searchbox({newinfo}){
    const[city,setcity]=useState("")
    const[error,seterror]=useState("")
    function inputchange(event){
             setcity(event.target.value)
             
    }
   
    async function detail(){
        if (!weatherApiKey) {
            throw new Error("Missing OpenWeather API key");
        }

        let api_url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`;

        try {
            let response=await fetch(api_url);
            if (!response.ok) {
                throw new Error("Unable to fetch weather details");
            }
            let jasonres= await response.json();
            console.log(jasonres);
            let result={
                city:city,
                temp:jasonres.main.temp,
                temp_min:jasonres.main.temp_min,
                temp_max:jasonres.main.temp_max,
                humidity:jasonres.main.humidity,
                weather:jasonres.weather[0].main
            }
            console.log(result);
            return result;
        }
        catch(err){
            throw err;
        }
    }
     async function clicked(event){
       try{
          event.preventDefault();
        seterror("");
        console.log(city)
        setcity("")

          let updatestate=await detail();
          newinfo(updatestate);
          

       }
       catch(err){
        seterror(err.message)

       }
      



       
    }
    return(
        <div className='sbox'>
            <form onSubmit={clicked}>
            <TextField variant="outlined"  name="bitb" label="city name" id="nameplate" value={city} onChange={inputchange}></TextField>
            <br />
            <Button style={{margin:20}} variant="outlined" type='submit' >search</Button>
            <br />
             {error&& <p style={{margin:10 ,color:"red"}}>{error === "Missing OpenWeather API key" ? "add VITE_OPENWEATHER_API_KEY in weatherapp/.env.local" : "no such place exist"}</p> }
             <br />
</form>
        </div>
    )
}
