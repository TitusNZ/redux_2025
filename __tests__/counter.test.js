import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import counterReducer, { 
  increment, 
  decrement, 
  reset, 
  incrementByAmount 
} from '../src/features/counter/counterSlice';
import Counter from '../src/features/counter/Counter';

/**
 * Counter Tests
 * 
 * These tests demonstrate:
 * 1. Testing Redux reducers in isolation
 * 2. Testing React components connected to Redux
 * 3. Testing user interactions with dispatched actions
 */

// ============================================
// Reducer Tests (Unit Tests)
// ============================================
describe('counterSlice reducer', () => {
  const initialState = { value: 0, history: [] };

  test('should handle initial state', () => {
    expect(counterReducer(undefined, { type: 'unknown' })).toEqual(
      expect.objectContaining({ value: 0 })
    );
  });

  test('should handle increment', () => {
    const actual = counterReducer(initialState, increment());
    expect(actual.value).toEqual(1);
  });

  test('should handle decrement', () => {
    const actual = counterReducer(initialState, decrement());
    expect(actual.value).toEqual(-1);
  });

  test('should handle reset', () => {
    const stateWithValue = { value: 10, history: [] };
    const actual = counterReducer(stateWithValue, reset());
    expect(actual.value).toEqual(0);
  });

  test('should handle incrementByAmount', () => {
    const actual = counterReducer(initialState, incrementByAmount(5));
    expect(actual.value).toEqual(5);
  });

  test('should track action history', () => {
    let state = counterReducer(initialState, increment());
    state = counterReducer(state, increment());
    state = counterReducer(state, decrement());
    
    expect(state.history).toHaveLength(3);
    expect(state.history[0].action).toBe('increment');
    expect(state.history[2].action).toBe('decrement');
  });
});

// ============================================
// Component Tests (Integration Tests)
// ============================================
describe('Counter component', () => {
  // Helper function to render with Redux store
  const renderWithStore = (preloadedState = {}) => {
    const store = configureStore({
      reducer: { counter: counterReducer },
      preloadedState,
    });

    return {
      ...render(
        <Provider store={store}>
          <Counter />
        </Provider>
      ),
      store,
    };
  };

  test('renders the current count', () => {
    renderWithStore({ counter: { value: 42, history: [] } });
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  test('increments count when increment button is clicked', () => {
    const { store } = renderWithStore({ counter: { value: 0, history: [] } });
    
    fireEvent.click(screen.getByRole('button', { name: /increment counter/i }));
    
    expect(store.getState().counter.value).toBe(1);
  });

  test('decrements count when decrement button is clicked', () => {
    const { store } = renderWithStore({ counter: { value: 5, history: [] } });
    
    fireEvent.click(screen.getByRole('button', { name: /decrement counter/i }));
    
    expect(store.getState().counter.value).toBe(4);
  });

  test('resets count when reset button is clicked', () => {
    const { store } = renderWithStore({ counter: { value: 100, history: [] } });
    
    fireEvent.click(screen.getByRole('button', { name: /reset counter/i }));
    
    expect(store.getState().counter.value).toBe(0);
  });

  test('increments by custom amount', () => {
    const { store } = renderWithStore({ counter: { value: 0, history: [] } });
    
    // Change the input value
    const input = screen.getByRole('spinbutton', { name: /amount to increment/i });
    fireEvent.change(input, { target: { value: '10' } });
    
    // Click add amount button
    fireEvent.click(screen.getByRole('button', { name: /add amount/i }));
    
    expect(store.getState().counter.value).toBe(10);
  });
});
