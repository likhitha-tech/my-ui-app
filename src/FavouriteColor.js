import { useState } from "react";

function FavouriteColor()
{
const[laptop,setLaptop]=useState({
        lname:"dell",
        cost:"50000",
        ram:"16gb"
    });
    const updateNm =()=>{
            setLaptop(chng =>
            {
                  return{...chng,lname:"Apple",cost:100000,ram:"20gb"}
            } )
         }
    return(
<>
<h2>My laptop name is {laptop.lname}and its ram is{laptop.ram} 
    and its cost is{laptop.cost}</h2>
<button onClick={updateNm}>Laptopp</button>
</>
   );
}
export default FavouriteColor;