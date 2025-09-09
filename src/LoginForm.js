import { useState } from "react";

function LoginForm()
{
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");

    const handleSubmit =(e)=>
    {
        e.preventDefault();// stop regresh page

        if(username==="" || password==="")
        {
            alert("Both are required");
        }
        else{
            alert(`Welcome, ${username}!`);
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
            <input type="text" value={username} placeholder="enter name"
                      onChange={(e) => setUsername(e.target.value)}>
        </input>
          <input type="password" value={password} placeholder="enter password"
                      onChange={(e) => setPassword(e.target.value)}>
        </input>
        <br/>
                <button type="submit">Login</button>

</form>
        </div>
    )
}
export default LoginForm;