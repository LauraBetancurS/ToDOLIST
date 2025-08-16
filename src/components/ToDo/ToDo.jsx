import { useState } from "react";
import "./ToDo.css";

export default function TodoList() {
  
  const [tasks, setTasks] = useState([]);  // task will be our array of tasks like {id, title , prioryty}
  const [filter, setFilter] = useState("none");// filter , set filter will be use for our estados low,medium , high
  //initialize with empty list and default filter "none".
  //These mirror the form fields. I keep them in state so the inputs are controlled (the UI always reflects state).

  // >>> FIX: add controlled input state <<<
  const [title, setTitle] = useState("");        // input value for task title
  const [priority, setPriority] = useState("medium"); // selected priority


  // Helper for sorting
  //I need a numeric order for priorities. Lower number = higher priority.
  //This makes sorting easy: compare numbers instead of strings.
  const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }; 


  //Add tasks (the submit handler) function
  function handleAddTask(e) {
    e.preventDefault();                 // stop form from reloading the page
       
    const newTask = {
      id: Math.floor(Math.random() * 1_000_000), // simple random ID
      title: title.trim(),
      priority,
    };

    setTasks(prev => [newTask, ...prev]); // 6.4 immutable update (prepend)
    setTitle("");                         // 6.5 reset form fields
    setPriority("medium");
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTasks = tasks
    // >>> FIX: make "none" behave like "show all" <<<
    .filter((t) => filter === "none" || t.priority === filter)
    .sort((a, b) => {
      // Only sort by priority now
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    });

  return ( 
    <main className="card">
      <header className="row">
        <h1>Basic Todolist :D</h1>
      </header>

      <div className="filter">
        <h1 className="label">Filter</h1>
        <select
          className="select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {/* keeping your same options */}
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <form className="form" onSubmit={handleAddTask}>
        <label className="label">Task</label>
        <input
          className="input"
          placeholder="pon tu task aqui "
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="label"> seleciona la priority de tu  NEW task aqui abajo :</label>
        <select
          className="select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>

        {/* >>> FIX: disable when title is empty/whitespace <<< */}
        <button className="btn" disabled={!title.trim()}>
          Add
        </button>
      </form>

      <ul className="list">
        {visibleTasks.map((t) => (
          <li key={t.id} className="item">
            <span className={`badge ${t.priority}`}>{t.priority}</span>
            <span className="title">{t.title}</span>
            <button
              className="btn danger"
              onClick={() => handleDeleteTask(t.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
