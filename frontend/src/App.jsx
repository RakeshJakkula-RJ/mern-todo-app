import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

 const API = "http://localhost:8000/api/todos";

  const fetchTodos = async () => {
  try {
    const res = await axios.get(API);
    setTodos(res.data);
  } catch (error) {
    console.log(error.message);
  }
};

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) {
  alert("Title is required");
  return;
}

    await axios.post(API, {
      title,
      description,
    });

    setTitle("");
    setDescription("");

    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  const toggleComplete = async (todo) => {
    await axios.put(`${API}/${todo._id}`, {
      completed: !todo.completed,
    });

    fetchTodos();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>MERN Todo App</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={addTodo}>Add Todo</button>

      <hr />

      {todos.map((todo) => (
        <div key={todo._id}>
          <h3>
            {todo.title} - {todo.completed ? "Completed" : "Pending"}
          </h3>

          <p>{todo.description}</p>

          <button onClick={() => toggleComplete(todo)}>
            Toggle
          </button>

          <button onClick={() => deleteTodo(todo._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;