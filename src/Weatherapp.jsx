import { useState } from "react";
import Infobox from "./Infobox";
import Searchbox from "./Searchbox";

export default function Weatherapp(){
    const[weatherinfo,setweatherinfo]=useState({
        city:"delhi",
        temp:30,
        temp_min:28,
        temp_max:32,
        humidity:50,
        weather:"Clear"
    })
    let newinfo=(data)=>{
        setweatherinfo(data);
    }
    return(
        <div>
            <h1 style={{textAlign:"center"}}>this is weatherapp</h1>
            <Searchbox newinfo={newinfo}/>
            <Infobox infoboxinfo={weatherinfo}/>

        </div>
    )
}
