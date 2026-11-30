import { useState } from "react";

function App() {
  const [dice, setDice] = useState(1);

  const roll = () => setDice(Math.floor(Math.random() * 6) + 1);

  return (
    <div>
      <h2>Dice Simulator</h2>
      <h1>{dice}</h1>
      <button onClick={roll}>Roll Dice</button>
    </div>
  );
}

export default App;
