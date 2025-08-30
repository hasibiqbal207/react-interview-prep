import React, { useEffect } from 'react';
import useDefault from './useDefault';

/**
 * Example component demonstrating various use cases of useDefault hook
 */
const DefaultExample: React.FC = () => {
  // Basic usage with primitive values
  const [username, setUsername] = useDefault("Guest", null);
  const [count, setCount] = useDefault(0, undefined);
  
  // Using with objects
  const [settings, setSettings] = useDefault(
    { theme: 'light', notifications: true },
    null
  );
  
  // Using with initializer function
  const [lastVisit, setLastVisit] = useDefault(
    new Date(),
    () => {
      const stored = localStorage.getItem('lastVisit');
      return stored ? new Date(stored) : null;
    }
  );

  // Demonstrating state updates
  useEffect(() => {
    // Simulating async data loading
    const timer = setTimeout(() => {
      setUsername("John");
      setCount(5);
      setSettings({ theme: 'dark', notifications: false });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h2>useDefault Hook Examples</h2>
      
      <section>
        <h3>Basic Usage</h3>
        <p>Username (defaults to "Guest"): {username}</p>
        <p>Count (defaults to 0): {count}</p>
        <button onClick={() => setUsername(null)}>Clear Username</button>
        <button onClick={() => setCount(undefined)}>Clear Count</button>
      </section>

      <section>
        <h3>Object State</h3>
        <pre>
          Settings: {JSON.stringify(settings, null, 2)}
        </pre>
        <button onClick={() => setSettings(null)}>Clear Settings</button>
      </section>

      <section>
        <h3>Date with Initializer</h3>
        <p>Last Visit: {lastVisit.toLocaleString()}</p>
        <button onClick={() => {
          const now = new Date();
          localStorage.setItem('lastVisit', now.toISOString());
          setLastVisit(now);
        }}>Update Last Visit</button>
      </section>
    </div>
  );
};

export default DefaultExample;
