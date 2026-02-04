import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { 
  increment, 
  decrement, 
  reset, 
  incrementByAmount,
  selectCount,
  selectHistory 
} from './counterSlice';
import * as styles from './counter.css';

/**
 * Counter Component
 * 
 * This component demonstrates the basic Redux flow:
 * 1. Read state from the store using useSelector (via useAppSelector)
 * 2. Dispatch actions to update the store using useDispatch (via useAppDispatch)
 * 
 * Redux Flow:
 * User Click → Dispatch Action → Reducer Updates State → Component Re-renders
 */
export const Counter = () => {
  // Get the dispatch function to send actions to the store
  const dispatch = useAppDispatch();
  
  // Select the current count value from the Redux store
  const count = useAppSelector(selectCount);
  
  // Select the history for display
  const history = useAppSelector(selectHistory);
  
  // Local state for the increment amount input
  const [incrementAmount, setIncrementAmount] = useState(5);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Redux Counter</h2>
      
      {/* Display the current count from Redux state */}
      <div className={styles.countDisplay}>
        {count}
      </div>
      
      {/* Action buttons that dispatch Redux actions */}
      <div className={styles.buttonGroup}>
        <button 
          className={styles.primaryButton}
          onClick={() => dispatch(increment())}
          aria-label="Increment counter"
        >
          + Increment
        </button>
        
        <button 
          className={styles.primaryButton}
          onClick={() => dispatch(decrement())}
          aria-label="Decrement counter"
        >
          − Decrement
        </button>
        
        <button 
          className={styles.dangerButton}
          onClick={() => dispatch(reset())}
          aria-label="Reset counter"
        >
          Reset
        </button>
      </div>
      
      {/* Increment by custom amount */}
      <div className={styles.inputGroup}>
        <input
          className={styles.input}
          type="number"
          value={incrementAmount}
          onChange={(e) => setIncrementAmount(Number(e.target.value))}
          aria-label="Amount to increment"
        />
        <button
          className={styles.secondaryButton}
          onClick={() => dispatch(incrementByAmount(incrementAmount))}
        >
          Add Amount
        </button>
      </div>
      
      {/* Action history display */}
      {history.length > 0 && (
        <div className={styles.historySection}>
          <div className={styles.historyTitle}>Action History</div>
          {[...history].reverse().slice(0, 5).map((item, index) => (
            <div key={index} className={styles.historyItem}>
              {item.action} → {item.value}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Counter;
