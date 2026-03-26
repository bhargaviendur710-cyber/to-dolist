import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim() === "") return; // prevent empty task

    setTasks([...tasks, task]);
    setTask(""); // clear input
  };

  return (
    <div>
      <h1>To-Do App</h1>

      {/* Input */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      {/* Button */}
      <button onClick={handleAdd}>Add</button>

      {/* Task List */}
      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;