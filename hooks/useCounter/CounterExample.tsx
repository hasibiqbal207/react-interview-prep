import React from 'react';
import useCounter from './useCounter';

/**
 * Example component demonstrating the usage of useCounter hook
 */
const CounterExample: React.FC = () => {
  const { count, increment, decrement, reset, setCount } = useCounter(0);

  return (
    <div>
      <h2>Counter Example</h2>
      <p>Current count: {count}</p>
      
      <div>
        <button onClick={increment}>Increment (+1)</button>
        <button onClick={decrement}>Decrement (-1)</button>
        <button onClick={reset}>Reset</button>
        <button onClick={() => setCount(10)}>Set to 10</button>
      </div>
    </div>
  );
};

export default CounterExample;
