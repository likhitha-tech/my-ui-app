import { useState } from "react";

function OnChangeEvent()
{
      const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };
    return(
        <div>
<input type="text" value={name}
onChange={handleChange}
placeholder="enter your name"
>
</input>
<p>My name is <b>{name}</b></p>
        </div>
    )
}
export default OnChangeEvent;
