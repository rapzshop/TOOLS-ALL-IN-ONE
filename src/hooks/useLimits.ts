import { useState, useEffect } from 'react';

const LIMIT_KEY = 'rxcrack_ai_limits';
const INITIAL_LIMIT = 10;

export function useLimits() {
  const [limits, setLimits] = useState<number>(() => {
    const saved = localStorage.getItem(LIMIT_KEY);
    return saved ? parseInt(saved, 10) : INITIAL_LIMIT;
  });

  useEffect(() => {
    localStorage.setItem(LIMIT_KEY, limits.toString());
  }, [limits]);

  const consumeLimit = () => {
    if (limits > 0) {
      setLimits(prev => prev - 1);
      return true;
    }
    return false;
  };

  const addLimits = (amount: number) => {
    setLimits(prev => prev + amount);
  };

  return { limits, consumeLimit, addLimits };
}
