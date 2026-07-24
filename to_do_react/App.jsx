import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // AI-like Priority Function
  const getPriority = (task) => {
    const text = task.toLowerCase();

    if (
      text.includes("exam") ||
      text.includes("assignment") ||
      text.includes("project") ||
      text.includes("urgent") ||
      text.includes("interview")
    ) {
      return "High";
    }

    if (
      text.includes("meeting") ||
      text.includes("shopping") ||
      text.includes("call") ||
      text.includes("email")
    ) {
      return "Medium";
    }

    return "Low";
  };

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: task,
        priority: getPriority(task),
      },
    ]);

    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h1>AI To-Do List</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            <div>
              <h3>{item.text}</h3>

              <span className={item.priority.toLowerCase()}>
                {item.priority}
              </span>
            </div>

            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;