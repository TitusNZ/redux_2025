import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import todosReducer from '../features/todos/todosSlice';
import themeReducer from '../features/theme/themeSlice';

/**
 * Redux Store Configuration
 * 
 * The store is the central hub for all application state.
 * It's configured using Redux Toolkit's configureStore, which:
 * - Automatically sets up Redux DevTools
 * - Adds redux-thunk middleware by default
 * - Enables development checks for common mistakes
 */
export const store = configureStore({
  reducer: {
    // Each slice gets its own key in the state tree
    counter: counterReducer,
    todos: todosReducer,
    theme: themeReducer,
  },
  // DevTools is automatically enabled in development
  devTools: process.env.NODE_ENV !== 'production',
});

// Export types for use with hooks
export default store;
