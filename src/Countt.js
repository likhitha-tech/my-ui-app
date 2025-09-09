import { useState } from "react";
import React from "react";

class Countt extends React.Component
{
state={count:0}
 incCount=()=>
{
this.setState({count:this.state.count+1})
}
 decCount=()=>
{
this.setState({count:this.state.count-1})
}
render(){
    return(
        <>
        <h2>count={this.state.count}</h2>
<button onClick={this.incCount}>Increment</button>&nbsp;&nbsp;
<button onClick={this.decCount}>Decrement</button>

        </>
    );

}
}
export default Countt;