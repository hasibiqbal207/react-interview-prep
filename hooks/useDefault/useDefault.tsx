import { useState } from 'react';

/**
 * A custom React hook that provides a default value when the state is null or undefined.
 * 
 * @description
 * The useDefault hook is similar to useState but provides a fallback default value when
 * the state becomes null or undefined. This is useful for handling optional values while
 * ensuring a valid default is always available.
 * 
 * @template TStateType - The type of the state value
 * 
 * @param {TStateType} defaultValue - The fallback value to use when state is null/undefined
 * @param {TStateType | (() => TStateType)} initialValue - The initial state value or initializer function
 * 
 * @returns {readonly [TStateType, React.Dispatch<React.SetStateAction<TStateType | undefined | null>>]} 
 * A tuple containing:
 * - The current state value (or default value if state is null/undefined)
 * - A setter function to update the state
 * 
 * @example
 * ```tsx
 * function UserProfile() {
 *   // Will show "Guest" when username is null/undefined
 *   const [username, setUsername] = useDefault("Guest", null);
 *   
 *   // Will show 0 when count is null/undefined
 *   const [count, setCount] = useDefault(0, undefined);
 *   
 *   // Using with an initializer function
 *   const [date, setDate] = useDefault(
 *     new Date(), 
 *     () => localStorage.getItem('lastVisit')
 *   );
 *   
 *   return (
 *     <div>
 *       <p>Welcome, {username}!</p>
 *       <p>Visit count: {count}</p>
 *     </div>
 *   );
 * }
 * ```
 */
export default function useDefault<TStateType>(
  defaultValue: TStateType,
  initialValue: TStateType | (() => TStateType),
) {
  const [value, setValue] = useState<TStateType | undefined | null>(
    initialValue,
  );

  if (value === undefined || value === null) {
    return [defaultValue, setValue] as const;
  }

  return [value, setValue] as const;
}
