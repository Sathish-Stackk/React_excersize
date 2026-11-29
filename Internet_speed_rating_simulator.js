import { useState } from "react";

function App() {
  const [speed, setSpeed] = useState("");

  const rating = speed >= 100 ? "Excellent" :
    speed >= 50 ? "Good" :
    speed >= 10 ? "Average" : "Slow";

  return (
    <div>
      <h2>Internet Speed Rating</h2>
      <input type="number" placeholder="Speed in Mbps"
        onChange={e => setSpeed(e.target.value)} />
      <p>Rating: {speed === "" ? "--" : rating}</p>
    </div>
  );
}

export default App;
