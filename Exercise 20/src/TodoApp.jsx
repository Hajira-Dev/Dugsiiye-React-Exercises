import { useReducer } from "react";
import TodoContext from "./TodoContext";
import { reducer, initialState } from "./reducer";
import { TodoList } from "./TodoList";
import TodoForm from "./TodoForm";

const TodoApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      <div className="min-h-screen flex justify-center items-start px-4 py-10 bg-linear-to-br from-purple-100 to-blue-100 font-sans">
        <div className="w-full max-w-xl bg-white rounded-2xl px-11 py-8 shadow-xl shadow-purple-200/60">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-7">
            My Todo List
          </h2>
          <TodoForm />
          <TodoList />
        </div>
      </div>
    </TodoContext.Provider>
  );
};

export default TodoApp;
