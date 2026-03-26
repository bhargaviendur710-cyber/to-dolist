import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const handleAdd = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  // Delete Task
  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Toggle Complete
  const handleToggle = (index) => {
    const updated = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  // Filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  // ✅ Progress %
  const completedCount = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  // 🎨 Inline Styles
  const styles = {
    app: {
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial",
    },
    input: {
      padding: "8px",
      marginRight: "10px",
    },
    button: {
      padding: "6px 12px",
      margin: "5px",
      cursor: "pointer",
    },
    listItem: {
      display: "flex",
      justifyContent: "space-between",
      margin: "10px auto",
      width: "350px",
      border: "1px solid #ccc",
      padding: "10px",
      borderRadius: "5px",
      alignItems: "center",
    },
  };

  return (
    <div style={styles.app}>
      <h1> 📝 To-Do List</h1>

      {/* Input */}
      <div>
        <input
          style={styles.input}
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />
        <button style={styles.button} onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Filters */}
      <div>
        <button style={styles.button} onClick={() => setFilter("all")}>
          All
        </button>
        <button style={styles.button} onClick={() => setFilter("active")}>
          Active
        </button>
        <button style={styles.button} onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      {/* ✅ Progress Display */}
      <h3>
        Completed: {completedCount}/{total} ({percentage}%)
      </h3>

      {/* Tasks */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTasks.map((t, index) => (
          <li key={index} style={styles.listItem}>
            <div>
              {/* ✅ Checkbox */}
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggle(index)}
              />

              {/* Task Text */}
              <span
                style={{
                  marginLeft: "10px",
                  textDecoration: t.completed ? "line-through" : "none",
                }}
              >
                {t.text}
              </span>
            </div>

            <button
              style={styles.button}
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

