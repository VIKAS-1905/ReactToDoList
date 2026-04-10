import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo }) {
  return (
    <div className="list">
      {todos.map((item) => (
        <TodoItem key={item.id} item={item} deleteTodo={deleteTodo} />
      ))}
    </div>
  );
}

export default TodoList;