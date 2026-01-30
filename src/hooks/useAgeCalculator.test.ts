// src/hooks/useAgeCalculator.test.ts

import { renderHook, act } from '@testing-library/react';
import { useAgeCalculator } from './useAgeCalculator';

describe('useAgeCalculator', () => {
  const currentYear = new Date().getFullYear();

  it('should initialize with default values', () => {
    const { result } = renderHook(() => useAgeCalculator());
    expect(result.current.yearOfBirth).toBe('');
    expect(result.current.age).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('should update yearOfBirth on handleYearChange', () => {
    const { result } = renderHook(() => useAgeCalculator());
    const mockEvent = { target: { value: '1990' } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
    });
    expect(result.current.yearOfBirth).toBe('1990');
    expect(result.current.error).toBeNull(); // Should clear error if present
  });

  it('should calculate age for a valid year', () => {
    const { result } = renderHook(() => useAgeCalculator());
    const mockEvent = { target: { value: (currentYear - 30).toString() } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
      result.current.handleCalculateAge();
    });
    expect(result.current.age).toBe(30);
    expect(result.current.error).toBeNull();
  });

  it('should set error for invalid year format', () => {
    const { result } = renderHook(() => useAgeCalculator());
    const mockEvent = { target: { value: 'abc' } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
      result.current.handleCalculateAge();
    });
    expect(result.current.age).toBeNull();
    expect(result.current.error).toBe('Please enter a valid four-digit year.');
  });

  it('should set error for future year', () => {
    const { result } = renderHook(() => useAgeCalculator());
    const mockEvent = { target: { value: (currentYear + 1).toString() } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
      result.current.handleCalculateAge();
    });
    expect(result.current.age).toBeNull();
    expect(result.current.error).toBe('Year of birth cannot be in the future.');
  });

  it('should set error for year before 1900', () => {
    const { result } = renderHook(() => useAgeCalculator());
    const mockEvent = { target: { value: '1899' } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
      result.current.handleCalculateAge();
    });
    expect(result.current.age).toBeNull();
    expect(result.current.error).toBe('Please enter a year of birth after 1899.');
  });

  it('should clear error when year changes after an error', () => {
    const { result } = renderHook(() => useAgeCalculator());
    let mockEvent = { target: { value: 'abc' } } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleYearChange(mockEvent);
      result.current.handleCalculateAge();
    });
    expect(result.current.error).not.toBeNull();

    mockEvent = { target: { value: '1990' } } as React.ChangeEvent<HTMLInputElement>;
    act(() => {
      result.current.handleYearChange(mockEvent);
    });
    expect(result.current.error).toBeNull();
  });
});
