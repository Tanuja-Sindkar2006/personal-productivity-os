import { useEffect, useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const loadTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!newTask) return;

    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: newTask,
        status: "pending",
      }),
    });

    setNewTask("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    });

    loadTasks();
  };

  const completeTask = async (task) => {
    await fetch(`http://localhost:5000/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...task,
        status: "done",
      }),
    });

    loadTasks();
  };

  const editTask = async (task) => {
    const title = prompt("Edit Task", task.title);

    if (!title) return;

    await fetch(`http://localhost:5000/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...task,
        title,
      }),
    });

    loadTasks();
  };

  return (
    <div>
      <h1>Tasks</h1>

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Task"
      />

      <button onClick={addTask}>Add</button>

      {tasks.map((task) => (
        <div className="card" key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.status}</p>

          <button onClick={() => editTask(task)}>
            Edit
          </button>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

          {task.status === "pending" && (
            <button onClick={() => completeTask(task)}>
              Complete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}