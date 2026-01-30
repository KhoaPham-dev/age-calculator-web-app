// src/types/index.ts

export interface AgeCalculatorState {
  yearOfBirth: string;
  age: number | null;
  error: string | null;
}

export type Action = 
  | { type: 'SET_YEAR_OF_BIRTH'; payload: string }
  | { type: 'SET_AGE'; payload: number | null }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_FORM' };
