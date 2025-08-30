import { Dispatch, SetStateAction, useState } from 'react';

/**
 * A custom React hook that manages a counter state with utility functions.
 * 
 * @description
 * The useCounter hook provides a simple way to manage a numeric counter state in React components.
 * It includes utility functions for incrementing, decrementing, resetting, and directly setting the counter value.
 * 
 * @param {number} [initialValue=0] - The initial value for the counter. Defaults to 0 if not provided.
 * 
 * @returns {Object} An object containing the counter state and utility functions:
 * - count: The current value of the counter
 * - increment: Function to increment the counter by 1
 * - decrement: Function to decrement the counter by 1
 * - reset: Function to reset the counter to its initial value
 * - setCount: Function to directly set the counter to a specific value
 * 
 * @example
 * ```tsx
 * function CounterComponent() {
 *   const { count, increment, decrement, reset } = useCounter(10);
 *   
 *   return (
 *     <div>
 *       <p>Count: {count}</p>
 *       <button onClick={increment}>+</button>
 *       <button onClick={decrement}>-</button>
 *       <button onClick={reset}>Reset</button>
 *     </div>
 *   );
 * }
 * ```
 */
interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: Dispatch<SetStateAction<number>>;
}

const useCounter = (initialValue = 0): UseCounterReturn => {
  const [count, setCount] = useState(initialValue);

  return {
    count,
    increment: () => setCount(prev => prev + 1),
    decrement: () => setCount(prev => prev - 1),
    reset: () => setCount(initialValue),
    setCount,
  };
};

export default useCounter;