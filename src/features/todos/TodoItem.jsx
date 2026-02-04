import { useAppDispatch } from '../../app/hooks';
import { toggleTodo, deleteTodo } from './todosSlice';
import * as styles from './todos.css';

/**
 * TodoItem Component
 * 
 * Displays a single todo with toggle and delete functionality.
 * Demonstrates dispatching actions with payloads.
 */
export const TodoItem = ({ todo }) => {
  const dispatch = useAppDispatch();

  return (
    <li className={styles.todoItem}>
      {/* Checkbox to toggle completion */}
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      
      {/* Todo text with conditional styling */}
      <span className={todo.completed ? styles.todoTextCompleted : styles.todoText}>
        {todo.text}
      </span>
      
      {/* Delete button */}
      <button
        className={styles.deleteButton}
        onClick={() => dispatch(deleteTodo(todo.id))}
        aria-label={`Delete "${todo.text}"`}
      >
        ×
      </button>
    </li>
  );
};

export default TodoItem;
