import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { 
  fetchTodos,
  addTodoAsync,
  setFilter,
  clearCompleted,
  selectFilteredTodos,
  selectTodosStatus,
  selectTodosFilter,
  selectTodoCounts,
} from './todosSlice';
import TodoItem from './TodoItem';
import * as styles from './todos.css';

/**
 * TodoList Component
 * 
 * This component demonstrates:
 * - Async thunks for data fetching
 * - Derived selectors for filtered data
 * - Multiple Redux actions in one component
 * - Loading states
 */
export const TodoList = () => {
  const dispatch = useAppDispatch();
  
  // Select state from Redux store
  const filteredTodos = useAppSelector(selectFilteredTodos);
  const status = useAppSelector(selectTodosStatus);
  const filter = useAppSelector(selectTodosFilter);
  const counts = useAppSelector(selectTodoCounts);
  
  // Local state for input
  const [newTodoText, setNewTodoText] = useState('');

  // Fetch todos on component mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [status, dispatch]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      dispatch(addTodoAsync(newTodoText.trim()));
      setNewTodoText('');
    }
  };

  // Filter button configuration
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Todo List</h2>
      
      {/* Add todo form */}
      <form onSubmit={handleSubmit} className={styles.inputContainer}>
        <input
          type="text"
          className={styles.input}
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo text"
        />
        <button 
          type="submit" 
          className={styles.addButton}
          disabled={status === 'loading' || !newTodoText.trim()}
        >
          Add
        </button>
      </form>
      
      {/* Filter buttons */}
      <div className={styles.filterContainer}>
        {filters.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? styles.filterButtonActive : styles.filterButton}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>
      
      {/* Loading state */}
      {status === 'loading' && filteredTodos.length === 0 && (
        <div className={styles.loadingContainer}>
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
            <span className="text-gray-500 text-sm">Loading todos...</span>
          </div>
        </div>
      )}
      
      {/* Todo list */}
      {filteredTodos.length > 0 ? (
        <ul className={styles.todoList}>
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      ) : status !== 'loading' && (
        <div className={styles.emptyState}>
          {filter === 'all' 
            ? 'No todos yet. Add one above!' 
            : `No ${filter} todos.`}
        </div>
      )}
      
      {/* Footer with stats and clear button */}
      {counts.total > 0 && (
        <div className={styles.footer}>
          <span className={styles.statsText}>
            {counts.active} item{counts.active !== 1 ? 's' : ''} left
          </span>
          {counts.completed > 0 && (
            <button
              className={styles.clearButton}
              onClick={() => dispatch(clearCompleted())}
            >
              Clear completed ({counts.completed})
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TodoList;
