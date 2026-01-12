import { useRootViewModel } from "./hooks/useRootViewModel";
import { useState } from "react";

function App() {
  const { state, rootViewModel } = useRootViewModel();
  const [newTitle, setNewTitle] = useState("");

  return (
    <>
      <input
        type="text"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <button
        onClick={() => {
          rootViewModel.addTodo(newTitle);
          setNewTitle("");
        }}
      >
        Add todo
      </button>
      <hr />
      <ul>
        {state.todos.map((todo, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={todo.complete}
              onChange={() => todo.setComplete(!todo.complete)}
            />
            {todo.title}
            <button onClick={() => todo.destroy()}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
