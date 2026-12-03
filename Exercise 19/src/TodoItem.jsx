import React, { useContext } from "react";
import TodoContext from "./TodoContext";
import styles from "./TodoItem.module.css";

export const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);

  return (
    <li className={styles.item}>
      <input
        className={styles.checkbox}
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: "toggle", payload: todo.id })}
      />
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
        onClick={() => dispatch({ type: "toggle", payload: todo.id })}
      >
        {todo.text}
      </span>
      <button
        className={styles.deleteButton}
        onClick={() => dispatch({ type: "delete", payload: todo.id })}
      >
        Delete
      </button>
    </li>
  );
};
