function Display(props)
{
return(
    <div style = {{backgroundColor:props.bgc}}>
 <p>My favourite car is</p>{props.name}
 <p>and its color is {props.c}</p>
 </div>
);

}
export default Display;