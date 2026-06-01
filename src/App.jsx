import { useState } from "react";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const handleAddTask = () => {
    if (!task.trim()) return;
    
    const newTask = { id: Date.now(), title: task }; 
    
    setTasks([...tasks, newTask]);
    setTask("");
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>My Todo List</h1>
      
      <div>
        <input  
          type="text"  
          placeholder="Enter Task"  
          value={task}  
          onChange={(e) => setTask(e.target.value)} 
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>
      
      <div>
        <input  
          type="text"  
          placeholder="Search Task"  
          value={search}  
          onChange={(e) => setSearch(e.target.value)} 
        />
      </div>

      <div>
        {filteredTasks.map((item) => (
          <div key={item.id} className="task-item">
            <span>{item.title}</span>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        ))}
      </div>

      {tasks.length === 0 && <p>No more tasks!</p>}
    </div>
  );
}