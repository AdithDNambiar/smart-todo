import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/tasks/");
    setTasks(res.data);
  };

  // Fetch categories
  const fetchCategories = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/categories/");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchTasks();
    fetchCategories();
  }, []);

  // Create Task
  const createTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    await axios.post("http://127.0.0.1:8000/api/tasks/", {
      title: newTask,
      category: selectedCategory || null,
    });
    setNewTask("");
    setSelectedCategory("");
    fetchTasks();
  };

  // Toggle Task Status
  const toggleTask = async (id, completed) => {
    await axios.patch(`http://127.0.0.1:8000/api/tasks/${id}/`, {
      completed: !completed,
    });
    fetchTasks();
  };

  // Delete Task
  const deleteTask = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/tasks/${id}/`);
    fetchTasks();
  };

  // Create Category
  const createCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    await axios.post("http://127.0.0.1:8000/api/categories/", {
      name: newCategory,
    });
    setNewCategory("");
    fetchCategories();
  };

  // Delete Category
  const deleteCategory = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/categories/${id}/`);
    fetchCategories();
    fetchTasks();
  };

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    if (filter.startsWith("cat:")) return task.category === parseInt(filter.split(":")[1]);
    return true;
  });

  // Styles
  const colors = {
    primary: "#5A67D8", // deep purple
    secondary: "#F6E05E", // soft yellow
    completed: "#C6F6D5", // green
    pending: "#FED7D7", // red
    background: "#F7FAFC", // light gray
    text: "#2D3748", // dark gray
  };

  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: colors.background,
      minHeight: "100vh",
      padding: "50px 20px",
      color: colors.text,
    },
    title: {
      fontSize: "42px",
      fontWeight: "700",
      marginBottom: "40px",
      textAlign: "center",
      background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    form: {
      marginBottom: "25px",
      display: "flex",
      justifyContent: "center",
      gap: "12px",
      flexWrap: "wrap",
    },
    input: {
      padding: "12px 16px",
      fontSize: "16px",
      borderRadius: "10px",
      border: "1px solid #CBD5E0",
      outline: "none",
      transition: "0.3s",
    },
    inputFocus: {
      borderColor: colors.primary,
      boxShadow: `0 0 0 3px rgba(90,103,216,0.2)`,
    },
    button: {
      padding: "12px 22px",
      fontSize: "16px",
      borderRadius: "10px",
      border: "none",
      cursor: "pointer",
      background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
      color: "#fff",
      fontWeight: "600",
      transition: "0.3s",
    },
    buttonHover: {
      transform: "scale(1.05)",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    },
    buttonRed: {
      background: "#E53E3E",
    },
    categoryList: {
      marginBottom: "35px",
    },
    categoryItem: {
      marginBottom: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
    },
    filterGroup: {
      marginBottom: "35px",
      display: "flex",
      justifyContent: "center",
      gap: "12px",
      flexWrap: "wrap",
    },
    taskItem: (completed) => ({
      marginBottom: "14px",
      borderRadius: "12px",
      padding: "18px 24px",
      width: "420px",
      margin: "12px auto",
      backgroundColor: completed ? colors.completed : colors.pending,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "0.3s all",
    }),
    taskTitle: (completed) => ({
      textDecoration: completed ? "line-through" : "none",
      cursor: "pointer",
      flex: 1,
      fontSize: "18px",
      fontWeight: "500",
      color: colors.text,
      transition: "0.3s",
    }),
    small: {
      color: "#4A5568",
      marginLeft: "10px",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Smart ToDo</h1>

      {/* Add Task */}
      <form
        onSubmit={createTask}
        style={styles.form}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task"
          style={styles.input}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={styles.input}
        >
          <option value="">No Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <button type="submit" style={styles.button}>
          Add Task
        </button>
      </form>

      {/* Add Category */}
      <form
        onSubmit={createCategory}
        style={styles.form}
      >
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Enter category name"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Add Category
        </button>
      </form>

      {/* Categories */}
      <div style={styles.categoryList}>
        <h3>Categories</h3>
        {categories.length === 0 ? (
          <p>No categories</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} style={styles.categoryItem}>
              <span>{cat.name}</span>
              <button
                onClick={() => deleteCategory(cat.id)}
                style={{ ...styles.button, ...styles.buttonRed }}
              >
                Delete
              </button>
              <button
                onClick={() => setFilter(`cat:${cat.id}`)}
                style={styles.button}
              >
                Show Tasks
              </button>
            </div>
          ))
        )}
      </div>

      {/* Filters */}
      <div style={styles.filterGroup}>
        <button onClick={() => setFilter("all")} style={styles.button}>
          All
        </button>
        <button onClick={() => setFilter("completed")} style={styles.button}>
          Completed
        </button>
        <button onClick={() => setFilter("pending")} style={styles.button}>
          Pending
        </button>
      </div>

      {/* Tasks */}
      {filteredTasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        filteredTasks.map((task) => (
          <div key={task.id} style={styles.taskItem(task.completed)}>
            <span
              style={styles.taskTitle(task.completed)}
              onClick={() => toggleTask(task.id, task.completed)}
            >
              {task.title}
              {task.category && (
                <small style={styles.small}>
                  [ {categories.find((c) => c.id === task.category)?.name} ]
                </small>
              )}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ ...styles.button, ...styles.buttonRed }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
