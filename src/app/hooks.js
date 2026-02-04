import { useDispatch, useSelector } from 'react-redux';

/**
 * Custom Redux Hooks
 * 
 * These hooks provide a convenient way to interact with the Redux store.
 * Using custom hooks allows for better TypeScript support in the future
 * and centralizes the import of react-redux hooks.
 */

/**
 * useAppDispatch - Custom hook to dispatch actions
 * 
 * Usage:
 *   const dispatch = useAppDispatch();
 *   dispatch(increment());
 */
export const useAppDispatch = () => useDispatch();

/**
 * useAppSelector - Custom hook to select state from the store
 * 
 * Usage:
 *   const count = useAppSelector((state) => state.counter.value);
 */
export const useAppSelector = useSelector;
