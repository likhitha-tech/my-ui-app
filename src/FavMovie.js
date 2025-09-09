import { useState } from "react";
function FavMovie()
{
const[movie,setMovie]=useState({
    mvname:"coolie",
    mvhero:"Rajanikanth",
    tckcost:"500"
});
const updateMv=()=>{
    setMovie(cg =>{
        return{...cg,mvname:"war2",mvhero:"NTR",tckcost:"650"}
    });
}
    return(
<>
<h2>my favourite movie is {movie.mvname} and hero is {movie.mvhero} 
    and its ticket cost is {movie.tckcost} </h2>
    <button onClick={updateMv}> Moviee</button>
</>
    );

}

export default FavMovie;