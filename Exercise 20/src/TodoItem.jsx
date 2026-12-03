import { useContext } from "react";
import TodoContext from "./TodoContext";

export const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);

  return (
    <li className="group flex items-center gap-3.5 px-4 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
      <input
        className="size-5 cursor-pointer accent-blue-600"
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: "toggle", payload: todo.id })}
      />
      <span
        className={`flex-1 text-lg ${
          todo.completed ? "line-through text-gray-400" : "text-gray-700"
        }`}
      >
        {todo.text}
      </span>
      <button
        className="bg-transparent border-0 text-rose-600 text-base cursor-pointer opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        onClick={() => dispatch({ type: "delete", payload: todo.id })}
      >
        Delete
      </button>
    </li>
  );
};
