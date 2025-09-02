import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { addTodo, deleteTodo } from "./todoSlice";
import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (text) {
      dispatch(addTodo(text));
      setText("");
    }
  };
  const handleRemoveTodo = (id: number) => {
    dispatch(deleteTodo(id));
  };
  return (
    <>
      <div>
        <h1>Todo App</h1>
        <input
          type="text"
          placeholder="Enter todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button onClick={handleAddTodo}>Add Todo</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleRemoveTodo(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
