function Menu()
{
    const mystyle={
        color:"red",
        background:"lightblue",
        padding:"20px",
        border:"5px solid red"
    }
    return(
        <div>
<p style={mystyle}> this is example of internal style in react</p>
<p>We have extenal and embedded css also</p><br></br>
<h2> hello</h2>
<b style={mystyle}> we have global css also</b>
            </div>
    );
}
export default Menu;
