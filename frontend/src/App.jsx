import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:3000/api/v1/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null); // NEW
  const [editMode, setEditMode] = useState(false); // NEW

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API_URL);
      setTodos(res.data.data || []);
    } catch (error) {
      console.error("FETCH ERROR:", error);
      setError("Failed to fetch todos. Make sure backend is running!");
    } finally {
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setError("");
      await axios.post(API_URL, { title: title.trim() });
      setTitle("");
      await fetchTodos();
    } catch (error) {
      console.error("ADD ERROR:", error);
      setError("Failed to add todo");
    }
  };

  // NEW: Start Editing a Todo
  const startEdit = (todo) => {
    setEditMode(true);
    setEditId(todo._id);
    setTitle(todo.title); // pre-fill input
  };

  // NEW: Update Todo
  const updateTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await axios.put(`${API_URL}/${editId}`, { title: title.trim() });
      setTitle("");
      setEditMode(false);
      setEditId(null);
      fetchTodos();
    } catch (error) {
      console.error("UPDATE ERROR:", error);
      setError("Failed to update todo");
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id, completed) => {
    try {
      setError("");
      await axios.put(`${API_URL}/${id}`, { completed: !completed });
      await fetchTodos();
    } catch (error) {
      console.error("TOGGLE ERROR:", error);
      setError("Failed to update todo");
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/${id}`);
      await fetchTodos();
    } catch (error) {
      console.error("DELETE ERROR:", error);
      setError("Failed to delete todo");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>MERN TODO APP</h1>

      {error && <div style={styles.error}>{error}</div>}

      {/* ADD / UPDATE FORM */}
      <form onSubmit={editMode ? updateTodo : addTodo} style={styles.form}>
        <input
          type="text"
          placeholder="Enter todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
          disabled={loading}
        />
        <button style={styles.addBtn} disabled={loading}>
          {editMode ? "Save" : loading ? "..." : "Add"}
        </button>

        {editMode && (
          <button
            type="button"
            onClick={() => {
              setEditMode(false);
              setEditId(null);
              setTitle("");
            }}
            style={styles.cancelBtn}
          >
            Cancel
          </button>
        )}
      </form>

      {loading && todos.length === 0 ? (
        <p style={styles.loading}>Loading todos...</p>
      ) : todos.length === 0 ? (
        <p style={styles.empty}>No todos yet. Add one above!</p>
      ) : (
        <ul style={styles.list}>
          {todos.map((todo) => (
            <li key={todo._id} style={styles.item}>
              <span
                onClick={() => toggleTodo(todo._id, todo.completed)}
                style={{
                  ...styles.text,
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "gray" : "black",
                }}
              >
                {todo.title}
              </span>

              <div style={{ display: "flex", gap: "10px" }}>
                {/* NEW EDIT BUTTON */}
                <button
                  onClick={() => startEdit(todo)}
                  style={styles.editBtn}
                  title="Edit todo"
                >
                  ✏️
                </button>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  style={styles.deleteBtn}
                  title="Delete todo"
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={styles.footer}>
        <small>
          Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}
        </small>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  error: {
    padding: "10px",
    background: "#fee",
    color: "#c33",
    borderRadius: "5px",
    marginBottom: "15px",
    fontSize: "14px",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  addBtn: {
    padding: "10px 20px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
  cancelBtn: {
    padding: "10px 15px",
    background: "#aaa",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  loading: {
    textAlign: "center",
    color: "#666",
    padding: "20px",
  },
  empty: {
    textAlign: "center",
    color: "#999",
    padding: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  item: {
    padding: "12px",
    background: "#f7f7f7",
    marginBottom: "10px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    cursor: "pointer",
    flex: 1,
  },
  editBtn: {
    border: "none",
    background: "transparent",
    fontSize: "18px",
    cursor: "pointer",
  },
  deleteBtn: {
    border: "none",
    background: "transparent",
    fontSize: "18px",
    cursor: "pointer",
    padding: "5px",
  },
  footer: {
    marginTop: "20px",
    paddingTop: "15px",
    borderTop: "1px solid #eee",
    textAlign: "center",
    color: "#666",
  },
};

export default App;
