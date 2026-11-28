import { useState } from "react";

function App() {
  const [meters, setMeters] = useState("");

  const kilometers = meters === ""
    ? "" : (Number(meters) / 1000).toFixed(3);

  const feet = meters === ""
    ? "" : (Number(meters) * 3.28084).toFixed(2);

  return (
    <div>
      <h2>Length Converter</h2>
      <input type="number" value={meters}
        placeholder="Enter meters"
        onChange={e => setMeters(e.target.value)} />
      <p>Kilometers: {kilometers}</p>
      <p>Feet: {feet}</p>
    </div>
  );
}

export default App;
