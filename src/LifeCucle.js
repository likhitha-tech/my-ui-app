import React, { useState, useEffect } from "react";

function Lifecucle() {
  const [count, setCount] = useState(0);

  // 1️⃣ componentDidMount → Runs once when component mounts
  useEffect(() => {
    console.log(" Component Mounted");

    // 3️⃣ componentWillUnmount → Runs when component unmounts
    return () => {
      console.log(" Component Unmounted");
    };
  }, []);

  // 2️⃣ componentDidUpdate → Runs whenever 'count' changes
  useEffect(() => {
    console.log(`Count Updated: ${count}`);
  }, [count]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>React Lifecycle Example</h2>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Lifecucle;
