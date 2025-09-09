import { useState } from "react";

function CountrySelect() {
  const [country, setCountry] = useState("");

  const handleChange = (e) => {
    setCountry(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Your Country</h2>
      <select value={country} onChange={handleChange}>
        <option value="">--Select--</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="UK">UK</option>
      </select>
      {country && <p>You selected: <b>{country}</b></p>}
    </div>
  );
}

export default CountrySelect;