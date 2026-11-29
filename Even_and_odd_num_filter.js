import { useState } from "react";

function App() {
  const [numbers, setNumbers] = useState("");
  const list = numbers.split(",").map(Number).filter(n => !isNaN(n));

  return (
    <div>
      <h2>Even & Odd Filter</h2>
      <input placeholder="Numbers separated by commas"
        onChange={e => setNumbers(e.target.value)} />
      <p>Even: {list.filter(n => n % 2 === 0).join(", ")}</p>
      <p>Odd: {list.filter(n => n % 2 !== 0).join(", ")}</p>
    </div>
  );
}

export default App;
