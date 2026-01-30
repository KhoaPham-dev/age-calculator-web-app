// src/hooks/useAgeCalculator.ts

import { useState, useCallback } from 'react';
import { validateYear, calculateAge } from '../utils/validation';

export const useAgeCalculator = () => {
  const [yearOfBirth, setYearOfBirth] = useState<string>('');
  const [age, setAge] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleYearChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setYearOfBirth(value);
    if (error) {
      // Clear error as user types, assuming they are correcting it
      setError(null);
    }
  }, [error]);

  const handleCalculateAge = useCallback(() => {
    const validationError = validateYear(yearOfBirth);
    if (validationError) {
      setAge(null);
      setError(validationError);
      return;
    }

    const yearNum = parseInt(yearOfBirth, 10);
    const calculatedAge = calculateAge(yearNum);
    setAge(calculatedAge);
    setError(null);
  }, [yearOfBirth]);

  return {
    yearOfBirth,
    age,
    error,
    handleYearChange,
    handleCalculateAge,
  };
};
