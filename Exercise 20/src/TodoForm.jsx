import { useState, useContext } from "react";
import TodoContext from "./TodoContext";

const TodoForm = () => {
  const [text, setText] = useState("");
  const { dispatch } = useContext(TodoContext);

  const handleAdd = () => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
      };
      dispatch({ type: "add", payload: newTodo });
      setText("");
    }
  };

  return (
    <div className="flex gap-3 mb-6">
      <input
        className="flex-1 px-4 py-3 text-base text-gray-700 border border-gray-300 rounded-xl outline-none focus:border-purple-600"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
      />
      <button
        className="px-6 py-3 text-base font-bold text-white bg-purple-600 rounded-xl cursor-pointer hover:bg-purple-700"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
};

export default TodoForm;
