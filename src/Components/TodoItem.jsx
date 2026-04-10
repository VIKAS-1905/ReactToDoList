function TodoItem({ item, deleteTodo }) {
  return (
    <div className="list-item">
      <span>{item.text}</span>
      <span>{item.date}</span>
      <button
        className="delete-btn"
        onClick={() => deleteTodo(item.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;