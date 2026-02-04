import { createSlice } from '@reduxjs/toolkit';

/**
 * Counter Slice
 * 
 * A "slice" is a collection of Redux reducer logic and actions for a single feature.
 * The name comes from splitting up the root Redux state object into multiple "slices".
 * 
 * createSlice automatically generates:
 * - Action creators (increment, decrement, reset, incrementByAmount)
 * - A reducer function
 */

const initialState = {
  value: 0,
  // Track history for demonstration purposes
  history: [],
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    /**
     * Increment the counter by 1
     * Redux Toolkit allows us to write "mutating" logic in reducers.
     * It doesn't actually mutate the state because it uses the Immer library,
     * which detects changes to a "draft state" and produces a brand new
     * immutable state based on those changes.
     */
    increment: (state) => {
      state.value += 1;
      state.history.push({ action: 'increment', value: state.value, timestamp: Date.now() });
    },
    
    /**
     * Decrement the counter by 1
     */
    decrement: (state) => {
      state.value -= 1;
      state.history.push({ action: 'decrement', value: state.value, timestamp: Date.now() });
    },
    
    /**
     * Reset the counter to 0
     */
    reset: (state) => {
      state.value = 0;
      state.history.push({ action: 'reset', value: 0, timestamp: Date.now() });
    },
    
    /**
     * Increment by a specific amount
     * Action payload is accessed via action.payload
     */
    incrementByAmount: (state, action) => {
      state.value += action.payload;
      state.history.push({ 
        action: `incrementByAmount(${action.payload})`, 
        value: state.value, 
        timestamp: Date.now() 
      });
    },
  },
});

// Export actions for use in components
export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;

// Selectors - functions to extract specific pieces of state
export const selectCount = (state) => state.counter.value;
export const selectHistory = (state) => state.counter.history;

// Export the reducer to be added to the store
export default counterSlice.reducer;
