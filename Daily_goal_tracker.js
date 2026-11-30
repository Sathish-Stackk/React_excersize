import { useState } from "react";

function App() {
  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState([]);

  const addGoal = () => {
    if (!goal.trim()) return;
    setGoals([...goals, { text: goal, done: false }]);
    setGoal("");
  };

  const toggle = (index) => {
    setGoals(goals.map((g, i) =>
      i === index ? { ...g, done: !g.done } : g
    ));
  };

  return (
    <div>
      <h2>Daily Goals</h2>
      <input value={goal} placeholder="Enter goal"
        onChange={e => setGoal(e.target.value)} />
      <button onClick={addGoal}>Add</button>
      {goals.map((g, i) => (
        <p key={i}>
          <input type="checkbox" checked={g.done}
            onChange={() => toggle(i)} />
          {g.text}
        </p>
      ))}
    </div>
  );
}

export default App;
