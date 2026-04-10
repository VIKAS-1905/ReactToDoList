import { useState } from "react";

function TodoInput({ addTodo }) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");

  // 👉 Get today's date (for restriction)
  const today = new Date().toISOString().split("T")[0];

  const handleAdd = () => {
    if (task === "" || date === "") {
      alert("Please fill all fields");
      return;
    }

    addTodo(task, date);
    setTask("");
    setDate("");
  };

  return (
    <div className="input-section">
      <input
        type="text"
        placeholder="Add ToDo here"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        type="date"
        value={date}
        min={today}   // 🔥 prevents past dates
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="add-btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;