import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/**
 * Todos Slice with Async Thunks
 * 
 * This slice demonstrates more advanced Redux patterns:
 * - Async operations using createAsyncThunk
 * - Loading and error states
 * - Complex state updates
 */

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Sample initial todos
const sampleTodos = [
  { id: 1, text: 'Learn Redux basics', completed: true },
  { id: 2, text: 'Understand createSlice', completed: true },
  { id: 3, text: 'Master async thunks', completed: false },
];

/**
 * Async Thunk: Fetch todos from "API"
 * 
 * createAsyncThunk generates:
 * - pending: fetchTodos.pending
 * - fulfilled: fetchTodos.fulfilled
 * - rejected: fetchTodos.rejected
 */
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async () => {
    // Simulate API call
    await delay(800);
    return sampleTodos;
  }
);

/**
 * Async Thunk: Add a new todo
 */
export const addTodoAsync = createAsyncThunk(
  'todos/addTodoAsync',
  async (text) => {
    // Simulate API call
    await delay(300);
    return {
      id: Date.now(),
      text,
      completed: false,
    };
  }
);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  filter: 'all', // 'all' | 'active' | 'completed'
};

export const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    /**
     * Toggle a todo's completed status
     */
    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    
    /**
     * Delete a todo
     */
    deleteTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    
    /**
     * Set the filter
     */
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    
    /**
     * Clear all completed todos
     */
    clearCompleted: (state) => {
      state.items = state.items.filter((item) => !item.completed);
    },
  },
  
  /**
   * Extra Reducers handle actions from async thunks
   */
  extraReducers: (builder) => {
    builder
      // Handle fetchTodos
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Handle addTodoAsync
      .addCase(addTodoAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.push(action.payload);
      });
  },
});

// Export actions
export const { toggleTodo, deleteTodo, setFilter, clearCompleted } = todosSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectTodosStatus = (state) => state.todos.status;
export const selectTodosFilter = (state) => state.todos.filter;

// Derived selector: filtered todos
export const selectFilteredTodos = (state) => {
  const todos = state.todos.items;
  const filter = state.todos.filter;
  
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
};

// Derived selector: counts
export const selectTodoCounts = (state) => {
  const todos = state.todos.items;
  return {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };
};

export default todosSlice.reducer;
